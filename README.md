% Node.js + Express + MongoDB — Course Notes

This repository contains a sequence of lessons and homework exercises for learning Node.js, Express, and related tooling (file system, templating, routing, middleware, validation, authentication, and basics of MongoDB). Each lesson folder and homework demonstrates a focused topic. The sections below summarize what was implemented and which files to look at.

**Prerequisites:** Node.js (v14+), npm.

**Quick start:**

1. Install dependencies: `npm install`
2. Run an example app (from a lesson or homework): `node <lesson-folder>/app.js` or `node <homework-folder>/app.js`

---

**Repository overview**
- Root: top-level examples, `package.json`, and this `README.md`.
- `homework-*`: progressive assignments that reinforce lesson topics.
- `lesson-*`: step-by-step lessons that build features and patterns.

---

**Homeworks**

- Homework 1 (`homework-1`)
	- Goal: Practice Node.js core `fs` operations and basic scripting.
	- Key files: `app.js`, `sixteen/fileSixteen.txt`, `twenty/fileTwenty.txt`.
	- Topics: `fs.writeFile`, `fs.appendFile`, `fs.readFile`, `fs.mkdir`, `fs.readdir`, `fs.rm`, `fs.unlink`, `fs.rename`.

- Homework 2 (`homework-2`)
	- Goal: Build a minimal Express app with server-rendered views.
	- Key files: `app.js`, `users.json`, `views/login.hbs`, `views/sign.hbs`.
	- Topics: express app setup, Handlebars templating, parsing `urlencoded` form data, simple user data persistence in JSON.

- Homework 3 (`homework-3`)
	- Goal: Organize code using MVC-like structure and simple services.
	- Key folders: `controllers/`, `services/`, `routes/`, `middlewares/`, `models/`, `dataBase/users.json`.
	- Topics: routers, controllers, middleware usage, basic user CRUD through services.

- Homework 4 (`homework-4`)
	- Goal: Introduce a more production-like structure with error handling and database config.
	- Key folders: `config/`, `controllers/`, `errors/`, `middlewares/`, `models/`, `routes/`.
	- Topics: central error classes and handlers, not-found middleware, `mongoose`-style model patterns, environment configuration.

- Homework 5 (`homework-5`)
	- Goal: Add authentication, validation, and improved error handling.
	- Key folders: `config/`, `controllers/` (`auth.controller.js`, `user.controller.js`), `errors/`, `middlewares/` (including `auth.middleware.js`, `validate.middleware.js`), `models/`, `routes/` (`auth.router.js`, `user.router.js`), `validators/`.
	- Topics: `Joi` validation, `bcrypt` password hashing, token-based auth flows, centralized `AppError` pattern.

---

**Lessons**

- Lesson 1 (`lesson-1`)
	- Focus: Node.js core modules and file-system operations.
	- Example files: `app.js`, `sample.txt`, `dir/`.
	- Concepts covered: reading/writing files, creating directories, listing files, deleting and renaming files, handling callbacks (or Promises) for `fs` operations.

- Lesson 2 (`lesson-2`)
	- Focus: Basic Express server and template rendering.
	- Example files: `app.js`, `static/`.
	- Concepts covered: express app setup, `express.json()` and `express.urlencoded()` middlewares, route handlers (`GET`, `POST`), request properties (`req.params`, `req.query`, `req.body`), using a view engine (Handlebars) and static file serving.

- Lesson 3 (`lesson-3`)
	- Focus: Routing organization and separation of concerns.
	- Example folders: `controllers/`, `middlewares/`, `routes/`, `services/`.
	- Concepts covered: `express.Router()`, splitting controllers from routing, service layer pattern for business logic, middleware composition, RESTful route patterns (`GET`, `POST`, `DELETE`, etc.).

- Lesson 4 (`lesson-4`)
	- Focus: MongoDB / Mongoose basics and centralized error handling.
	- Example folders: `config/` (database config), `models/`, `errors/`, `middlewares/`.
	- Concepts covered: `mongoose.connect()` and connection events, defining `Schema` and `model`, virtuals on schemas, registering global `notFound` and error-handling middleware (`app.use` with handlers), graceful DB and server error handling.

- Lesson 5 (`lesson-5`)
	- Focus: Input validation, password hashing, and secure user handling.
	- Example folders: `validators/`, `controllers/`, `middlewares/`.
	- Concepts covered: `Joi` for schema validation, `bcrypt` for hashing and verifying passwords, validation middleware pipeline, clear error messages and status codes.

- Lesson 6 (`lesson-6`)
	- Focus: Environment configuration and safe secrets handling.
	- Example files: `app.js`, `constants/`, typical `.env` usage.
	- Concepts covered: `dotenv` to load environment variables, separating secrets/config from code, using environment variables for DB URLs, ports, and tokens.

- Lesson 7 (`lesson-7`)
	- Focus: Authentication flows and token lifecycle.
	- Example files and patterns: `auth` routes and controllers, middleware to check access tokens.
	- Concepts covered: login route (`POST /login`) that locates users dynamically (e.g., `getUserByDynamicParams('email')`), issuing access/refresh tokens, logout route (`POST /logout`) that revokes tokens or clears session, protecting routes with `authMiddleware.checkAccessToken`.

---

How to navigate this repo
- To inspect a lesson, open the lesson folder (e.g., `lesson-3`) and start with `app.js` to see how routes are mounted and which controllers are used.
- For homeworks, run the `app.js` in the homework folder to experiment with the implemented features.
- Look at `controllers/` for request handling, `services/` for business logic, `routes/` for endpoint definitions, `middlewares/` for reusable request processing logic, and `models/` for data shape definitions.

Notes & next steps
- If you'd like, I can:
	- Run a quick pass to add badges (Node version, license) and a short usage example for a specific lesson.
	- Extract and document API endpoints for each lesson/homework into a single API reference section.

Please tell me if you want the README to include full API docs (endpoints and request/response examples) for any specific lesson or homework.
