# LendSphere - Build Roadmap 🚀
**Tech Stack:** React + Tailwind CSS (Frontend) | Node.js + Express (Backend)

---

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Prerequisites](#prerequisites)
3. [Project Structure](#project-structure)
4. [Phase 1: Setup & Configuration](#phase-1-setup--configuration)
5. [Phase 2: Backend Development](#phase-2-backend-development)
6. [Phase 3: Frontend Development](#phase-3-frontend-development)
7. [Phase 4: Integration](#phase-4-integration)
8. [Phase 5: Testing & Deployment](#phase-5-testing--deployment)

---

## 🎯 Project Overview

**LendSphere** is a Co-Lending Platform with the following core modules:

### Features Identified from HTML:
1. **Dashboard** - Overview metrics, pipeline visualization, partner volumes
2. **Master Configuration** - View/Add master data configurations
3. **Applications Management**
   - View Applications
   - Create Application
   - Approved Applications
   - Sanction
   - Disbursement
4. **Analytics & Reports**
   - Analytics Dashboard
   - Reports Generation

### Key UI Components:
- Sidebar navigation with expandable menus
- Top bar with breadcrumbs
- Cards, metrics, tables
- Form inputs with validation
- Workflow progress indicators
- Charts and data visualizations

---

## 🛠️ Prerequisites

### Software Requirements:
- **Node.js** (v18+ recommended) - [Download](https://nodejs.org/)
- **npm** or **yarn** (comes with Node.js)
- **PostgreSQL** or **MongoDB** (for database)
- **VS Code** or any code editor
- **Git**
- **Postman** or **Thunder Client** (for API testing)

### Knowledge Requirements:
- React fundamentals (Hooks, Components, State)
- Tailwind CSS utility classes
- Node.js & Express basics
- REST API design
- SQL or NoSQL basics

---

## 📁 Project Structure

```
lendsphere/
├── client/                      # React + Tailwind Frontend
│   ├── public/
│   │   ├── favicon.ico
│   │   └── index.html
│   ├── src/
│   │   ├── assets/
│   │   │   └── images/
│   │   ├── components/
│   │   │   ├── common/         # Reusable components
│   │   │   │   ├── Badge.jsx
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Table.jsx
│   │   │   │   └── Modal.jsx
│   │   │   ├── layout/         # Layout components
│   │   │   │   ├── Shell.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   ├── Topbar.jsx
│   │   │   │   └── ActionBar.jsx
│   │   │   ├── dashboard/
│   │   │   │   ├── MetricCard.jsx
│   │   │   │   ├── PipelineChart.jsx
│   │   │   │   └── ActivityTable.jsx
│   │   │   ├── masters/
│   │   │   │   ├── MasterGrid.jsx
│   │   │   │   └── MasterForm.jsx
│   │   │   ├── applications/
│   │   │   │   ├── ApplicationList.jsx
│   │   │   │   ├── ApplicationForm.jsx
│   │   │   │   └── WorkflowBar.jsx
│   │   │   └── analytics/
│   │   │       └── AnalyticsDashboard.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ViewMasters.jsx
│   │   │   ├── AddMaster.jsx
│   │   │   ├── ViewApplications.jsx
│   │   │   ├── CreateApplication.jsx
│   │   │   ├── Sanction.jsx
│   │   │   ├── Disbursement.jsx
│   │   │   ├── Analytics.jsx
│   │   │   └── Reports.jsx
│   │   ├── services/
│   │   │   ├── api.js          # Axios instance
│   │   │   ├── dashboardService.js
│   │   │   ├── applicationService.js
│   │   │   ├── masterService.js
│   │   │   └── analyticsService.js
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useFetch.js
│   │   │   └── useForm.js
│   │   ├── utils/
│   │   │   ├── helpers.js
│   │   │   ├── validators.js
│   │   │   └── constants.js
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── AppContext.jsx
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── index.css
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
│
└── server/                      # Node.js + Express Backend
    ├── src/
    │   ├── config/
    │   │   ├── database.js     # Database connection
    │   │   └── env.js          # Environment config
    │   ├── controllers/
    │   │   ├── dashboardController.js
    │   │   ├── applicationController.js
    │   │   ├── masterController.js
    │   │   ├── partnerController.js
    │   │   └── analyticsController.js
    │   ├── models/
    │   │   ├── Application.js
    │   │   ├── Partner.js
    │   │   ├── MasterConfig.js
    │   │   ├── Document.js
    │   │   ├── WorkflowStage.js
    │   │   └── AuditLog.js
    │   ├── routes/
    │   │   ├── index.js
    │   │   ├── dashboardRoutes.js
    │   │   ├── applicationRoutes.js
    │   │   ├── masterRoutes.js
    │   │   ├── partnerRoutes.js
    │   │   └── analyticsRoutes.js
    │   ├── middleware/
    │   │   ├── errorHandler.js
    │   │   ├── validator.js
    │   │   ├── auth.js
    │   │   └── logger.js
    │   ├── services/
    │   │   ├── applicationService.js
    │   │   ├── masterService.js
    │   │   └── analyticsService.js
    │   ├── utils/
    │   │   ├── helpers.js
    │   │   └── validators.js
    │   └── server.js           # Entry point
    ├── .env
    ├── .gitignore
    ├── package.json
    └── README.md
```

---

## 🚀 Phase 1: Setup & Configuration

### Step 1.1: Initialize Project

```bash
# Create project root directory
mkdir lendsphere
cd lendsphere

# Initialize Git
git init
echo "node_modules/\n.env\n*.log\ndist/\nbuild/" > .gitignore
```

---

### Step 1.2: Backend Setup (Node.js + Express)

#### 1. Create Backend Directory and Initialize

```bash
# Create server directory
mkdir server
cd server

# Initialize Node.js project
npm init -y
```

#### 2. Install Backend Dependencies

```bash
# Core dependencies
npm install express cors dotenv

# Database (choose one)
npm install pg pg-hstore          # PostgreSQL
# OR
npm install mongoose              # MongoDB

# Additional utilities
npm install express-validator     # Validation
npm install morgan                # Logging
npm install helmet                # Security
npm install compression           # Response compression
npm install bcryptjs              # Password hashing
npm install jsonwebtoken          # JWT auth (optional)

# Development dependencies
npm install --save-dev nodemon
```

#### 3. Create Directory Structure

```bash
cd server
mkdir -p src/{config,controllers,models,routes,middleware,services,utils}
touch src/server.js
touch .env
```

#### 4. Configure Environment Variables

Create `.env` file:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration (PostgreSQL)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=lendsphere_db
DB_USER=your_username
DB_PASSWORD=your_password

# OR MongoDB
# MONGODB_URI=mongodb://localhost:27017/lendsphere

# JWT Secret (if using authentication)
JWT_SECRET=your_super_secret_key_change_in_production
JWT_EXPIRE=7d

# CORS
CLIENT_URL=http://localhost:3000
```

#### 5. Setup Database Connection

**For PostgreSQL** - Create `src/config/database.js`:

```javascript
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on('connect', () => {
  console.log('✅ Database connected successfully');
});

pool.on('error', (err) => {
  console.error('❌ Database connection error:', err);
  process.exit(-1);
});

module.exports = pool;
```

**For MongoDB** - Create `src/config/database.js`:

```javascript
const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
```

#### 6. Create Database Schema

**For PostgreSQL** - Create `src/config/schema.sql`:

```sql
-- Partners Table
CREATE TABLE IF NOT EXISTS partners (
    id SERIAL PRIMARY KEY,
    partner_code VARCHAR(50) UNIQUE NOT NULL,
    partner_name VARCHAR(255) NOT NULL,
    partner_type VARCHAR(50),
    status VARCHAR(20) DEFAULT 'ACTIVE',
    onboarding_date DATE,
    agreement_number VARCHAR(100),
    contact_person VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Master Configurations
CREATE TABLE IF NOT EXISTS master_configs (
    id SERIAL PRIMARY KEY,
    category VARCHAR(100) NOT NULL,
    config_name VARCHAR(255) NOT NULL,
    config_key VARCHAR(100) UNIQUE NOT NULL,
    config_value TEXT,
    phase VARCHAR(50),
    is_active BOOLEAN DEFAULT TRUE,
    created_by VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Applications
CREATE TABLE IF NOT EXISTS applications (
    id SERIAL PRIMARY KEY,
    application_number VARCHAR(50) UNIQUE NOT NULL,
    partner_id INTEGER REFERENCES partners(id),
    customer_name VARCHAR(255) NOT NULL,
    customer_pan VARCHAR(10),
    customer_email VARCHAR(255),
    customer_phone VARCHAR(20),
    loan_amount DECIMAL(15, 2),
    loan_purpose VARCHAR(255),
    loan_tenure INTEGER,
    status VARCHAR(50) DEFAULT 'INTAKE',
    current_stage VARCHAR(100),
    bre_score DECIMAL(5, 2),
    assigned_to VARCHAR(100),
    submission_date DATE,
    approval_date DATE,
    sanction_date DATE,
    disbursement_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Documents
CREATE TABLE IF NOT EXISTS documents (
    id SERIAL PRIMARY KEY,
    application_id INTEGER REFERENCES applications(id) ON DELETE CASCADE,
    document_type VARCHAR(100),
    document_name VARCHAR(255),
    file_path VARCHAR(500),
    uploaded_by VARCHAR(100),
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Workflow Stages
CREATE TABLE IF NOT EXISTS workflow_stages (
    id SERIAL PRIMARY KEY,
    application_id INTEGER REFERENCES applications(id) ON DELETE CASCADE,
    stage_name VARCHAR(100),
    status VARCHAR(50),
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    notes TEXT
);

-- Audit Log
CREATE TABLE IF NOT EXISTS audit_log (
    id SERIAL PRIMARY KEY,
    entity_type VARCHAR(100),
    entity_id INTEGER,
    action VARCHAR(50),
    performed_by VARCHAR(100),
    old_value TEXT,
    new_value TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_applications_partner ON applications(partner_id);
CREATE INDEX idx_documents_application ON documents(application_id);
CREATE INDEX idx_workflow_application ON workflow_stages(application_id);
```

Run the schema:
```bash
# Install PostgreSQL client
npm install -g pg

# Run schema
psql -U your_username -d lendsphere_db -f src/config/schema.sql
```

#### 7. Setup Express Server

Create `src/server.js`:

```javascript
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
require('dotenv').config();

// Import database connection
const pool = require('./config/database'); // For PostgreSQL
// const connectDB = require('./config/database'); // For MongoDB

// Import routes
const routes = require('./routes');

// Import middleware
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet()); // Security headers
app.use(compression()); // Compress responses
app.use(morgan('dev')); // Logging
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    message: 'LendSphere API is running',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api', routes);

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false,
    message: 'Route not found' 
  });
});

// For MongoDB, connect before starting server
// connectDB().then(() => {
//   app.listen(PORT, () => {
//     console.log(`🚀 Server running on port ${PORT}`);
//   });
// });

// For PostgreSQL, start server directly
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV}`);
  console.log(`🌐 Client URL: ${process.env.CLIENT_URL}`);
});

module.exports = app;
```

#### 8. Create Models

**For PostgreSQL** - Create `src/models/Application.js`:

```javascript
const pool = require('../config/database');

class Application {
  // Get all applications
  static async findAll() {
    const query = `
      SELECT a.*, p.partner_name 
      FROM applications a
      LEFT JOIN partners p ON a.partner_id = p.id
      ORDER BY a.created_at DESC
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  // Get application by ID
  static async findById(id) {
    const query = `
      SELECT a.*, p.partner_name 
      FROM applications a
      LEFT JOIN partners p ON a.partner_id = p.id
      WHERE a.id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  // Get applications by status
  static async findByStatus(status) {
    const query = `
      SELECT a.*, p.partner_name 
      FROM applications a
      LEFT JOIN partners p ON a.partner_id = p.id
      WHERE a.status = $1
      ORDER BY a.created_at DESC
    `;
    const result = await pool.query(query, [status]);
    return result.rows;
  }

  // Create new application
  static async create(data) {
    const {
      applicationNumber,
      partnerId,
      customerName,
      customerPan,
      customerEmail,
      customerPhone,
      loanAmount,
      loanPurpose,
      loanTenure,
      assignedTo
    } = data;

    const query = `
      INSERT INTO applications (
        application_number, partner_id, customer_name, customer_pan,
        customer_email, customer_phone, loan_amount, loan_purpose,
        loan_tenure, assigned_to, submission_date
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, CURRENT_DATE)
      RETURNING *
    `;

    const values = [
      applicationNumber,
      partnerId,
      customerName,
      customerPan,
      customerEmail,
      customerPhone,
      loanAmount,
      loanPurpose,
      loanTenure,
      assignedTo
    ];

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  // Update application
  static async update(id, data) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    Object.keys(data).forEach(key => {
      if (data[key] !== undefined) {
        fields.push(`${this.camelToSnake(key)} = $${paramCount}`);
        values.push(data[key]);
        paramCount++;
      }
    });

    if (fields.length === 0) {
      throw new Error('No fields to update');
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `
      UPDATE applications 
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  // Delete application
  static async delete(id) {
    const query = 'DELETE FROM applications WHERE id = $1 RETURNING *';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  // Get count by status
  static async countByStatus(status) {
    const query = 'SELECT COUNT(*) as count FROM applications WHERE status = $1';
    const result = await pool.query(query, [status]);
    return parseInt(result.rows[0].count);
  }

  // Get count for current month
  static async countThisMonth() {
    const query = `
      SELECT COUNT(*) as count 
      FROM applications 
      WHERE DATE_TRUNC('month', submission_date) = DATE_TRUNC('month', CURRENT_DATE)
    `;
    const result = await pool.query(query);
    return parseInt(result.rows[0].count);
  }

  // Helper: Convert camelCase to snake_case
  static camelToSnake(str) {
    return str.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
  }
}

module.exports = Application;
```

Create similar models for:
- `Partner.js`
- `MasterConfig.js`
- `Document.js`
- `WorkflowStage.js`

#### 9. Create Controllers

Create `src/controllers/applicationController.js`:

```javascript
const Application = require('../models/Application');

// Get all applications
exports.getAllApplications = async (req, res, next) => {
  try {
    const applications = await Application.findAll();
    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    next(error);
  }
};

// Get application by ID
exports.getApplicationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    res.status(200).json({
      success: true,
      data: application
    });
  } catch (error) {
    next(error);
  }
};

// Get applications by status
exports.getApplicationsByStatus = async (req, res, next) => {
  try {
    const { status } = req.params;
    const applications = await Application.findByStatus(status);

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    next(error);
  }
};

// Create new application
exports.createApplication = async (req, res, next) => {
  try {
    // Generate application number
    const applicationNumber = `APP-${Date.now()}`;
    
    const applicationData = {
      applicationNumber,
      ...req.body
    };

    const newApplication = await Application.create(applicationData);

    res.status(201).json({
      success: true,
      message: 'Application created successfully',
      data: newApplication
    });
  } catch (error) {
    next(error);
  }
};

// Update application
exports.updateApplication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedApplication = await Application.update(id, req.body);

    if (!updatedApplication) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Application updated successfully',
      data: updatedApplication
    });
  } catch (error) {
    next(error);
  }
};

// Delete application
exports.deleteApplication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedApplication = await Application.delete(id);

    if (!deletedApplication) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Application deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
```

Create `src/controllers/dashboardController.js`:

```javascript
const Application = require('../models/Application');
const pool = require('../config/database');

// Get dashboard metrics
exports.getDashboardMetrics = async (req, res, next) => {
  try {
    const metrics = {
      totalLoanBook: '₹414 Cr',
      applicationsThisMonth: await Application.countThisMonth(),
      disbursedThisMonth: '₹38.2 Cr',
      avgTAT: '14 days'
    };

    res.status(200).json({
      success: true,
      data: metrics
    });
  } catch (error) {
    next(error);
  }
};

// Get pipeline data
exports.getPipelineData = async (req, res, next) => {
  try {
    const query = `
      SELECT 
        current_stage,
        COUNT(*) as count
      FROM applications
      WHERE status != 'COMPLETED' AND status != 'REJECTED'
      GROUP BY current_stage
    `;
    
    const result = await pool.query(query);
    
    res.status(200).json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    next(error);
  }
};

// Get recent activity
exports.getRecentActivity = async (req, res, next) => {
  try {
    const query = `
      SELECT 
        entity_type as event,
        entity_id as reference,
        performed_by as "by",
        timestamp as time,
        action as status
      FROM audit_log
      ORDER BY timestamp DESC
      LIMIT 10
    `;
    
    const result = await pool.query(query);
    
    res.status(200).json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    next(error);
  }
};
```

#### 10. Create Routes

Create `src/routes/applicationRoutes.js`:

```javascript
const express = require('express');
const router = express.Router();
const {
  getAllApplications,
  getApplicationById,
  getApplicationsByStatus,
  createApplication,
  updateApplication,
  deleteApplication
} = require('../controllers/applicationController');

// Routes
router.get('/', getAllApplications);
router.get('/:id', getApplicationById);
router.get('/status/:status', getApplicationsByStatus);
router.post('/', createApplication);
router.put('/:id', updateApplication);
router.delete('/:id', deleteApplication);

module.exports = router;
```

Create `src/routes/dashboardRoutes.js`:

```javascript
const express = require('express');
const router = express.Router();
const {
  getDashboardMetrics,
  getPipelineData,
  getRecentActivity
} = require('../controllers/dashboardController');

router.get('/metrics', getDashboardMetrics);
router.get('/pipeline', getPipelineData);
router.get('/activity', getRecentActivity);

module.exports = router;
```

Create `src/routes/index.js`:

```javascript
const express = require('express');
const router = express.Router();

// Import route modules
const dashboardRoutes = require('./dashboardRoutes');
const applicationRoutes = require('./applicationRoutes');
// Import other routes as you create them

// Register routes
router.use('/dashboard', dashboardRoutes);
router.use('/applications', applicationRoutes);
// Register other routes

module.exports = router;
```

#### 11. Create Middleware

Create `src/middleware/errorHandler.js`:

```javascript
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Default error
  let error = {
    success: false,
    message: err.message || 'Server Error',
    statusCode: err.statusCode || 500
  };

  // PostgreSQL unique constraint violation
  if (err.code === '23505') {
    error.message = 'Duplicate field value entered';
    error.statusCode = 400;
  }

  // PostgreSQL foreign key violation
  if (err.code === '23503') {
    error.message = 'Referenced record not found';
    error.statusCode = 400;
  }

  // Send error response
  res.status(error.statusCode).json({
    success: false,
    message: error.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;
```

#### 12. Update package.json Scripts

Edit `package.json`:

```json
{
  "name": "lendsphere-server",
  "version": "1.0.0",
  "description": "LendSphere Backend API",
  "main": "src/server.js",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": ["lendsphere", "api", "express"],
  "author": "",
  "license": "ISC"
}
```

---

### Step 1.3: Frontend Setup (React + Tailwind)

#### 1. Create React App with Vite

```bash
# Navigate back to project root
cd ..

# Create React app
npm create vite@latest client -- --template react
cd client
npm install
```

#### 2. Install Tailwind CSS

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

#### 3. Configure Tailwind

Edit `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // LendSphere custom colors
        bg: '#f4f3ef',
        surface: '#fff',
        s2: '#f0efe9',
        s3: '#e8e7e0',
        tx: '#181715',
        tx2: '#6a6860',
        tx3: '#a09e99',
        blue: '#1a5faa',
        bbg: '#e8f1fb',
        btx: '#1a5faa',
        green: '#276026',
        gbg: '#e7f4e5',
        gtx: '#276026',
        amber: '#7a4800',
        abg: '#fef2dc',
        atx: '#7a4800',
        red: '#9e1f1f',
        rbg: '#fceaea',
        rtx: '#9e1f1f',
        purple: '#4d369a',
        pbg: '#f0ecfc',
        ptx: '#4d369a',
        teal: '#0d6760',
        tbg: '#e2f4f1',
        ttx: '#0d6760',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        'r': '8px',
        'rl': '12px',
      },
    },
  },
  plugins: [],
}
```

#### 4. Update CSS

Edit `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f4f3ef;
  color: #181715;
  font-size: 13px;
  line-height: 1.5;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f0efe9;
}

::-webkit-scrollbar-thumb {
  background: #d0cfca;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #b8b7b2;
}
```

#### 5. Install Additional Dependencies

```bash
npm install react-router-dom axios react-icons clsx date-fns
```

#### 6. Create Environment File

Create `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

#### 7. Setup Project Structure

```bash
# Create directory structure
mkdir -p src/{components/{common,layout,dashboard,masters,applications,analytics},pages,services,hooks,utils,context}

# Create placeholder files
touch src/components/layout/{Shell,Sidebar,Topbar}.jsx
touch src/components/common/{Badge,Button,Card,Input,Table}.jsx
touch src/pages/{Dashboard,ViewMasters,ViewApplications}.jsx
touch src/services/api.js
```

---

## 🔧 Phase 2: Backend Development (Detailed Implementation)

### Step 2.1: Complete All Models

I've provided the Application model. Create similar models for:

**`src/models/Partner.js`** - Partner management
**`src/models/MasterConfig.js`** - Master configurations
**`src/models/Document.js`** - Document handling

### Step 2.2: Complete All Controllers

Create controllers for each entity following the pattern shown in `applicationController.js`

### Step 2.3: Add Validation Middleware

Create `src/middleware/validator.js`:

```javascript
const { validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg
      }))
    });
  }
  
  next();
};

module.exports = validate;
```

---

## 🎨 Phase 3: Frontend Development (Detailed Implementation)

### Step 3.1: Create API Service

Create `src/services/api.js`:

```javascript
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
```

Create `src/services/dashboardService.js`:

```javascript
import api from './api';

export const getDashboardMetrics = async () => {
  const response = await api.get('/dashboard/metrics');
  return response.data.data;
};

export const getPipelineData = async () => {
  const response = await api.get('/dashboard/pipeline');
  return response.data.data;
};

export const getRecentActivity = async () => {
  const response = await api.get('/dashboard/activity');
  return response.data.data;
};
```

Create `src/services/applicationService.js`:

```javascript
import api from './api';

export const getAllApplications = async () => {
  const response = await api.get('/applications');
  return response.data.data;
};

export const getApplicationById = async (id) => {
  const response = await api.get(`/applications/${id}`);
  return response.data.data;
};

export const createApplication = async (data) => {
  const response = await api.post('/applications', data);
  return response.data.data;
};

export const updateApplication = async (id, data) => {
  const response = await api.put(`/applications/${id}`, data);
  return response.data.data;
};

export const deleteApplication = async (id) => {
  await api.delete(`/applications/${id}`);
};
```

### Step 3.2: Create Layout Components

`src/components/layout/Shell.jsx`:

```jsx
import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const Shell = ({ children }) => {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-5 bg-bg">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Shell;
```

`src/components/layout/Sidebar.jsx`:

```jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Settings, 
  FileText, 
  BarChart3, 
  ChevronRight 
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleMenu = (key) => {
    setExpandedMenus(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const navItems = [
    {
      label: 'OVERVIEW',
      items: [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard }
      ]
    },
    {
      label: 'CONFIGURATION',
      items: [
        {
          name: 'Master Config',
          icon: Settings,
          key: 'master',
          submenu: [
            { name: 'View Masters', path: '/masters' },
            { name: 'Add New Master', path: '/masters/new' }
          ]
        }
      ]
    },
    {
      label: 'APPLICATIONS',
      items: [
        {
          name: 'Applications',
          icon: FileText,
          key: 'apps',
          submenu: [
            { name: 'View Applications', path: '/applications' },
            { name: 'Create Application', path: '/applications/new' },
            { name: 'Approved Applications', path: '/applications/approved' },
            { name: 'Sanction', path: '/sanction' },
            { name: 'Disbursement', path: '/disbursement' }
          ]
        }
      ]
    },
    {
      label: 'INSIGHTS',
      items: [
        {
          name: 'Analytics & Reports',
          icon: BarChart3,
          key: 'analytics',
          submenu: [
            { name: 'Analytics Dashboard', path: '/analytics' },
            { name: 'Reports', path: '/reports' }
          ]
        }
      ]
    }
  ];

  return (
    <div className="w-[228px] flex-shrink-0 bg-surface border-r border-gray-200 flex flex-col overflow-y-auto">
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-base font-semibold text-tx">LendSphere</h1>
      </div>

      {navItems.map((section, idx) => (
        <div key={idx} className="py-2">
          <div className="text-[10px] font-bold text-tx3 px-4 py-1 uppercase tracking-wider">
            {section.label}
          </div>
          {section.items.map((item) => (
            <div key={item.name}>
              {item.submenu ? (
                <>
                  <div
                    onClick={() => toggleMenu(item.key)}
                    className="flex items-center justify-between px-4 py-2 cursor-pointer text-sm text-tx2 hover:bg-s2 border-l-2 border-transparent transition-all"
                  >
                    <div className="flex items-center gap-2">
                      <item.icon size={14} className="opacity-60" />
                      {item.name}
                    </div>
                    <ChevronRight 
                      size={10} 
                      className={`transition-transform ${expandedMenus[item.key] ? 'rotate-90' : ''}`}
                    />
                  </div>
                  <div className={`overflow-hidden transition-all duration-200 ${expandedMenus[item.key] ? 'max-h-96' : 'max-h-0'}`}>
                    {item.submenu.map((sub) => (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        className={`flex items-center gap-2 px-4 py-2 pl-10 text-xs text-tx2 hover:bg-s2 border-l-2 transition-all ${
                          location.pathname === sub.path ? 'bg-bbg text-btx border-blue font-medium' : 'border-transparent'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50" />
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 text-sm cursor-pointer border-l-2 transition-all ${
                    location.pathname === item.path
                      ? 'bg-bbg text-btx border-blue font-medium'
                      : 'text-tx2 hover:bg-s2 border-transparent'
                  }`}
                >
                  <item.icon size={14} className="opacity-60" />
                  {item.name}
                </Link>
              )}
            </div>
          ))}
        </div>
      ))}

      <div className="mt-auto p-4 border-t border-gray-200">
        <div className="text-[10px] text-tx3">Signed in as</div>
        <div className="text-xs font-medium text-tx mt-0.5">Admin</div>
      </div>
    </div>
  );
};

export default Sidebar;
```

`src/components/layout/Topbar.jsx`:

```jsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import Badge from '../common/Badge';
import Button from '../common/Button';

const Topbar = () => {
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return { title: 'Dashboard', subtitle: 'Co-Lending Platform Overview' };
    if (path === '/masters') return { title: 'Master Configurations', subtitle: 'View and manage master data' };
    if (path === '/applications') return { title: 'Applications', subtitle: 'Manage loan applications' };
    return { title: 'LendSphere', subtitle: '' };
  };

  const { title, subtitle } = getPageTitle();

  return (
    <div className="bg-surface border-b border-gray-200 px-5 py-3 flex items-center justify-between flex-shrink-0">
      <div>
        <div className="text-[15px] font-semibold text-tx">{title}</div>
        {subtitle && <div className="text-[11px] text-tx3 mt-0.5">{subtitle}</div>}
      </div>
      <div className="flex gap-2 items-center">
        <Badge variant="green">Platform Active</Badge>
        <Button size="sm">Audit Log</Button>
      </div>
    </div>
  );
};

export default Topbar;
```

### Step 3.3: Create Common Components

`src/components/common/Card.jsx`:

```jsx
import React from 'react';

const Card = ({ title, subtitle, children, action }) => {
  return (
    <div className="bg-surface border border-gray-200 rounded-rl mb-3.5">
      {title && (
        <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-tx">{title}</h3>
            {subtitle && <p className="text-xs text-tx2 mt-0.5">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  );
};

export default Card;
```

`src/components/common/Badge.jsx`:

```jsx
import React from 'react';
import clsx from 'clsx';

const Badge = ({ variant = 'blue', children, className }) => {
  const variants = {
    blue: 'bg-bbg text-btx',
    green: 'bg-gbg text-gtx',
    amber: 'bg-abg text-atx',
    red: 'bg-rbg text-rtx',
    purple: 'bg-pbg text-ptx',
    teal: 'bg-tbg text-ttx',
    gray: 'bg-s3 text-tx2',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};

export default Badge;
```

`src/components/common/Button.jsx`:

```jsx
import React from 'react';
import clsx from 'clsx';

const Button = ({ 
  children, 
  variant = 'default', 
  size = 'md', 
  onClick, 
  type = 'button',
  disabled = false,
  className 
}) => {
  const baseStyles = 'inline-flex items-center justify-center gap-1.5 rounded-r font-medium cursor-pointer border transition-all';
  
  const variants = {
    default: 'border-gray-300 bg-transparent text-tx hover:bg-s2',
    primary: 'bg-blue text-white border-transparent hover:opacity-90',
  };
  
  const sizes = {
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3.5 py-1.5 text-xs',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        baseStyles,
        variants[variant],
        sizes[size],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      {children}
    </button>
  );
};

export default Button;
```

### Step 3.4: Create Dashboard Page

`src/pages/Dashboard.jsx`:

```jsx
import React, { useEffect, useState } from 'react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { getDashboardMetrics, getRecentActivity } from '../services/dashboardService';

const Dashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [metricsData, activityData] = await Promise.all([
          getDashboardMetrics(),
          getRecentActivity()
        ]);
        setMetrics(metricsData);
        setRecentActivity(activityData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-full">Loading...</div>;
  }

  return (
    <div>
      {/* Metrics */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        <div className="bg-surface border border-gray-200 rounded-r p-4">
          <div className="text-xs text-tx2 mb-1">Total loan book</div>
          <div className="text-2xl font-semibold text-tx tracking-tight">
            {metrics?.totalLoanBook || '₹0'}
          </div>
          <div className="text-[10px] text-tx3 mt-0.5">FY 2026–27</div>
        </div>
        <div className="bg-surface border border-gray-200 rounded-r p-4">
          <div className="text-xs text-tx2 mb-1">Applications this month</div>
          <div className="text-2xl font-semibold text-tx tracking-tight">
            {metrics?.applicationsThisMonth || 0}
          </div>
          <div className="text-[10px] text-tx3 mt-0.5">+18% vs last month</div>
        </div>
        <div className="bg-surface border border-gray-200 rounded-r p-4">
          <div className="text-xs text-tx2 mb-1">Disbursed this month</div>
          <div className="text-2xl font-semibold text-tx tracking-tight">
            {metrics?.disbursedThisMonth || '₹0'}
          </div>
          <div className="text-[10px] text-tx3 mt-0.5">14 loans closed</div>
        </div>
        <div className="bg-surface border border-gray-200 rounded-r p-4">
          <div className="text-xs text-tx2 mb-1">Avg. processing TAT</div>
          <div className="text-2xl font-semibold text-tx tracking-tight">
            {metrics?.avgTAT || '0 days'}
          </div>
          <div className="text-[10px] text-tx3 mt-0.5">Across active cases</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-3.5 mb-3.5">
        <Card title="Application pipeline">
          <div className="space-y-2">
            {[
              { label: 'Intake & Validation', count: 12, percent: 85, color: 'bg-blue' },
              { label: 'BRE & Scoring', count: 8, percent: 60, color: 'bg-amber' },
              { label: 'Offer & Selection', count: 6, percent: 42, color: 'bg-teal' },
              { label: 'Sanction', count: 4, percent: 28, color: 'bg-purple' },
              { label: 'Disbursement', count: 3, percent: 21, color: 'bg-green' },
            ].map((stage) => (
              <div key={stage.label} className="flex items-center gap-2.5 text-xs">
                <div className="w-32 text-right text-tx2 flex-shrink-0">{stage.label}</div>
                <div className="flex-1 h-6 bg-s2 rounded overflow-hidden">
                  <div
                    className={`h-full ${stage.color} flex items-center px-2 text-white font-medium transition-all duration-500`}
                    style={{ width: `${stage.percent}%` }}
                  >
                    {stage.count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Partner loan volume">
          <div className="space-y-2.5">
            {[
              { name: 'ICICI Bank', amount: '₹182 Cr', percent: 48, color: 'bg-blue' },
              { name: 'South Indian Bank', amount: '₹87 Cr', percent: 27, color: 'bg-teal' },
              { name: 'GC Direct', amount: '₹95 Cr', percent: 25, color: 'bg-purple' },
            ].map((partner) => (
              <div key={partner.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-tx2">{partner.name}</span>
                  <span className="font-medium text-tx">{partner.amount} · {partner.percent}%</span>
                </div>
                <div className="h-1.5 bg-s3 rounded-sm overflow-hidden">
                  <div
                    className={`h-full ${partner.color} rounded-sm transition-all duration-500`}
                    style={{ width: `${partner.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card title="Recent activity">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 px-3 font-bold text-[10px] text-tx2 uppercase tracking-wide">Event</th>
                <th className="text-left py-2 px-3 font-bold text-[10px] text-tx2 uppercase tracking-wide">Reference</th>
                <th className="text-left py-2 px-3 font-bold text-[10px] text-tx2 uppercase tracking-wide">By</th>
                <th className="text-left py-2 px-3 font-bold text-[10px] text-tx2 uppercase tracking-wide">Time</th>
                <th className="text-left py-2 px-3 font-bold text-[10px] text-tx2 uppercase tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.length > 0 ? (
                recentActivity.map((activity, idx) => (
                  <tr key={idx} className="border-b border-gray-200 last:border-b-0 hover:bg-s2 transition-colors">
                    <td className="py-2.5 px-3 text-tx">{activity.event}</td>
                    <td className="py-2.5 px-3 text-tx">{activity.reference}</td>
                    <td className="py-2.5 px-3 text-tx">{activity.by}</td>
                    <td className="py-2.5 px-3 text-tx">{activity.time}</td>
                    <td className="py-2.5 px-3">
                      <Badge variant={activity.status === 'Active' ? 'green' : 'amber'}>
                        {activity.status}
                      </Badge>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="py-4 text-center text-tx3">
                    No recent activity
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
```

### Step 3.5: Setup Routing

`src/App.jsx`:

```jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Shell from './components/layout/Shell';
import Dashboard from './pages/Dashboard';
import ViewMasters from './pages/ViewMasters';
import ViewApplications from './pages/ViewApplications';

function App() {
  return (
    <BrowserRouter>
      <Shell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/masters" element={<ViewMasters />} />
          <Route path="/applications" element={<ViewApplications />} />
          {/* Add other routes as you build them */}
        </Routes>
      </Shell>
    </BrowserRouter>
  );
}

export default App;
```

---

## 🔗 Phase 4: Integration & Testing

### Step 4.1: Start Backend Server

```bash
# Terminal 1 - Backend
cd server
npm run dev

# You should see:
# 🚀 Server running on port 5000
# ✅ Database connected successfully
```

### Step 4.2: Start Frontend Development Server

```bash
# Terminal 2 - Frontend
cd client
npm run dev

# You should see:
# ➜  Local:   http://localhost:5173/
```

### Step 4.3: Test API Endpoints

Use Postman or curl to test:

```bash
# Test health check
curl http://localhost:5000/health

# Test dashboard metrics
curl http://localhost:5000/api/dashboard/metrics

# Test get all applications
curl http://localhost:5000/api/applications

# Test create application
curl -X POST http://localhost:5000/api/applications \
  -H "Content-Type: application/json" \
  -d '{
    "partnerId": 1,
    "customerName": "John Doe",
    "customerPan": "ABCDE1234F",
    "loanAmount": 500000,
    "loanPurpose": "Business Expansion"
  }'
```

### Step 4.4: Verify Frontend-Backend Connection

1. Open browser: `http://localhost:5173`
2. Open DevTools → Network tab
3. Navigate through the app
4. Verify API calls are successful (200 status)

---

## 🧪 Phase 5: Testing & Deployment

### Backend Testing

Create `server/src/__tests__/application.test.js`:

```javascript
const request = require('supertest');
const app = require('../server');

describe('Application API', () => {
  it('should get all applications', async () => {
    const res = await request(app).get('/api/applications');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('should create a new application', async () => {
    const newApp = {
      partnerId: 1,
      customerName: 'Test User',
      loanAmount: 100000
    };
    
    const res = await request(app)
      .post('/api/applications')
      .send(newApp);
      
    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
  });
});
```

Install testing dependencies:
```bash
npm install --save-dev jest supertest
```

### Frontend Testing

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest
```

### Production Build

**Backend:**
```bash
cd server
# Set NODE_ENV to production in .env
npm start
```

**Frontend:**
```bash
cd client
npm run build
# Creates optimized build in dist/ folder
```

### Deployment Options

1. **Heroku** - Easy deployment for both frontend and backend
2. **Vercel/Netlify** - Frontend deployment
3. **DigitalOcean/AWS** - Full-stack deployment
4. **Docker** - Containerized deployment

---

## 📚 Next Steps

1. **Authentication**
   - Add JWT-based authentication
   - Implement protected routes
   - Add user roles and permissions

2. **File Upload**
   - Integrate Multer for file uploads
   - Store documents with applications
   - Implement file preview

3. **Advanced Features**
   - Add real-time notifications (Socket.io)
   - Implement Excel export
   - Add PDF generation
   - Email notifications

4. **Performance**
   - Add caching (Redis)
   - Optimize database queries
   - Implement pagination

5. **DevOps**
   - Docker containerization
   - CI/CD pipeline (GitHub Actions)
   - Environment management
   - Monitoring and logging

---

## 🛠️ Troubleshooting

### Common Issues

**CORS Error:**
- Check `cors` configuration in `server.js`
- Verify `CLIENT_URL` in backend `.env`

**Database Connection Failed:**
```bash
# Check PostgreSQL status
sudo service postgresql status

# Restart PostgreSQL
sudo service postgresql restart
```

**Port Already in Use:**
```bash
# Kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173 (frontend)
lsof -ti:5173 | xargs kill -9
```

**Module Not Found:**
```bash
# Backend
cd server
rm -rf node_modules package-lock.json
npm install

# Frontend
cd client
rm -rf node_modules package-lock.json
npm install
```

---

## 📞 Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [PostgreSQL Tutorial](https://www.postgresql.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)

---

## 🎉 Congratulations!

You now have a complete roadmap to build LendSphere with React + Tailwind and Node.js + Express!

**Quick Start Summary:**

```bash
# 1. Setup Backend
cd server
npm install
npm run dev

# 2. Setup Frontend (in new terminal)
cd client
npm install
npm run dev

# 3. Access Application
# Frontend: http://localhost:5173
# Backend API: http://localhost:5000
```

Happy Coding! 🚀
