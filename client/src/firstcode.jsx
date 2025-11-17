// import React, { useRef, useState } from "react";
// import axios from "axios";
// import { useReactToPrint } from "react-to-print";
// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";
// import './ApplicationForm.css';
// import bannerImg from './assets/download2.png';

// function App() {
//   const [formData, setFormData] = useState({
//     fullName: "", dob: "", aadhar: "", gender: "", phone: "", email: "",
//     street: "", city: "", state: "", pin: "", country: "",
//     companyName: "", jobTitle: "", employmentType: "", startDate: "", endDate: "", stillWorking: false,
//     reasonForLeaving: "", responsibilities: "", previousSalary: "", expectedSalary: "",
//     hasReference: false, referenceName: "", referenceDesignation: "", referenceRelationship: "",
//     referenceEmail: "", referencePhone: "", referenceType: "Select",
//     appliedPosition: "", availability: "", willingToRelocate: "", remotePreference: "",
//     priorExperience: "", motivation: "", strengths: "", appliedBefore: "", appliedBeforeDate: "", declaration: false,
//   });

//   const [profilePhoto, setProfilePhoto] = useState(null);
//   const [resumeFile, setResumeFile] = useState(null);
//   const [showPreview, setShowPreview] = useState(false);
//   const previewRef = useRef();

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handlePhotoUpload = (e) => setProfilePhoto(e.target.files[0]);
//   const handleResumeUpload = (e) => setResumeFile(e.target.files[0]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!formData.declaration) return alert("Please accept the declaration before submitting.");

//     const data = new FormData();
//     Object.entries(formData).forEach(([key, value]) => data.append(key, value));
//     if (profilePhoto) data.append("profilePhoto", profilePhoto);
//     if (resumeFile) data.append("resume", resumeFile);

//     try {
//       await axios.post("http://localhost:3001/apply", data);
//       alert("Application submitted successfully!");
//     } catch (err) {
//       console.error(err);
//       alert("Failed to submit application.");
//     }
//   };

//   const handleDownloadPDF = async () => {
//     if (!previewRef.current) return;
//     const canvas = await html2canvas(previewRef.current);
//     const imgData = canvas.toDataURL("image/png");
//     const pdf = new jsPDF();
//     const width = pdf.internal.pageSize.getWidth();
//     const height = (canvas.height * width) / canvas.width;
//     pdf.addImage(imgData, "PNG", 0, 0, width, height);
//     const userName = formData.fullName?.trim().replace(/\s+/g, "_") || "User";
//     const position = formData.appliedPosition?.trim().replace(/\s+/g, "_") || "Application";
//     const fileName = `-${userName}_${position}.pdf`;
//     pdf.save(fileName);
//   };

//   const handleClear = () => {
//     setFormData({
//       fullName: "", dob: "", aadhar: "", gender: "", phone: "", email: "",
//       street: "", city: "", state: "", pin: "", country: "",
//       companyName: "", jobTitle: "", employmentType: "", startDate: "", endDate: "", stillWorking: false,
//       reasonForLeaving: "", responsibilities: "", previousSalary: "", expectedSalary: "",
//       hasReference: false, referenceName: "", referenceDesignation: "", referenceRelationship: "",
//       referenceEmail: "", referencePhone: "", referenceType: "Select",
//       appliedPosition: "", availability: "", willingToRelocate: "", remotePreference: "",
//       priorExperience: "", motivation: "", strengths: "", appliedBefore: "", appliedBeforeDate: "", declaration: false,
//     });
//     setProfilePhoto(null);
//     setResumeFile(null);
//     setShowPreview(false);
//   };

//   return (
//     <div className="app-wrapper" style={{ fontFamily: "Arial", padding: "20px" }}>
//       <div className="form-container">
//         <img src={bannerImg} alt="Hiring Banner" className="banner-img" />

//         {!showPreview && (
//           <form onSubmit={handleSubmit} encType="multipart/form-data">
//             <h2>Personal Details</h2>
//             <input name="fullName" placeholder="Full Name*" required onChange={handleChange} value={formData.fullName} /><br />
//             <input type="date" name="dob" required onChange={handleChange} value={formData.dob} /><br />
//             <input name="aadhar" placeholder="Aadhar No." onChange={handleChange} value={formData.aadhar} /><br />
//             <input name="gender" placeholder="Gender" onChange={handleChange} value={formData.gender} /><br />
//             <input name="phone" placeholder="Phone*" required onChange={handleChange} value={formData.phone} /><br />
//             <input name="email" placeholder="Email*" required onChange={handleChange} value={formData.email} /><br />
//             <input name="street" placeholder="Street Address" onChange={handleChange} value={formData.street} /><br />
//             <input name="city" placeholder="City" onChange={handleChange} value={formData.city} /><br />
//             <input name="state" placeholder="State" onChange={handleChange} value={formData.state} /><br />
//             <input name="pin" placeholder="Pin Code" onChange={handleChange} value={formData.pin} /><br />
//             <input name="country" placeholder="Country" onChange={handleChange} value={formData.country} /><br />
//             <label>Profile Photo: <input type="file" accept="image/*" onChange={handlePhotoUpload} /></label><br />

//             <h2>Previous Job Details</h2>
//             <input name="companyName" placeholder="Company Name" onChange={handleChange} value={formData.companyName} /><br />
//             <input name="jobTitle" placeholder="Job Title / Position" onChange={handleChange} value={formData.jobTitle} /><br />
//             <input name="employmentType" placeholder="Employment Type" onChange={handleChange} value={formData.employmentType} /><br />

//             <label>Start Date</label>
//             <input type="date" name="startDate" onChange={handleChange} value={formData.startDate} /><br />

//             {!formData.stillWorking && (
//               <>
//                 <label>End Date</label>
//                 <input type="date" name="endDate" onChange={handleChange} value={formData.endDate} /><br />
//               </>
//             )}

//             <div className="checkbox-group">
//               <label>
//                 <input type="checkbox" name="stillWorking" checked={formData.stillWorking} onChange={(e) =>
//                   setFormData({ ...formData, stillWorking: e.target.checked, endDate: e.target.checked ? "" : formData.endDate })} />
//                 Still Working
//               </label>
//             </div>

//             <input name="reasonForLeaving" placeholder="Reason for Leaving" onChange={handleChange} value={formData.reasonForLeaving} /><br />
//             <input name="responsibilities" placeholder="Responsibilities" onChange={handleChange} value={formData.responsibilities} /><br />
//             <input name="previousSalary" placeholder="Previous Salary" onChange={handleChange} value={formData.previousSalary} /><br />
//             <input name="expectedSalary" placeholder="Expected Salary" onChange={handleChange} value={formData.expectedSalary} /><br />

//             <h2>Reference</h2>
//             <div className="checkbox-group single-line">
//               <label>
//                 <input type="checkbox" name="hasReference" checked={formData.hasReference} onChange={handleChange} />
//                 Do you have a reference?
//               </label>
//             </div>

//             {formData.hasReference && (
//               <>
//                 <input name="referenceName" placeholder="Reference Name" onChange={handleChange} value={formData.referenceName} /><br />
//                 <input name="referenceDesignation" placeholder="Designation / Title" onChange={handleChange} value={formData.referenceDesignation} /><br />
//                 <input name="referenceRelationship" placeholder="Relationship to You" onChange={handleChange} value={formData.referenceRelationship} /><br />
//                 <input name="referenceEmail" placeholder="Reference Email" onChange={handleChange} value={formData.referenceEmail} /><br />
//                 <input name="referencePhone" placeholder="Reference Phone" onChange={handleChange} value={formData.referencePhone} /><br />
//                 <h4>Reference Type</h4>
//                 <select name="referenceType" onChange={handleChange} value={formData.referenceType}>
//                   <option value="Select">Select</option>
//                   <option value="Professional">Professional</option>
//                   <option value="Academic">Academic</option>
//                   <option value="Personal">Personal</option>
//                 </select><br />
//               </>
//             )}

//             <h2>Additional Job-Related Questions</h2>
//             <input name="appliedPosition" placeholder="Position Applying For" onChange={handleChange} value={formData.appliedPosition} /><br />
//             <h4>Joining</h4>
//             <select name="availability" onChange={handleChange} value={formData.availability}>
//               <option value="Select">Select</option>
//               <option value="Immediately">Immediately</option>
//               <option value="After notice period">After notice period</option>
//             </select><br />

//             <div className="radio-group">
//               <span>Relocate:</span>
//               <label><input type="radio" name="willingToRelocate" value="Yes" checked={formData.willingToRelocate === "Yes"} onChange={handleChange} /> Yes</label>
//               <label><input type="radio" name="willingToRelocate" value="No" checked={formData.willingToRelocate === "No"} onChange={handleChange} /> No</label>
//             </div>

//             <div className="radio-group">
//               <span>Work Preference:</span>
//               <label><input type="radio" name="remotePreference" value="Yes" checked={formData.remotePreference === "Yes"} onChange={handleChange} /> Work from Home</label>
//               <label><input type="radio" name="remotePreference" value="No" checked={formData.remotePreference === "No"} onChange={handleChange} /> Work from Office</label>
//               <label><input type="radio" name="remotePreference" value="Either" checked={formData.remotePreference === "Either"} onChange={handleChange} /> Hybrid</label>
//             </div>

//             <input name="priorExperience" placeholder="Any Prior Experience?" onChange={handleChange} value={formData.priorExperience} /><br />
//             <input name="motivation" placeholder="Why do you want to join us?" onChange={handleChange} value={formData.motivation} /><br />
//             <input name="strengths" placeholder="What are your strengths?" onChange={handleChange} value={formData.strengths} /><br />

//             <div className="radio-inline-group">
//               <label>Applied Before:</label>
//               <label><input type="radio" name="appliedBefore" value="Yes" checked={formData.appliedBefore === "Yes"} onChange={handleChange} /> Yes</label>
//               <label><input type="radio" name="appliedBefore" value="No" checked={formData.appliedBefore === "No"} onChange={handleChange} /> No</label>
//             </div>

//             {formData.appliedBefore === "Yes" && (
//               <>
//                 <label>Applied Date:</label>
//                 <input type="date" name="appliedBeforeDate" onChange={handleChange} value={formData.appliedBeforeDate} /><br />
//               </>
//             )}

//             <h2>Resume Upload</h2>
//             <input type="file" accept=".pdf,.doc,.docx" required onChange={handleResumeUpload} /><br />

//             <div className="checkbox-group single-line">
//               <label>
//                 <input type="checkbox" name="declaration" checked={formData.declaration} onChange={handleChange} />
//                 I declare that the information is correct
//               </label>
//             </div>

//             <br />
//             <button className="button print" type="submit">Submit Application</button>
//           </form>
//         )}

//         <br />
//         <button className="button secondary" onClick={() => setShowPreview(!showPreview)}>
//           {showPreview ? "Back to Form" : "Preview Form"}
//         </button>
//         <button className="button clear" onClick={handleClear}>Clear</button>

//         {showPreview && (
//           <>
//             <button className="button primary" onClick={handleDownloadPDF}>Download PDF</button>
//             <h2>Preview Application</h2>
//             <div ref={previewRef} style={{ border: "1px solid #ccc", padding: "20px", marginTop: "20px" }}>
//               <h2 style={{ textAlign: "center" }}>Your Application</h2>
//               {Object.entries(formData).map(([key, val]) => (
//                 key !== "declaration" && key !== "hasReference" && (
//                   <p key={key}>
//                     <strong>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()).replace(/\b\w/g, str => str.toUpperCase())}:</strong>{" "}
//                     {typeof val === "boolean" ? (val ? "Yes" : "No") : val || "N/A"}
//                   </p>
//                 )
//               ))}
//               {profilePhoto && (
//                 <div>
//                   <p><strong>Profile Photo:</strong></p>
//                   <img src={URL.createObjectURL(profilePhoto)} alt="Profile" width="150" />
//                 </div>
//               )}
//               {resumeFile && (
//                 <p><strong>Resume File:</strong> {resumeFile.name}</p>
//               )}
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;
