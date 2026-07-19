// src/app.js

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const indexRoutes = require("./routes/index.routes");

const errorHandler = require("./middleware/error.middleware");
const notFound = require("./middleware/notFound.middleware");

const { API_PREFIX, API_VERSION } = require("./constants");

// Routes
const authRoutes = require("./modules/auth/auth.routes");
const employeeRoutes = require("./modules/employee/employee.routes");
const departmentRoutes = require("./modules/department/department.routes");
const dashboardRoutes = require("./modules/dashboard/dashboard.routes");
const designationRoutes = require("./modules/designation/designation.routes");
const roleRoutes = require("./modules/role/role.routes");
const complaintRoutes = require("./modules/complaint/complaint.routes");

const complaintCategoryRoutes = require(
  "./modules/complaint-category/complaint-category.routes"
);

const postRoutes = require("./modules/post/post.routes");
const voteRoutes = require("./modules/vote/vote.routes");

const app = express();

/* =====================================
   Global Middlewares
===================================== */

// Security headers
app.use(helmet());

// =====================================
// CORS Configuration
// =====================================

const allowedOrigins = [
  // Local frontend
  "http://localhost:5173",

  // Production frontend
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests without an Origin header
      // Example: Postman, mobile apps,
      // server-to-server requests
      if (!origin) {
        return callback(null, true);
      }

      // Allow configured frontend origins
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      // Reject unknown origins
      return callback(
        new Error(`CORS blocked request from origin: ${origin}`)
      );
    },

    credentials: true,

    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],
  })
);

// Parse JSON Body
app.use(express.json());

// Parse Form Data
app.use(
  express.urlencoded({
    extended: true,
  })
);

// Request Logger
app.use(morgan("dev"));

/* =====================================
   Routes
===================================== */

// Base API Route
app.use(
  `${API_PREFIX}/${API_VERSION}`,
  indexRoutes
);

// Authentication Routes
app.use(
  "/api/v1/auth",
  authRoutes
);

// Employee Routes
app.use(
  "/api/v1/employees",
  employeeRoutes
);

// Department Routes
app.use(
  "/api/v1/departments",
  departmentRoutes
);

// Designation Routes
app.use(
  "/api/v1/designations",
  designationRoutes
);

// Role Routes
app.use(
  "/api/v1/roles",
  roleRoutes
);

// Dashboard Routes
app.use(
  "/api/v1/dashboard",
  dashboardRoutes
);

// Complaint Routes
app.use(
  "/api/v1/complaints",
  complaintRoutes
);

// Complaint Category Routes
app.use(
  "/api/v1/complaint-categories",
  complaintCategoryRoutes
);

// Community Post Routes
app.use(
  "/api/v1/posts",
  postRoutes
);

// Vote Routes
app.use(
  "/api/v1",
  voteRoutes
);

/* =====================================
   404 Handler
===================================== */

app.use(notFound);

/* =====================================
   Global Error Handler
===================================== */

app.use(errorHandler);

module.exports = app;