const express = require("express");
const cors = require("cors");
const multer = require("multer");
const mysql = require("mysql2");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// MySQL connection setup
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "hrm"
});

// MySQL connection error msg
db.connect((err) => {
  if (err) {
    console.error("MySQL connection error:", err);
  } else {
    console.log("Connected to MySQL database");
  }
});

// Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) =>
    cb(null, file.originalname)
    // cb(null, Date.now() + path.extname(file.originalname))
});

// Upload middleware (for profilePhoto and resume)
const upload = multer({ storage });

// Sanitize date (empty string  returns null)
const sanitizeDate = (value) => {
  return value && value.trim() !== "" ? value : null;
};

// Convert booleans(true and false) strings to 1 or 0
const sanitizeBool = (value) => {
  if (typeof value === "string") {
    return value.toLowerCase() === "true" ? 1 : 0;
  }
  return value ? 1 : 0;
}; 

//  to handle job application form
app.post(
  "/apply",
  upload.fields([
    { name: "profilePhoto", maxCount: 1 },
    { name: "resume", maxCount: 1 }
  ]),
  (req, res) => {
    const {
      fullName, dob, aadhar, gender, phone, email,
      street, city, state, pin, country,
      companyName, jobTitle, employmentType, startDate, endDate, stillWorking,
      reasonForLeaving, responsibilities, previousSalary, expectedSalary,
      referenceName, referenceDesignation, referenceRelationship,
      referenceEmail, referencePhone, referenceType,
      appliedPosition, availability, willingToRelocate, remotePreference,
      priorExperience, motivation, strengths,
      appliedBefore, appliedBeforeDate, declaration
    } = req.body;

    // Access uploaded files
    const profilePhoto = req.files["profilePhoto"]
      ? `/uploads/${req.files["profilePhoto"][0].filename}`
      : null;

    const resume = req.files["resume"]
      ? `/uploads/${req.files["resume"][0].filename}`
      : null;

    // SQL query
    const sql = `
      INSERT INTO job_applications (
        full_name, dob, aadhar_no, gender, phone, email,
        street_address, city, state, pin_code, country,
        profile_photo, resume,
        company_name, job_title, employment_type, start_date, end_date, still_working,
        reason_for_leaving, responsibilities, previous_salary, expected_salary,
        reference_name, reference_designation, reference_relationship,
        reference_email, reference_phone, reference_type,
        applied_position, availability, willing_to_relocate, remote_preference,
        prior_experience, motivation, strengths,
        applied_before, applied_before_date, declaration
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    // Values with sanitization
    const values = [
      fullName,
      sanitizeDate(dob),
      aadhar,
      gender,
      phone,
      email,
      street,
      city,
      state,
      pin,
      country,
      profilePhoto,
      resume,
      companyName,
      jobTitle,
      employmentType,
      sanitizeDate(startDate),
      sanitizeDate(endDate),
      sanitizeBool(stillWorking),
      reasonForLeaving,
      responsibilities,
      previousSalary,
      expectedSalary,
      referenceName,
      referenceDesignation,
      referenceRelationship,
      referenceEmail,
      referencePhone,
      referenceType,
      appliedPosition,
      availability,
      willingToRelocate,
      remotePreference,
      priorExperience,
      motivation,
      strengths,
      appliedBefore,
      sanitizeDate(appliedBeforeDate),
      sanitizeBool(declaration)
    ];

    // Execute query
    db.query(sql, values, (err, result) => {
      if (err) {
        console.error("Insert error:", err);
        return res.status(500).json({ error: "Application submission failed." });
      }
      res.status(200).json({ message: "Application submitted successfully." });
    });
  }
);

// Start the server
app.listen(3001, () => {
  console.log("Server is running on http://localhost:3001");
});
