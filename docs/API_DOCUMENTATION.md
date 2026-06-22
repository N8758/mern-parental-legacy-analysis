# Parental Legacy API Documentation

## Project Overview

This project is a Dynamic Parental Legacy Analysis API built using Node.js, Express.js, React, XLSX, Chart.js, and PDFKit.

The application allows users to:

* Upload a baseline Excel file.
* Analyze parental legacy factors.
* Dynamically generate new values based on birth date.
* Visualize data using charts.
* Download a PDF report.

---

# Base URL

http://localhost:5000/api

---

# 1. Upload Excel

### Endpoint

POST /upload

### Description

Uploads and parses the baseline Excel file.

### Request

Content-Type: multipart/form-data

Key:

file : Test.xlsx

### Success Response

```json
{
  "success": true,
  "message": "File uploaded successfully"
}
```

---

# 2. Analyze Data

### Endpoint

GET /analyze

### Description

Analyzes the uploaded baseline data.

### Success Response

```json
{
  "motherTotal": 48.962,
  "fatherTotal": 51.038,
  "total": 100,
  "highestMother": {},
  "lowestMother": {},
  "highestFather": {},
  "lowestFather": {}
}
```

---

# 3. Generate Data

### Endpoint

POST /generate

### Description

Generates dynamic parental legacy values based on the birth date.

### Request Body

```json
{
  "birthDate": "2003-12-02"
}
```

### Rules

* Odd dates: Mother values are higher.
* Even dates: Father values are higher.
* Total of all values always equals exactly 100.000.

### Success Response

```json
{
  "birthDate": "2003-12-02",
  "generatedData": []
}
```

---

# 4. Visualize Data

### Endpoint

GET /visualize

### Description

Returns visualization data for:

* Bar Chart
* Pie Chart

### Success Response

```json
{
  "motherTotal": 48.962,
  "fatherTotal": 51.038
}
```

---

# 5. Download Report

### Endpoint

GET /report

### Description

Generates and downloads a PDF report containing:

* Uploaded Data
* Analysis Results
* Generated Values
* Charts

---

# Project Setup

## Backend

```bash
cd backend
npm install
npm run dev
```

Server:

http://localhost:5000

---

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Application:

http://localhost:5173

---

# Technologies Used

* Node.js
* Express.js
* React.js
* XLSX
* Multer
* Chart.js
* PDFKit
* Axios

---

# Floating Point Handling

The application ensures that the total always equals exactly 100.000.

After generating all values, the remaining difference from 100.000 is calculated and added to the final factor.

Example:

```js
const diff = Number((100 - total).toFixed(3));
lastValue += diff;
```

This guarantees:

Mother Total + Father Total = 100.000

---

# Author

Nilesh Pulate
MERN Stack Developer
