# Dynamic Parental Legacy Analysis API

## Overview

This project is a full-stack application developed as part of the MERN Full Stack Developer Technical Assessment.

The application processes, analyzes, and dynamically generates parental legacy data based on an individual's birth date.

The system provides:

* Excel file upload and parsing
* Baseline data analysis
* Dynamic value generation
* Data visualization using charts
* PDF report generation
* React dashboard

---

# Tech Stack

## Backend

* Node.js
* Express.js
* Multer
* XLSX
* PDFKit
* Chart.js
* chartjs-node-canvas

## Frontend

* React.js
* Vite
* Axios
* react-chartjs-2

---

# Project Structure

```text
parental-legacy-api
│
├── backend
├── frontend
├── docs
└── README.md
```

---

# Features

## 1. Upload Excel File

Uploads and parses the baseline parental legacy Excel file.

Endpoint:

```http
POST /api/upload
```

---

## 2. Analyze Data

Analyzes the uploaded data and returns:

* Mother Total
* Father Total
* Combined Total
* Highest and Lowest Factors

Endpoint:

```http
GET /api/analyze
```

---

## 3. Generate Dynamic Data

Accepts a birth date and generates new values.

Endpoint:

```http
POST /api/generate
```

Request:

```json
{
  "birthDate": "2003-12-02"
}
```

Rules:

* Odd Dates → Mother values are higher.
* Even Dates → Father values are higher.
* Combined total is always exactly 100.000.

---

## 4. Visualize Data

Generates:

* Bar Chart
* Pie Chart

Endpoint:

```http
GET /api/visualize
```

---

## 5. PDF Report

Generates and downloads a report containing:

* Analysis
* Generated Values
* Charts

Endpoint:

```http
GET /api/report
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
cd parental-legacy-api
```

---

# Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

# Frontend Setup

```bash
cd frontend
npm install
npm install axios react-chartjs-2 chart.js
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# Environment Variables

Create:

```text
backend/.env
```

Add:

```env
PORT=5000
NODE_ENV=development
```

---

# API Endpoints

| Method | Endpoint       | Description             |
| ------ | -------------- | ----------------------- |
| POST   | /api/upload    | Upload Excel file       |
| GET    | /api/analyze   | Analyze baseline data   |
| POST   | /api/generate  | Generate dynamic values |
| GET    | /api/visualize | Generate chart data     |
| GET    | /api/report    | Download PDF report     |

---

# Example Workflow

```text
Upload Excel
      ↓
Analyze Data
      ↓
Generate Dynamic Values
      ↓
Visualize Charts
      ↓
Download PDF Report
```

---

# Floating Point Handling

The system guarantees that the total value always equals exactly 100.000.

Approach:

1. Generate values for all factors.
2. Calculate the current total.
3. Calculate the remaining difference:

```js
const diff = Number((100 - total).toFixed(3));
```

4. Add the difference to the final factor:

```js
lastValue += diff;
```

This ensures:

```text
Mother Total + Father Total = 100.000
```

for every generated result.

---

# Sample Request

```http
POST /api/generate
```

```json
{
  "birthDate": "2003-12-02"
}
```

---

# Sample Response

```json
{
  "motherTotal": 48.962,
  "fatherTotal": 51.038,
  "total": 100.000
}
```

---

# Documentation

Additional documentation is available in:

```text
docs/API_DOCUMENTATION.md
docs/PostmanCollection.json
```

---

# Author

Nilesh Pulate

BE Information Technology

MERN Stack Developer

GitHub:
https://github.com/<your-username>

Email: <your-email>
