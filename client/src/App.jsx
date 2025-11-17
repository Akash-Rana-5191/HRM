// import React, { useRef, useState } from "react";
// import axios from "axios";
// import { useReactToPrint } from "react-to-print";
// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";
// // import './ApplicationForm.css';
// import './Application2.css';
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


import React, { useRef, useState, useEffect } from "react";
import axios from "axios";
// import { useReactToPrint } from "react-to-print";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
// import './ApplicationForm.css';
import './Application2.css';
import bannerImg from './assets/download2.png';
import AOS from "aos";
import "aos/dist/aos.css";


function App() {
  // holds and updates the field 
  const [formData, setFormData] = useState({
    fullName: "", dob: "", aadhar: "", gender: "", phone: "", email: "",
    street: "", city: "", state: "", pin: "", country: "",
    companyName: "", jobTitle: "", employmentType: "", startDate: "", endDate: "", stillWorking: false,
    reasonForLeaving: "", responsibilities: "", previousSalary: "", expectedSalary: "",
    hasReference: false, referenceName: "", referenceDesignation: "", referenceRelationship: "",
    referenceEmail: "", referencePhone: "", referenceType: "Select",
    appliedPosition: "", availability: "", willingToRelocate: "", remotePreference: "",
    priorExperience: "", motivation: "", strengths: "", appliedBefore: "", appliedBeforeDate: "", declaration: false,
  });

  // Animate On Scroll
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,     
    });
  }, []);

  // selected profile,resume , preview , printing and download pdf
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const previewRef = useRef();

  //  function for handles input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  //  functions  for handle file uploads
  const handlePhotoUpload = (e) => setProfilePhoto(e.target.files[0]);
  const handleResumeUpload = (e) => setResumeFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Checks the declaration is accepted
    if (!formData.declaration) return alert("Please accept the declaration before submitting.");

    // Collects all form data
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    if (profilePhoto) data.append("profilePhoto", profilePhoto);
    if (resumeFile) data.append("resume", resumeFile);

    // Sends data to the backend using Axios
    try {
      await axios.post("http://localhost:3001/apply", data);
      alert("Application submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to submit application.");
    }
  };

  // user download a preview of the application form 
  const handleDownloadPDF = async () => {
    if (!previewRef.current) return;
    const canvas = await html2canvas(previewRef.current);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    const width = pdf.internal.pageSize.getWidth();
    const height = (canvas.height * width) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, width, height);
    const userName = formData.fullName?.trim().replace(/\s+/g, "_") || "User";
    const position = formData.appliedPosition?.trim().replace(/\s+/g, "_") || "Application";
    const fileName = `-${userName}_${position}.pdf`;
    pdf.save(fileName);
  };
  const labelRef = useRef(null);

  const handleClick = () => {
    if (labelRef.current) {
      labelRef.current.classList.add("focused");
    }
  };



  // const animatedlabel = () => {

  // }

  //  clears data from Application Form
  const handleClear = () => {
    setFormData({
      fullName: "", dob: "", aadhar: "", gender: "", phone: "", email: "",
      street: "", city: "", state: "", pin: "", country: "",
      companyName: "", jobTitle: "", employmentType: "", startDate: "", endDate: "", stillWorking: false,
      reasonForLeaving: "", responsibilities: "", previousSalary: "", expectedSalary: "",
      hasReference: false, referenceName: "", referenceDesignation: "", referenceRelationship: "",
      referenceEmail: "", referencePhone: "", referenceType: "Select",
      appliedPosition: "", availability: "", willingToRelocate: "", remotePreference: "",
      priorExperience: "", motivation: "", strengths: "", appliedBefore: "", appliedBeforeDate: "", declaration: false,
    });
    setProfilePhoto(null);
    setResumeFile(null);
    setShowPreview(false);
  };
  

  return (
    <div className="app-wrapper" style={{ fontFamily: "'AvertaStd', Arial", padding: "20px" }}>
      <div className="form-container" data-aos="fade-up" data-aos-duration="2000">
        <img src={bannerImg} alt="Hiring Banner" className="banner-img" />

        {!showPreview && (
          <form onSubmit={handleSubmit} encType="multipart/form-data" >
            <h2>Personal Details</h2>
            <div class="row">
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000"> 
                <input name="fullName" placeholder="Full Name*" required onChange={handleChange} value={formData.fullName} />
              </div>
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000">
                <input type="date" name="dob" required onChange={handleChange} value={formData.dob} />
              </div>
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000">
                <input name="aadhar" placeholder="Aadhar No." onChange={handleChange} value={formData.aadhar} />
              </div>
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000">
                <input name="gender" placeholder="Gender" onChange={handleChange} value={formData.gender} />
              </div>
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000">
                <input name="phone" placeholder="Phone*" required onChange={handleChange} value={formData.phone} />
              </div>
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000">
                <input name="email" placeholder="Email*" required onChange={handleChange} value={formData.email} />
              </div>
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000">
                <input name="street" placeholder="Street Address" onChange={handleChange} value={formData.street} />
              </div>
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000">
                <input name="city" placeholder="City" onChange={handleChange} value={formData.city} />
              </div>
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000">
                <input name="state" placeholder="State" onChange={handleChange} value={formData.state} />
              </div>
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000">
                <input name="pin" placeholder="Pin Code" onChange={handleChange} value={formData.pin} />
              </div>
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000">
                <input name="country" placeholder="Country" onChange={handleChange} value={formData.country} />
              </div>
              <div class="col-12 profile-photo" data-aos="fade-up" data-aos-duration="2000">
                <label class="w-100">Profile Photo: <input class="mt-2" type="file" accept="image/*" onChange={handlePhotoUpload} /></label>
              </div>
            </div>

            <h2 data-aos="fade-up" data-aos-duration="2000">Previous Job Details</h2>
            <div class="row">
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000">
                <input name="companyName" placeholder="Company Name" onChange={handleChange} value={formData.companyName} />
              </div>
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000">
                <input name="jobTitle" placeholder="Job Title / Position" onChange={handleChange} value={formData.jobTitle} />
              </div>
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="2000">
                <input name="employmentType" placeholder="Employment Type" onChange={handleChange} value={formData.employmentType} />
              </div>
              <div class="col-12" data-aos="fade-up" data-aos-duration="2000">
                <div class="row">
                  <div class="col-12 col-md-6" data-aos="fade-up" data-aos-duration="2000">
                    <label class="mb-2">Start Date</label>
                    <input type="date" name="startDate" onChange={handleChange} value={formData.startDate} /> 
                  </div>
                  <div class="col-12 col-md-6" data-aos="fade-up" data-aos-duration="2000">
                    {!formData.stillWorking && (
                    <>
                      <label class="mb-2">End Date</label>
                      <input type="date" name="endDate" onChange={handleChange} value={formData.endDate} />
                    </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="checkbox-group" data-aos="fade-up" data-aos-duration="2000">
              <label>
                <input type="checkbox" name="stillWorking" checked={formData.stillWorking} onChange={(e) =>
                  setFormData({ ...formData, stillWorking: e.target.checked, endDate: e.target.checked ? "" : formData.endDate })} />
                Still Working
              </label>
            </div>
            <div class="row">
              <div class="col-12 col-md-6" data-aos="fade-up" data-aos-duration="2000">
                <input name="reasonForLeaving" placeholder="Reason for Leaving" onChange={handleChange} value={formData.reasonForLeaving} /><br />
              </div>
              <div class="col-12 col-md-6" data-aos="fade-up" data-aos-duration="2000">
                <input name="responsibilities" placeholder="Responsibilities" onChange={handleChange} value={formData.responsibilities} /><br />
              </div>
              <div class="col-12 col-md-6" data-aos="fade-up" data-aos-duration="2000">
                <input name="previousSalary" placeholder="Previous Salary" onChange={handleChange} value={formData.previousSalary} /><br />
              </div>
              <div class="col-12 col-md-6" data-aos="fade-up" data-aos-duration="2000">
                <input name="expectedSalary" placeholder="Expected Salary" onChange={handleChange} value={formData.expectedSalary} /><br />
              </div>
            </div>

            <h2 data-aos="fade-up" data-aos-duration="2000">Reference</h2>
            <div className="checkbox-group single-line" data-aos="fade-up" data-aos-duration="2000">
              <label>
                <input type="checkbox" name="hasReference" checked={formData.hasReference} onChange={handleChange} />
                Do you have a reference?
              </label>
            </div>

            {formData.hasReference && (
              <>
              <div className="row">
                <div class="col-12 col-md-6">
                  <input name="referenceName" required placeholder="Reference Name" onChange={handleChange} value={formData.referenceName} />
                </div>
                <div class="col-12 col-md-6">
                  <input name="referenceDesignation" placeholder="Designation / Title" onChange={handleChange} value={formData.referenceDesignation} />
                </div>
                <div class="col-12 col-md-6">
                  <input name="referenceRelationship" placeholder="Relationship to You" onChange={handleChange} value={formData.referenceRelationship} />
                </div>
                <div class="col-12 col-md-6">
                  <input name="referenceEmail" placeholder="Reference Email" onChange={handleChange} value={formData.referenceEmail} />
                </div>
                <div class="col-12 col-md-6">
                  <input name="referencePhone" placeholder="Reference Phone" onChange={handleChange} value={formData.referencePhone} />
                </div>
                <div class="col-12 col-md-6">
                  <div class="refrence-type animated-label" ref={labelRef} onClick={handleClick}>
                  <label>Reference Type</label>
                  <select name="referenceType" onChange={handleChange} value={formData.referenceType}>
                    <option value="Select"></option>
                    <option value="Professional">Professional</option>
                    <option value="Academic">Academic</option>
                    <option value="Personal">Personal</option>
                  </select>
                </div>
                </div>
              </div>                
              </>
            )}

            <h2 data-aos="fade-up" data-aos-duration="2000">Additional Job-Related Questions</h2>
            <input name="appliedPosition" placeholder="Position Applying For" onChange={handleChange} value={formData.appliedPosition} data-aos="fade-up" data-aos-duration="2000" />
            <h4 data-aos="fade-up" data-aos-duration="2000">Joining</h4>
            <select name="availability" onChange={handleChange} value={formData.availability} data-aos="fade-up" data-aos-duration="2000">
              <option value="Select">Select</option>
              <option value="Immediately">Immediately</option>
              <option value="After notice period">After notice period</option>
            </select><br />

            <div className="radio-group" data-aos="fade-up" data-aos-duration="2000">
              <span>Relocate:</span>
              <label><input type="radio" name="willingToRelocate" value="Yes" checked={formData.willingToRelocate === "Yes"} onChange={handleChange} /> Yes</label>
              <label><input type="radio" name="willingToRelocate" value="No" checked={formData.willingToRelocate === "No"} onChange={handleChange} /> No</label>
            </div>

            <div className="radio-group" data-aos="fade-up" data-aos-duration="2000">
              <span>Work Preference:</span>
              <label><input type="radio" name="remotePreference" value="Yes" checked={formData.remotePreference === "Yes"} onChange={handleChange} /> Work from Home</label>
              <label><input type="radio" name="remotePreference" value="No" checked={formData.remotePreference === "No"} onChange={handleChange} /> Work from Office</label>
              <label><input type="radio" name="remotePreference" value="Either" checked={formData.remotePreference === "Either"} onChange={handleChange} /> Hybrid</label>
            </div>

            <div class="row" data-aos="fade-up" data-aos-duration="2000">
              <div class="col-12 col-md-6 col-lg-4">
                <input name="priorExperience" placeholder="Any Prior Experience?" onChange={handleChange} value={formData.priorExperience} />
              </div>
              <div class="col-12 col-md-6 col-lg-4">
                <input name="motivation" placeholder="Why do you want to join us?" onChange={handleChange} value={formData.motivation} />
              </div>
              <div class="col-12 col-md-6 col-lg-4">
                <input name="strengths" placeholder="What are your strengths?" onChange={handleChange} value={formData.strengths} />
              </div>
            </div>

            <div className="radio-inline-group" data-aos="fade-up" data-aos-duration="2000">
              <label>Applied Before:</label>
              <label><input class="m-0" type="radio" name="appliedBefore" value="Yes" checked={formData.appliedBefore === "Yes"} onChange={handleChange} /> Yes</label>
              <label><input class="m-0" type="radio" name="appliedBefore" value="No" checked={formData.appliedBefore === "No"} onChange={handleChange} /> No</label>
            </div>

            {formData.appliedBefore === "Yes" && (
              <>
                <label>Applied Date:</label>
                <input type="date" name="appliedBeforeDate" onChange={handleChange} value={formData.appliedBeforeDate} /><br />
              </>
            )}

            <h2 data-aos="fade-up" data-aos-duration="2000">Resume Upload</h2>
            <input type="file" accept=".pdf,.doc,.docx" required onChange={handleResumeUpload} data-aos="fade-up" data-aos-duration="2000" /><br />

            <div className="checkbox-group single-line" data-aos="fade-up" data-aos-duration="2000">
              <label>
                <input type="checkbox" name="declaration" checked={formData.declaration} onChange={handleChange} />
                I declare that the information is correct
              </label>
            </div>

            <br />
            <button className="button print" type="submit" data-aos="fade-up" data-aos-duration="2000">Submit Application</button>
          </form>
        )}

        <br />
        <button className="button secondary" onClick={() => setShowPreview(!showPreview)} data-aos="fade-up" data-aos-duration="2000">
          {showPreview ? "Back to Form" : "Preview Form"}
        </button>
        <button className="button clear" onClick={handleClear} data-aos="fade-up" data-aos-duration="2000">Clear</button>

        {showPreview && (
          <>
            <button className="button primary" onClick={handleDownloadPDF}>Download PDF</button>
            <h2 style={{textAlign: "center"}}>Preview Application</h2>
            <div ref={previewRef} style={{ border: "1px solid #ccc", padding: "20px", marginTop: "20px" }}>
              <div class="logo mb-3">
                <img src={bannerImg} alt="" srcset="" />
              </div>
              <h2 style={{ textAlign: "center" }}>Your Application</h2>
              <div class="row">
                {Object.entries(formData).map(([key, val]) => {
  if (key === "declaration") return null;
  if (key.startsWith("reference") && !formData.hasReference) return null;

  // used for form preview section (profile photo, resume, and  time)
  return (
    <div class="col-6 "  key={key}>
      <p class= "mb-3">
        <strong>{key
          .replace(/([A-Z])/g, ' $1')
          .replace(/^./, str => str.toUpperCase())
          .replace(/\b\w/g, str => str.toUpperCase())
        }:</strong>{" "}
        {typeof val === "boolean" ? (val ? "Yes" : "No") : val || " "}
      </p>
    </div>
  );
})}
<div style={{ marginTop: "2rem", textAlign: "center", fontStyle: "italic", fontSize: "14px", color: "#555" }}>
  <p>Form downloaded on: {new Date().toLocaleString()}</p>
</div>

              </div>
              {profilePhoto && (
                <div>
                  <p><strong>Profile Photo:</strong></p>
                  <img src={URL.createObjectURL(profilePhoto)} alt="Profile" width="150" />
                </div>
              )}
              {resumeFile && (
                <p><strong>Resume File:</strong> {resumeFile.name}</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
