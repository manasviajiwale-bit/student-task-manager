const assert = require("node:assert/strict");
const bcrypt = require("bcrypt");
const express = require("express");
const http = require("node:http");
const test = require("node:test");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middleware/authMiddleware");
const authRoutes = require("../routes/authRoutes");
const { createAuthMiddleware } = authMiddleware;
const { createAuthRouter } = authRoutes;

const JWT_SECRET = "test-jwt-secret-long-enough-for-tests";

const createHarness = async (t) => {
  const users = new Map();
  let nextId = 1;

  const makeUser = (name, email, passwordHash) => ({
    _id: String(nextId++),
    name,
    email,
    password: passwordHash,
    comparePassword(password) {
      return bcrypt.compare(password, this.password);
    },
  });

  const UserModel = {
    findOne({ email }) {
      const user = users.get(email) || null;
      return {
        select() {
          return Promise.resolve(user);
        },
        then(resolve, reject) {
          return Promise.resolve(user).then(resolve, reject);
        },
      };
    },
    async create({ name, email, password }) {
      if (users.has(email)) {
        const error = new Error("Duplicate email");
        error.code = 11000;
        throw error;
      }
      const user = makeUser(name, email, await bcrypt.hash(password, 12));
      users.set(email, user);
      return user;
    },
    async findById(id) {
      return [...users.values()].find((user) => user._id === id) || null;
    },
  };

  const getEnv = () => ({ JWT_SECRET, JWT_EXPIRES_IN: "1h" });
  const app = express();
  app.use(express.json());
  app.use("/api/auth", createAuthRouter({ UserModel, getEnv }));
  app.get(
    "/protected",
    createAuthMiddleware({ UserModel, getEnv }),
    (req, res) => res.json({ userId: req.user._id })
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
          res.on("end", () => {
            resolve({
              status: res.statusCode,
              body: response ? JSON.parse(response) : null,
            });
          });
        }
      );
      req.on("error", reject);
      if (payload) req.write(payload);
      req.end();
    });

  return request;
};

test("registers a user with a normalized email and returns a JWT without a password", async (t) => {
  const request = await createHarness(t);
  const response = await request("/api/auth/register", {
    method: "POST",
    body: { name: " Ada ", email: " ADA@example.com ", password: "passphrase123" },
  });

  assert.equal(response.status, 201);
  assert.deepEqual(response.body.user, {
    id: "1",
    name: "Ada",
    email: "ada@example.com",
  });
  assert.ok(jwt.verify(response.body.token, JWT_SECRET));
  assert.equal("password" in response.body.user, false);
});

test("rejects malformed registration and duplicate email", async (t) => {
  const request = await createHarness(t);
  const invalid = await request("/api/auth/register", {
    method: "POST",
    body: { name: "A", email: "not-an-email", password: "short" },
  });
  assert.equal(invalid.status, 400);

  const user = { name: "Ada", email: "ada@example.com", password: "passphrase123" };
  assert.equal((await request("/api/auth/register", { method: "POST", body: user })).status, 201);
  assert.equal((await request("/api/auth/register", { method: "POST", body: user })).status, 409);
});

test("logs in with valid credentials and rejects invalid credentials", async (t) => {
  const request = await createHarness(t);
  await request("/api/auth/register", {
    method: "POST",
    body: { name: "Ada", email: "ada@example.com", password: "passphrase123" },
  });

  const success = await request("/api/auth/login", {
    method: "POST",
    body: { email: "ADA@example.com", password: "passphrase123" },
  });
  assert.equal(success.status, 200);
  assert.ok(jwt.verify(success.body.token, JWT_SECRET));

  const failure = await request("/api/auth/login", {
    method: "POST",
    body: { email: "ada@example.com", password: "wrong-password" },
  });
  assert.equal(failure.status, 401);
});

test("protects routes with valid JWTs and rejects missing or invalid tokens", async (t) => {
  const request = await createHarness(t);
  const registered = await request("/api/auth/register", {
    method: "POST",
    body: { name: "Ada", email: "ada@example.com", password: "passphrase123" },
  });

  assert.equal((await request("/protected")).status, 401);
  assert.equal((await request("/protected", { token: "invalid-token" })).status, 401);
  const protectedResponse = await request("/protected", { token: registered.body.token });
  assert.equal(protectedResponse.status, 200);
  assert.equal(protectedResponse.body.userId, "1");
});
