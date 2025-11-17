// PreviewPage.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function PreviewPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { formData, profilePhoto, resumeFile } = state || {};

  const handleBack = () => navigate(-1);
  const handlePrint = () => window.print();

  const handleFinalSubmit = async () => {
    const data = new FormData();
    Object.entries(formData).forEach(([key, val]) => data.append(key, val));
    if (profilePhoto) data.append("profilePhoto", profilePhoto);
    if (resumeFile) data.append("resume", resumeFile);

    try {
      await fetch("http://localhost:3001/apply", {
        method: "POST",
        body: data,
      });
      alert("Application submitted successfully!");
    } catch (error) {
      console.error(error);
      alert("Submission failed.");
    }
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h1>Preview Your Application</h1>

      {Object.entries(formData).map(([key, val]) => (
        <p key={key}>
          <strong>{key}:</strong> {val?.toString()}
        </p>
      ))}

      {profilePhoto && (
        <div>
          <strong>Profile Photo:</strong><br />
          <img
            src={URL.createObjectURL(profilePhoto)}
            alt="Profile"
            width="100"
            height="100"
          />
        </div>
      )}

      {resumeFile && (
        <p>
          <strong>Resume File:</strong> {resumeFile.name}
        </p>
      )}

      <br />
      <button onClick={handleBack}>Back to Edit</button>{" "}
      <button onClick={handlePrint}>Print / Download</button>{" "}
      <button onClick={handleFinalSubmit}>Submit Application</button>
    </div>
  );
}

export default PreviewPage;
