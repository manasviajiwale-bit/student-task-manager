const assert = require("node:assert/strict");
const bcrypt = require("bcrypt");
const express = require("express");
const http = require("node:http");
const mongoose = require("mongoose");
const test = require("node:test");
const jwt = require("jsonwebtoken");
const authRoutes = require("../routes/authRoutes");
const taskRoutes = require("../routes/taskRoutes");
const userRoutes = require("../routes/userRoutes");
const { createAuthMiddleware } = require("../middleware/authMiddleware");
const { createTaskController } = require("../controllers/taskController");
const { createUserController } = require("../controllers/userController");
const UserSchemaModel = require("../models/User");

const JWT_SECRET = "test-jwt-secret-long-enough-for-tests";
const queryFor = (value) => ({
  select: async () => value,
  then: (resolve, reject) => Promise.resolve(value).then(resolve, reject),
});

const createHarness = async (t) => {
  const usersByEmail = new Map();
  const usersById = new Map();
  const tasks = [];
  let nextUserId = 0;
  let nextTaskId = 0;

  const UserModel = {
    findOne({ email }) {
      return queryFor(usersByEmail.get(email) || null);
    },
    async create({ name, email, password }) {
      const id = String(++nextUserId);
      const user = {
        _id: id,
        get id() {
          return this._id;
        },
        name,
        email,
        password: await bcrypt.hash(password, 12),
        phone: "",
        bio: "",
        avatar: "",
        createdAt: new Date(),
        updatedAt: new Date(),
        comparePassword(candidate) {
          return bcrypt.compare(candidate, this.password);
        },
        async save() {
          this.password = await bcrypt.hash(this.password, 12);
          this.updatedAt = new Date();
          return this;
        },
      };
      usersByEmail.set(email, user);
      usersById.set(id, user);
      return user;
    },
    findById(id) {
      return queryFor(usersById.get(String(id)) || null);
    },
    async findByIdAndUpdate(id, update) {
      const user = usersById.get(String(id));
      if (!user) return null;
      const values = update.$set || update;
      if (
        values.email &&
        [...usersByEmail.values()].some(
          (existing) => existing !== user && existing.email === values.email
        )
      ) {
        const error = new Error("Duplicate email");
        error.code = 11000;
        throw error;
      }
      if (values.email && values.email !== user.email) {
        usersByEmail.delete(user.email);
        usersByEmail.set(values.email, user);
      }
      Object.assign(user, values, { updatedAt: new Date() });
      return user;
    },
  };

  const TaskModel = {
    async create(values) {
      const task = {
        _id: new mongoose.Types.ObjectId().toString(),
        createdAt: new Date(Date.now() + nextTaskId++),
        ...values,
      };
      tasks.push(task);
      return task;
    },
    find(filter) {
      return {
        sort: async () =>
          tasks
            .filter((task) => String(task.owner) === String(filter.owner))
            .sort((left, right) => right.createdAt - left.createdAt),
      };
    },
    async findOneAndUpdate(filter, values) {
      const task = tasks.find(
        (candidate) =>
          candidate._id === filter._id &&
          String(candidate.owner) === String(filter.owner)
      );
      if (!task) return null;
      Object.assign(task, values);
      return task;
    },
    async findOneAndDelete(filter) {
      const index = tasks.findIndex(
        (candidate) =>
          candidate._id === filter._id &&
          String(candidate.owner) === String(filter.owner)
      );
      if (index < 0) return null;
      return tasks.splice(index, 1)[0];
    },
  };

  const getEnv = () => ({ JWT_SECRET, JWT_EXPIRES_IN: "1h" });
  const authenticate = createAuthMiddleware({ UserModel, getEnv });
  const app = express();
  app.use(express.json());
  app.use("/api/auth", authRoutes.createAuthRouter({ UserModel, getEnv }));
  app.use(
    "/api/tasks",
    taskRoutes.createTaskRouter({
      controller: createTaskController({ TaskModel }),
      authenticate,
    })
  );
  app.use(
    "/api/users",
    userRoutes.createUserRouter({
      controller: createUserController({ UserModel }),
      authenticate,
    })
  );

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));

  const request = (path, { method = "GET", body, token } = {}) =>
    new Promise((resolve, reject) => {
      const payload = body === undefined ? undefined : JSON.stringify(body);
      const req = http.request(
        {
          hostname: "127.0.0.1",
          port: server.address().port,
          path,
          method,
          headers: {
            ...(payload ? { "content-type": "application/json" } : {}),
            ...(token ? { authorization: `Bearer ${token}` } : {}),
          },
        },
        (res) => {
          let response = "";
          res.setEncoding("utf8");
          res.on("data", (chunk) => {
            response += chunk;
          });
          res.on("end", () =>
            resolve({
              status: res.statusCode,
              body: response ? JSON.parse(response) : null,
            })
          );
        }
      );
      req.on("error", reject);
      if (payload) req.write(payload);
      req.end();
    });

  const register = async (name, email) => {
    const response = await request("/api/auth/register", {
      method: "POST",
      body: { name, email, password: "passphrase123" },
    });
    assert.equal(response.status, 201);
    return response.body;
  };

  return { request, register, tasks };
};

test("requires valid authentication for task and profile endpoints", async (t) => {
  const { request, register } = await createHarness(t);
  const { token } = await register("Alice", "alice@example.com");

  assert.equal((await request("/api/tasks")).status, 401);
  assert.equal((await request("/api/users/profile")).status, 401);
  assert.equal((await request("/api/tasks", { token: "invalid-token" })).status, 401);
  assert.equal(
    (
      await request("/api/tasks", {
        token: jwt.sign({ sub: "1" }, "wrong-secret"),
      })
    ).status,
    401
  );
  assert.equal((await request("/api/tasks", { token })).status, 200);
});

test("limits newly registered passwords to bcrypt's 72-byte input limit", async (t) => {
  const { request } = await createHarness(t);
  const tooLong = await request("/api/auth/register", {
    method: "POST",
    body: {
      name: "Alice",
      email: "alice@example.com",
      password: `${"🙂".repeat(18)}x`,
    },
  });
  assert.equal(tooLong.status, 400);

  const withinLimit = await request("/api/auth/register", {
    method: "POST",
    body: {
      name: "Bob",
      email: "bob@example.com",
      password: "🙂".repeat(18),
    },
  });
  assert.equal(withinLimit.status, 201);
});

test("enforces bcrypt's password byte limit in the User schema", async () => {
  const user = new UserSchemaModel({
    name: "Alice",
    email: "alice@example.com",
    password: `${"🙂".repeat(18)}x`,
  });

  await assert.rejects(user.validate(), /Password must not exceed 72 UTF-8 bytes/);
});

test("isolates task lists by owner and rejects spoofed owner fields", async (t) => {
  const { request, register, tasks } = await createHarness(t);
  const alice = await register("Alice", "alice@example.com");
  const bob = await register("Bob", "bob@example.com");

  const spoofed = await request("/api/tasks", {
    method: "POST",
    token: alice.token,
    body: { title: "Spoofed", owner: bob.user.id },
  });
  assert.equal(spoofed.status, 400);

  const aliceTask = await request("/api/tasks", {
    method: "POST",
    token: alice.token,
    body: { title: "Alice task" },
  });
  const bobTask = await request("/api/tasks", {
    method: "POST",
    token: bob.token,
    body: { title: "Bob task" },
  });
  assert.equal(aliceTask.status, 201);
  assert.equal(aliceTask.body.owner, alice.user.id);
  assert.equal(bobTask.body.owner, bob.user.id);

  tasks.push({ _id: new mongoose.Types.ObjectId().toString(), title: "Legacy task" });
  const aliceTasks = await request("/api/tasks", { token: alice.token });
  const bobTasks = await request("/api/tasks", { token: bob.token });
  assert.deepEqual(aliceTasks.body.map((task) => task.title), ["Alice task"]);
  assert.deepEqual(bobTasks.body.map((task) => task.title), ["Bob task"]);
});

test("prevents cross-user task update and deletion and validates task ids", async (t) => {
  const { request, register } = await createHarness(t);
  const alice = await register("Alice", "alice@example.com");
  const bob = await register("Bob", "bob@example.com");
  const created = await request("/api/tasks", {
    method: "POST",
    token: alice.token,
    body: { title: "Protected task" },
  });
  const taskId = created.body._id;

  const update = await request(`/api/tasks/${taskId}`, {
    method: "PUT",
    token: bob.token,
    body: { title: "Hijacked" },
  });
  const deletion = await request(`/api/tasks/${taskId}`, {
    method: "DELETE",
    token: bob.token,
  });
  assert.equal(update.status, 404);
  assert.equal(deletion.status, 404);

  const invalidId = await request("/api/tasks/not-an-object-id", {
    method: "PUT",
    token: alice.token,
    body: { title: "Invalid ID" },
  });
  assert.equal(invalidId.status, 400);

  const ownerUpdate = await request(`/api/tasks/${taskId}`, {
    method: "PUT",
    token: alice.token,
    body: { title: "Updated by owner", owner: bob.user.id },
  });
  assert.equal(ownerUpdate.status, 400);
  const validUpdate = await request(`/api/tasks/${taskId}`, {
    method: "PUT",
    token: alice.token,
    body: { title: "Updated by owner" },
  });
  assert.equal(validUpdate.status, 200);
  assert.equal(validUpdate.body.owner, alice.user.id);

  const ownerDelete = await request(`/api/tasks/${taskId}`, {
    method: "DELETE",
    token: alice.token,
  });
  assert.equal(ownerDelete.status, 200);
});

test("isolates profile reads and updates and never exposes password hashes", async (t) => {
  const { request, register } = await createHarness(t);
  const alice = await register("Alice", "alice@example.com");
  const bob = await register("Bob", "bob@example.com");

  const aliceProfile = await request("/api/users/profile", { token: alice.token });
  const bobProfile = await request("/api/users/profile", { token: bob.token });
  assert.equal(aliceProfile.body.id, alice.user.id);
  assert.equal(bobProfile.body.id, bob.user.id);
  assert.equal("password" in aliceProfile.body, false);

  const update = await request("/api/users/profile", {
    method: "PUT",
    token: alice.token,
    body: {
      name: "Alice Updated",
      email: "ALICE.NEW@example.com",
      phone: "555-0123",
      bio: "Student",
      avatar: "https://example.com/avatar.png",
    },
  });
  assert.equal(update.status, 200);
  assert.equal(update.body.name, "Alice Updated");
  assert.equal(update.body.email, "alice.new@example.com");
  assert.equal("password" in update.body, false);

  const forbidden = await request("/api/users/profile", {
    method: "PUT",
    token: alice.token,
    body: { password: "new-password" },
  });
  assert.equal(forbidden.status, 400);
  const unchangedBob = await request("/api/users/profile", { token: bob.token });
  assert.equal(unchangedBob.body.name, "Bob");
  assert.equal(unchangedBob.body.email, "bob@example.com");
});

test("changes passwords only after checking the current password", async (t) => {
  const { request, register } = await createHarness(t);
  const alice = await register("Alice", "alice@example.com");

  const incorrect = await request("/api/users/change-password", {
    method: "PUT",
    token: alice.token,
    body: { currentPassword: "wrong-password", newPassword: "newpassphrase123" },
  });
  assert.equal(incorrect.status, 400);

  const tooLong = await request("/api/users/change-password", {
    method: "PUT",
    token: alice.token,
    body: {
      currentPassword: "passphrase123",
      newPassword: `${"🙂".repeat(18)}x`,
    },
  });
  assert.equal(tooLong.status, 400);

  const changed = await request("/api/users/change-password", {
    method: "PUT",
    token: alice.token,
    body: { currentPassword: "passphrase123", newPassword: "newpassphrase123" },
  });
  assert.equal(changed.status, 200);
  assert.equal("password" in changed.body, false);
  assert.equal((await request("/api/users/profile", { token: alice.token })).status, 401);

  const login = await request("/api/auth/login", {
    method: "POST",
    body: { email: "alice@example.com", password: "newpassphrase123" },
  });
  assert.equal(login.status, 200);
  assert.equal(
    (await request("/api/users/profile", { token: login.body.token })).status,
    200
  );
});
