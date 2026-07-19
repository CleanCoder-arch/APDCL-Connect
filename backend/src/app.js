// src/app.js

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const indexRoutes = require("./routes/index.routes");

const errorHandler = require("./middleware/error.middleware");
const notFound = require("./middleware/notFound.middleware");

const { API_PREFIX, API_VERSION } = require("./constants");

const authRoutes = require("./modules/auth/auth.routes");

const employeeRoutes = require("./modules/employee/employee.routes");

const departmentRoutes = require("./modules/department/department.routes");

const dashboardRoutes =
   require("./modules/dashboard/dashboard.routes");

const designationRoutes = require("./modules/designation/designation.routes");

const roleRoutes = require("./modules/role/role.routes");


const complaintRoutes = require("./modules/complaint/complaint.routes");

const complaintCategoryRoutes =
   require("./modules/complaint-category/complaint-category.routes");

const postRoutes =
   require("./modules/post/post.routes");

const voteRoutes =
   require("./modules/vote/vote.routes");


const app = express();

/* =====================================
   Global Middlewares
===================================== */

// Security headers
app.use(helmet());

// Allow frontend requests
const allowedOrigins = [
   "http://localhost:5173",
   process.env.FRONTEND_URL
].filter(Boolean);

app.use(
   cors({
      origin: function (origin, callback) {
         // Allow requests without origin
         // such as Postman/server-to-server requests
         if (!origin) {
            return callback(null, true);
         }

         if (allowedOrigins.includes(origin)) {
            return callback(null, true);
         }

         return callback(
            new Error("Not allowed by CORS")
         );
      },
      credentials: true
   })
);

// Parse JSON Body
app.use(express.json());

// Parse Form Data
app.use(express.urlencoded({ extended: true }));

// Request Logger
app.use(morgan("dev"));

/* =====================================
   Routes
===================================== */

app.use(`${API_PREFIX}/${API_VERSION}`, indexRoutes);

// Authentication Routes
app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/employees", employeeRoutes);

app.use("/api/v1/departments", departmentRoutes);

app.use("/api/v1/designations", designationRoutes);

app.use("/api/v1/roles", roleRoutes);

app.use("/api/v1/dashboard", dashboardRoutes);

app.use("/api/v1/complaints", complaintRoutes);

app.use("/api/v1/complaint-categories", complaintCategoryRoutes);

app.use(
   "/api/v1/posts",
   postRoutes
);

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