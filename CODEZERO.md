# CodeZero AI Development Experience

## Project

**Student Task Manager**

## Assessment

**Marketing Mojito – Software Developer Intern Assignment**

## Tool

**CodeZero VS Code Extension**

---

# Activity 1: Project Planning and Architecture

## Objective

Plan a clean and maintainable MERN application before implementation and decide the project structure suitable for the internship assignment.

## Prompt Used

> Act as a senior MERN Stack Software Engineer.
>
> I am building a Student Task Manager using React, Vite, Node.js, Express.js and MongoDB.
>
> Suggest a scalable folder structure, backend architecture, REST API endpoints, authentication workflow, database schema, middleware organization and best development sequence.
>
> Keep the implementation simple and suitable for an internship assignment.

---

## CodeZero Recommendations

CodeZero suggested:

- Separating frontend and backend into independent projects.
- Using the MVC architecture.
- Creating separate folders for routes, controllers, models and middleware.
- Implementing JWT authentication.
- Organizing REST APIs according to resources.
- Keeping environment variables in a dedicated `.env` file.
- Using MongoDB Atlas for cloud database storage.

---

## Developer Evaluation

The recommendations were reviewed before implementation.

The proposed architecture was adopted because it keeps the project modular, readable and easy to maintain while remaining appropriate for the assessment scope.

---

## Changes Implemented

- Created separate frontend and backend applications.
- Organized backend using Models, Routes and Controllers.
- Configured MongoDB Atlas.
- Added JWT authentication architecture.
- Planned REST APIs before implementation.

---

# Activity 2: Backend Development and Authentication

## Objective

Review backend implementation and securely implement user authentication.

## Prompt Used

> Review my Express backend.
>
> Check MongoDB connection, JWT authentication, user registration, login, middleware, validation and error handling.
>
> Suggest improvements without changing files automatically.

---

## CodeZero Recommendations

CodeZero recommended:

- Validating all incoming user input.
- Hashing passwords before storing them.
- Using JWT for authenticated requests.
- Creating reusable authentication middleware.
- Returning proper HTTP status codes.
- Separating authentication logic into controllers.

---

## Developer Evaluation

The recommendations improved the security and maintainability of the authentication system.

Only the required suggestions were implemented to keep the project simple.

---

## Changes Implemented

- JWT authentication.
- Password hashing using bcrypt.
- Registration endpoint.
- Login endpoint.
- Protected routes.
- Authentication middleware.
- Standardized API responses.

---

# Activity 3: MongoDB Atlas and Deployment Troubleshooting

## Objective

Deploy the application successfully and resolve backend deployment issues.

## Prompt Used

> Review my deployment configuration.
>
> Check MongoDB Atlas connection, Render deployment, environment variables and Vercel frontend integration.
>
> Help identify deployment problems.

---

## CodeZero Recommendations

CodeZero suggested:

- Configuring MongoDB Atlas IP Access List.
- Verifying Render environment variables.
- Using production database connection strings.
- Connecting the frontend to the deployed backend.
- Validating deployment logs before testing.

---

## Developer Evaluation

The recommendations were followed to resolve deployment issues.

The backend was successfully connected to MongoDB Atlas and deployed on Render.

The frontend was deployed on Vercel using the Render backend API.

---

## Changes Implemented

- Fixed MongoDB Atlas connection.
- Updated Render environment variables.
- Configured Vercel environment variables.
- Connected frontend with deployed backend.
- Verified production deployment.

---

# Activity 4: Frontend Review and API Integration

## Objective

Review React frontend implementation and ensure proper communication with backend APIs.

## Prompt Used

> Review my React frontend.
>
> Check API integration, authentication flow, protected routes, dashboard functionality and error handling.
>
> Suggest improvements.

---

## CodeZero Recommendations

CodeZero recommended:

- Using Axios interceptors.
- Centralizing API requests.
- Storing authentication tokens securely.
- Handling expired sessions gracefully.
- Improving error messages.
- Protecting authenticated pages.

---

## Developer Evaluation

The recommendations improved frontend reliability and user experience.

Only improvements relevant to the project scope were implemented.

---

## Changes Implemented

- Axios API service.
- JWT Authorization headers.
- Protected dashboard.
- Session persistence.
- Improved API error handling.
- Better authentication flow.

---

# Activity 5: Documentation and Final Review

## Objective

Review the repository before submission and improve project documentation.

## Prompt Used

> Review my GitHub repository.
>
> Suggest improvements for README, screenshots, project structure, deployment instructions and documentation.
>
> Make the repository suitable for internship submission.

---

## CodeZero Recommendations

CodeZero suggested:

- Improving the README structure.
- Adding deployment links.
- Including screenshots.
- Explaining project setup.
- Documenting environment variables.
- Adding folder structure.
- Listing known limitations.
- Mentioning AI-assisted development activities.

---

## Developer Evaluation

The recommendations significantly improved the professionalism of the repository.

The documentation was updated to make the project easier to understand, install and evaluate.

---

## Changes Implemented

- Professional README.
- Deployment instructions.
- Environment variable documentation.
- Screenshots.
- Folder structure.
- Feature list.
- Tech stack documentation.
- Known limitations.
- CodeZero development log.

---

# Summary

CodeZero was used throughout the development lifecycle as an AI-assisted development tool.

It assisted with:

- Project architecture planning.
- Backend implementation review.
- Authentication design.
- MongoDB Atlas configuration.
- Deployment troubleshooting.
- Frontend API integration.
- Documentation improvements.

All recommendations were manually reviewed before implementation. Final coding decisions, testing, debugging and deployment were completed by the developer.

---

# Outcome

The project was successfully completed as a full-stack MERN application with:

- React + Vite frontend
- Node.js + Express backend
- MongoDB Atlas database
- JWT Authentication
- REST APIs
- Task CRUD functionality
- Dashboard
- Profile management
- Search and filtering
- Render backend deployment
- Vercel frontend deployment

The application was tested after deployment to verify registration, login, authentication and task management functionality.
