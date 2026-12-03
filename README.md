
# COMP229 Assignment 4 – MERN Portfolio Website

## Author

Andria Abella  
Software Engineering Technician  
Centennial College  
COMP229 – Web Application Development  
Fall 2026

## Project Description

This project is a personal portfolio website developed for COMP229 – Web Application Development at Centennial College.

Assignment 4 builds upon the MERN portfolio application developed in previous assignments. The main focus is automated testing, performance optimization, security improvements, cloud deployment, and continuous integration and continuous deployment (CI/CD).

The application uses React for the frontend, Node.js and Express.js for the backend, and MongoDB for database storage. It includes RESTful API operations for managing contacts, projects, qualifications, and users, along with JWT-based user authentication.

## Project Links

- Live Portfolio: https://comp229-assignment3-portfolio-ey9h.onrender.com
- Backend API: https://comp229-assignment3-api.onrender.com
- GitHub Repository: https://github.com/abellaandria/COMP229-Assignment4-Portfolio
- GitHub Actions: https://github.com/abellaandria/COMP229-Assignment4-Portfolio/actions

Note: The existing Render URLs retain the Assignment 3 naming because Assignment 4 extends the previously deployed application. Both Render service names and the GitHub repository have been updated to Assignment 4.

## Technologies Used

### Frontend

- React.js
- Vite
- React Router
- JavaScript
- HTML and CSS

### Backend and Database

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

### Testing and Optimization

- Vitest
- React Testing Library
- Cypress
- Postman
- Google Lighthouse
- WebP image optimization
- npm audit

### Deployment and Version Control

- Git
- GitHub
- GitHub Actions
- Render

## Application Features

- Home page
- About Me page
- Projects page
- Education page
- Services page
- Contact form
- User registration
- User authentication
- JWT-based protected API requests
- Administrative user management
- RESTful API operations
- MongoDB database integration

## Project Structure

```text
COMP229-Assignment4-Portfolio/
├── .github/
│   └── workflows/
│       └── ci.yml
├── client/
│   ├── cypress/
│   │   ├── e2e/
│   │   │   └── portfolio.cy.js
│   │   ├── fixtures/
│   │   └── support/
│   ├── public/
│   │   └── robots.txt
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── tests/
│   │   │   ├── Home.test.jsx
│   │   │   └── Navbar.test.jsx
│   │   ├── setupTests.js
│   │   └── App.jsx
│   ├── cypress.config.js
│   ├── optimize-images.mjs
│   ├── vite.config.js
│   └── package.json
├── config/
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
├── server.js
├── seedUser.js
├── seedAdmin.js
├── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/abellaandria/COMP229-Assignment4-Portfolio.git
cd COMP229-Assignment4-Portfolio
```

### 2. Install Dependencies

```bash
npm install
cd client
npm install
cd ..
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

```env
MONGO_URI=mongodb://127.0.0.1:27017/Portfolio
JWT_SECRET=replace_with_your_own_secure_random_secret
PORT=5000
```

Use your own MongoDB connection settings and secure JWT secret.

Never commit the `.env` file to GitHub.

For local frontend development, the backend API URL is:

```env
VITE_API_URL=http://localhost:5000
```

This variable can be configured in `client/.env` when needed.

### 4. Start MongoDB

Make sure your local MongoDB server is running or configure a valid MongoDB Atlas connection.

### 5. Create an Initial User

```bash
node seedUser.js
```

Follow the prompts to enter the requested user information. The password must contain at least 12 characters.

### 6. Run the Application

From the project root, execute:

```bash
npm run dev
```

Local frontend:

http://localhost:5173

Local backend:

http://localhost:5000

## Part I – Automated Testing

### Unit Testing

Vitest and React Testing Library were used to test the Home and Navbar components.

The tests verify component rendering, navigation links, authentication-related navigation, and expected user interface behavior.

To execute the unit tests:

```bash
cd client
npx vitest run
```

Results:

| Test File | Passed | Failed |
|---|---:|---:|
| Home.test.jsx | 7 | 0 |
| Navbar.test.jsx | 7 | 0 |
| Total | 14 | 0 |

All 14 unit tests passed successfully.

### End-to-End Testing

Cypress was used to verify the functionality of the portfolio application through automated browser testing.

The test scenarios include:

- Home page functionality
- About Me page navigation
- Projects page navigation
- Education page navigation
- Services page navigation
- Contact form submission
- Invalid sign-in validation
- Simulated successful sign-in and sign-out

Make sure the local application is running before executing Cypress.

To open the Cypress interactive interface:

```bash
cd client
npx cypress open
```

To execute the automated tests in Chrome:

```bash
npx cypress run --browser chrome
```

Results:

| Testing Type | Passed | Failed |
|---|---:|---:|
| Unit Testing | 14 | 0 |
| End-to-End Testing | 8 | 0 |
| Total | 22 | 0 |

Cypress also generated screenshots and a video recording of the automated test execution.

## Part II – Performance Optimization

Google Lighthouse was used to evaluate the performance, accessibility, best practices, and search engine optimization of the portfolio website.

The following improvements were implemented:

- Converted selected images to WebP format.
- Reduced image file sizes.
- Implemented lazy loading for selected images.
- Implemented route-based code splitting using React.lazy and Suspense.
- Optimized the loading of the main profile image.
- Added SEO metadata to index.html.
- Added a robots.txt file.
- Generated an optimized Vite production build.

To generate the production build:

```bash
cd client
npm run build
```

To preview the production build:

```bash
npm run preview
```

Production preview URL:

http://localhost:4173

Lighthouse reports and screenshots are provided separately in the assignment documentation.

## Security Improvements

The frontend dependencies were evaluated using npm audit.

```bash
cd client
npm audit
```

Initially, four high-severity dependency vulnerabilities were identified.

The vulnerabilities were addressed using:

```bash
npm audit fix
```

Security audit results:

| Security Audit | Vulnerabilities |
|---|---:|
| Before remediation | 4 high |
| After remediation | 0 reported |

The application was retested after the dependency updates to verify that the existing functionality remained operational.

Additional security practices include:

- JWT-based authentication.
- Protected user management requests.
- Environment variables for sensitive configuration.
- Exclusion of environment files from GitHub.
- Exclusion of dependencies and generated build files from version control.

## Part III – Cloud Deployment

The MERN portfolio application is deployed using Render.

### Frontend Deployment

- Service Name: COMP229-Assignment4-Portfolio
- Service Type: Static Site
- Root Directory: client
- Build Command: npm install && npm run build
- Publish Directory: dist
- Branch: main

Live URL:

https://comp229-assignment3-portfolio-ey9h.onrender.com

### Backend Deployment

- Service Name: COMP229-Assignment4-api
- Service Type: Web Service
- Runtime: Node.js
- Branch: main

Backend URL:

https://comp229-assignment3-api.onrender.com

Both services are connected to the GitHub repository and support automatic deployment when changes are pushed.

The backend uses a free Render instance. Initial requests may take longer when the service resumes after inactivity.

## Part IV – Continuous Integration and Continuous Deployment

GitHub Actions was configured to automate testing, dependency security auditing, and production building.

The workflow configuration is located at:

```text
.github/workflows/ci.yml
```

### Continuous Integration Pipeline

The automated workflow performs the following steps:

1. Checkout source code.
2. Set up Node.js.
3. Install dependencies.
4. Run automated unit tests.
5. Run a dependency security audit.
6. Build the production application.

The initial GitHub Actions workflow completed successfully.

| Pipeline Result | Status |
|---|---|
| Dependency installation | Passed |
| Unit testing | 14 of 14 passed |
| Security audit step | Passed |
| Production build | Passed |
| Overall workflow | Success |

The initial workflow completed in 27 seconds.

Cypress end-to-end testing was executed separately in the local development environment.

### Continuous Deployment

Render is connected to the GitHub repository and automatically deploys updates from the main branch.

The Assignment 4 testing, performance, and security optimization commit was successfully deployed to both the frontend and backend services.

GitHub Actions and Render automatic deployment operate as separate automated processes.

## REST API Endpoints

### Contacts

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/contacts | Get all contacts |
| GET | /api/contacts/:id | Get contact by ID |
| POST | /api/contacts | Create contact |
| PUT | /api/contacts/:id | Update contact |
| DELETE | /api/contacts/:id | Delete contact by ID |
| DELETE | /api/contacts | Delete all contacts |

### Projects

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/projects | Get all projects |
| GET | /api/projects/:id | Get project by ID |
| POST | /api/projects | Create project |
| PUT | /api/projects/:id | Update project |
| DELETE | /api/projects/:id | Delete project by ID |
| DELETE | /api/projects | Delete all projects |

### Qualifications

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/qualifications | Get all qualifications |
| GET | /api/qualifications/:id | Get qualification by ID |
| POST | /api/qualifications | Create qualification |
| PUT | /api/qualifications/:id | Update qualification |
| DELETE | /api/qualifications/:id | Delete qualification by ID |
| DELETE | /api/qualifications | Delete all qualifications |

### Users

The Users API requires JWT Bearer Token authentication.

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get user by ID |
| POST | /api/users | Create user |
| PUT | /api/users/:id | Update user |
| DELETE | /api/users/:id | Delete user by ID |
| DELETE | /api/users | Delete all users |

## JWT Authentication

### Sign In

```http
POST /api/auth/signin
```

The user submits valid credentials and receives a JWT token.

### Protected Requests

Include the JWT token in the Authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Sign Out

The frontend removes the stored authentication token and user information from session storage.

## API Testing

RESTful API operations were tested using Postman during previous assignment development.

HTTP responses include:

- 200 OK – Successful request.
- 201 Created – Successful record creation.
- 204 No Content – Successful request without response content.
- 401 Unauthorized – Missing or invalid authentication credentials.

## Assignment 4 Results

| Requirement | Result |
|---|---|
| Automated unit testing | 14 tests passed |
| End-to-end testing | 8 tests passed |
| Total automated tests | 22 tests passed |
| Image optimization | Implemented |
| Route-based code splitting | Implemented |
| SEO improvements | Implemented |
| Frontend dependency audit | 0 reported vulnerabilities |
| Production build | Successful |
| Frontend cloud deployment | Successful |
| Backend cloud deployment | Successful |
| GitHub Actions CI pipeline | Successful |
| Render automatic deployment | Successful |

## Assignment Documentation

Supporting assignment evidence includes:

- Local application screenshots
- Vitest testing results
- Cypress testing results
- Cypress automated testing video
- Lighthouse performance reports
- Security audit results
- GitHub repository screenshots
- Render deployment screenshots
- GitHub Actions workflow results

The final application walkthrough demonstrates the portfolio running locally and in the cloud.

## Conclusion

Assignment 4 improved the existing MERN portfolio application through automated testing, performance optimization, dependency security improvements, cloud deployment, and CI/CD automation.

A total of 22 automated tests passed successfully. The frontend security audit reported zero known vulnerabilities after remediation, and the application was successfully built and deployed using Render.

The GitHub Actions workflow provides automated testing and build verification, while Render supports automatic deployment of application updates.

## Developed By

Andria Abella  
Software Engineering Technician  
Centennial College  
Fall 2026
