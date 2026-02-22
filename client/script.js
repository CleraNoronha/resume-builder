function saveResume() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const summary = document.getElementById("summary").value;
  const skills = document.getElementById("skills").value;

  const resumeData = { name, email, phone, summary, skills };
  localStorage.setItem("resume", JSON.stringify(resumeData));

  displayResume();
}

function displayResume() {
  const data = JSON.parse(localStorage.getItem("resume"));
  if (!data) return;

  document.getElementById("preview").innerHTML = `
    <div class="resume-header">
        <h1>${data.name}</h1>
        <p class="contact">${data.email} | ${data.phone}</p>
    </div>

    <div class="resume-section">
        <h3>Summary</h3>
        <p>${data.summary}</p>
    </div>

    <div class="resume-section">
        <h3>Skills</h3>
        <ul>
            ${data.skills.split(",").map(skill => `<li>${skill.trim()}</li>`).join("")}
        </ul>
    </div>

    <div class="resume-section">
        <h3>Experience</h3>
        <p>Add your experience here...</p>
    </div>

    <div class="resume-section">
        <h3>Education</h3>
        <p>Add your education here...</p>
    </div>
  `;
}

function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const content = document.getElementById("preview").innerText;
  doc.text(content, 10, 10);
  doc.save("resume.pdf");
}

// Wait for DOM to be ready
document.addEventListener("DOMContentLoaded", function() {
  displayResume();
  initAuthForms();
});

// Initialize auth forms
function initAuthForms() {
  // Login form handling
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      try {
        const response = await fetch("/api/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (response.ok) {
          // Store user data and token in localStorage
          localStorage.setItem("user", JSON.stringify(data.user));
          localStorage.setItem("token", data.token);
          // Redirect to dashboard
          window.location.href = "dashboard.html";
        } else {
          alert(data.error || "Login failed. Please check your credentials.");
        }
      } catch (err) {
        console.error("Login error:", err);
        alert("An error occurred during login. Please try again.");
      }
    });
  }

  // Register form handling
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const passwordInput = document.getElementById("password");
      
      const name = nameInput.value;
      const email = emailInput.value;
      const password = passwordInput.value;

      console.log("Registering with:", { name, email });

      try {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, password }),
        });

        const data = await response.json();
        console.log("Registration response:", response.status, data);

        if (response.ok) {
          alert("Registration successful! Please login.");
          // Switch to login form
          document.getElementById("showLogin").click();
          // Clear register form
          registerForm.reset();
        } else {
          alert(data.error || "Registration failed. Please try again.");
        }
      } catch (err) {
        console.error("Registration error:", err);
        alert("An error occurred during registration: " + err.message);
      }
    });
  }
}

// Dashboard authentication check
function checkAuth() {
  const user = localStorage.getItem("user");
  if (!user && window.location.href.includes("dashboard")) {
    window.location.href = "index.html";
  }
}

// Run auth check on page load
if (window.location.href.includes("dashboard")) {
  checkAuth();
  // Load resumes if user is logged in
  if (localStorage.getItem("user")) {
    loadResumes();
  }
}

// Preview and Download Resume function
function previewResume() {
  const title = document.getElementById("title").value;
  
  // Get selected template
  const template = selectedTemplate || 'modern';

  // Collect personal info
  const personalInfo = {
    name: document.getElementById("fullName").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    address: document.getElementById("address").value,
    linkedin: document.getElementById("linkedin").value,
    website: document.getElementById("website").value
  };

  // Validate required fields
  if (!personalInfo.name || !personalInfo.email) {
    alert("Please fill in your Name and Email");
    return;
  }

  // Collect objective
  const objective = document.getElementById("objective").value;

  // Collect experience
  const experienceEntries = document.querySelectorAll('.experience-entry');
  const experience = [];
  experienceEntries.forEach(entry => {
    const company = entry.querySelector('.exp-company').value;
    if (company) {
      experience.push({
        company: company,
        position: entry.querySelector('.exp-position').value,
        startDate: entry.querySelector('.exp-start').value,
        endDate: entry.querySelector('.exp-end').value,
        description: entry.querySelector('.exp-description').value
      });
    }
  });

  // Collect education
  const educationEntries = document.querySelectorAll('.education-entry');
  const education = [];
  educationEntries.forEach(entry => {
    const institution = entry.querySelector('.edu-institution').value;
    if (institution) {
      education.push({
        institution: institution,
        degree: entry.querySelector('.edu-degree').value,
        field: entry.querySelector('.edu-field').value,
        graduationDate: entry.querySelector('.edu-graduation').value
      });
    }
  });

  // Collect skills
  const skillsInput = document.getElementById("skills").value;
  const skills = skillsInput ? skillsInput.split(',').map(s => s.trim()).filter(s => s) : [];

  // Collect photo (base64)
  const photo = document.getElementById("photoData")?.value || "";

  // Collect projects
  const projectEntries = document.querySelectorAll('.project-entry');
  const projects = [];
  projectEntries.forEach(entry => {
    const projName = entry.querySelector('.proj-name')?.value;
    if (projName) {
      projects.push({
        name: entry.querySelector('.proj-name').value,
        tech: entry.querySelector('.proj-tech').value,
        description: entry.querySelector('.proj-description').value,
        link: entry.querySelector('.proj-link').value
      });
    }
  });

  // Collect certificates
  const certificateEntries = document.querySelectorAll('.certificate-entry');
  const certificates = [];
  certificateEntries.forEach(entry => {
    const certName = entry.querySelector('.cert-name')?.value;
    if (certName) {
      certificates.push({
        name: entry.querySelector('.cert-name').value,
        organization: entry.querySelector('.cert-org').value,
        date: entry.querySelector('.cert-date').value,
        credentialId: entry.querySelector('.cert-id').value
      });
    }
  });

  // Collect languages
  const languages = document.getElementById("languages")?.value || "";

  // Collect interests/hobbies
  const interests = document.getElementById("interests")?.value || "";

  // Collect additional info
  const additionalInfo = document.getElementById("additionalInfo")?.value || "";

  // Create resume object
  const resume = {
    title: title || 'My Resume',
    template: template,
    personalInfo: personalInfo,
    photo: photo,
    objective: objective,
    experience: experience,
    education: education,
    skills: skills,
    projects: projects,
    certificates: certificates,
    languages: languages,
    interests: interests,
    additionalInfo: additionalInfo
  };

  // Show preview modal with download option
  showResumePreview(resume);
}

// Show resume preview modal
function showResumePreview(resume) {
  const template = resume.template || 'modern';
  
  // Create a modal to display the resume
  const modal = document.createElement('div');
  modal.className = 'resume-modal';
  modal.innerHTML = `
    <div class="modal-content resume-${template}">
      <span class="close-btn" onclick="this.closest('.resume-modal').remove()">&times;</span>
      <div class="resume-preview">
        ${generateResumeHTML(resume, template)}
      </div>
      <div class="button-group" style="margin-top: 1rem;">
        <button onclick="downloadResumeFromPreview('${template}')" class="save-btn">
          <i class="fas fa-download"></i> Download PDF
        </button>
        <button onclick="this.closest('.resume-modal').remove()" class="clear-btn">
          <i class="fas fa-times"></i> Close
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

// Download resume from preview
function downloadResumeFromPreview(template) {
  const resume = {
    template: template,
    personalInfo: {
      name: document.getElementById("fullName").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      address: document.getElementById("address").value,
      linkedin: document.getElementById("linkedin").value,
      website: document.getElementById("website").value
    },
    objective: document.getElementById("objective").value,
    experience: [],
    education: [],
    skills: document.getElementById("skills").value ? document.getElementById("skills").value.split(',').map(s => s.trim()).filter(s => s) : [],
    title: document.getElementById("title").value || 'My Resume'
  };

  // Collect experience
  document.querySelectorAll('.experience-entry').forEach(entry => {
    const company = entry.querySelector('.exp-company').value;
    if (company) {
      resume.experience.push({
        company: company,
        position: entry.querySelector('.exp-position').value,
        startDate: entry.querySelector('.exp-start').value,
        endDate: entry.querySelector('.exp-end').value,
        description: entry.querySelector('.exp-description').value
      });
    }
  });

  // Collect education
  document.querySelectorAll('.education-entry').forEach(entry => {
    const institution = entry.querySelector('.edu-institution').value;
    if (institution) {
      resume.education.push({
        institution: institution,
        degree: entry.querySelector('.edu-degree').value,
        field: entry.querySelector('.edu-field').value,
        graduationDate: entry.querySelector('.edu-graduation').value
      });
    }
  });

  // Generate content and download
  let content = '';
  const { personalInfo, objective, experience, education, skills } = resume;
  
  content += `${personalInfo.name}\n`;
  content += `${personalInfo.email}${personalInfo.phone ? ' | ' + personalInfo.phone : ''}\n`;
  if (personalInfo.address) content += `${personalInfo.address}\n`;
  if (personalInfo.linkedin) content += `${personalInfo.linkedin}\n`;
  if (personalInfo.website) content += `${personalInfo.website}\n`;
  content += '\n';

  if (objective) {
    content += `OBJECTIVE\n${'='.repeat(50)}\n${objective}\n\n`;
  }
  
  if (experience.length > 0) {
    content += `EXPERIENCE\n${'='.repeat(50)}\n`;
    experience.forEach(exp => {
      content += `${exp.position} at ${exp.company}\n`;
      content += `${exp.startDate} - ${exp.endDate}\n`;
      if (exp.description) content += `${exp.description}\n`;
      content += '\n';
    });
  }
  
  if (education.length > 0) {
    content += `EDUCATION\n${'='.repeat(50)}\n`;
    education.forEach(edu => {
      content += `${edu.degree} in ${edu.field}\n`;
      content += `${edu.institution}, ${edu.graduationDate}\n\n`;
    });
  }
  
  if (skills.length > 0) {
    content += `SKILLS\n${'='.repeat(50)}\n${skills.join(', ')}\n`;
  }

  // Get photo for PDF
  const photo = document.getElementById("photoData")?.value || "";

  // Download as PDF
  if (typeof window.jspdf !== 'undefined') {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Add photo if available
    if (photo) {
      try {
        doc.addImage(photo, 'JPEG', 150, 10, 30, 30);
      } catch (e) {
        console.log('Could not add image to PDF:', e);
      }
    }
    
    const lines = doc.splitTextToSize(content, 180);
    doc.text(lines, 10, 20);
    doc.save(`${resume.title}.pdf`);
  } else {
    // Fallback: download as text
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resume.title}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }
}

// Generate resume content based on template
function generateResumeContent(personalInfo, objective, experience, education, skills, template) {
  let content = '';
  
  // Header
  content += `${personalInfo.name}\n`;
  content += `${personalInfo.email}${personalInfo.phone ? ' | ' + personalInfo.phone : ''}\n`;
  if (personalInfo.address) content += `${personalInfo.address}\n`;
  if (personalInfo.linkedin) content += `${personalInfo.linkedin}\n`;
  if (personalInfo.website) content += `${personalInfo.website}\n`;
  content += '\n';

  // Objective
  if (objective) {
    content += `OBJECTIVE\n${'-'.repeat(40)}\n${objective}\n\n`;
  }

  // Experience
  if (experience.length > 0 && experience[0].company) {
    content += `EXPERIENCE\n${'-'.repeat(40)}\n`;
    experience.forEach(exp => {
      if (exp.company) {
        content += `${exp.position} at ${exp.company}\n`;
        content += `${exp.startDate} - ${exp.endDate}\n`;
        if (exp.description) content += `${exp.description}\n`;
        content += '\n';
      }
    });
  }

  // Education
  if (education.length > 0 && education[0].institution) {
    content += `EDUCATION\n${'-'.repeat(40)}\n`;
    education.forEach(edu => {
      if (edu.institution) {
        content += `${edu.degree} in ${edu.field}\n`;
        content += `${edu.institution}, ${edu.graduationDate}\n`;
        content += '\n';
      }
    });
  }

  // Skills
  if (skills.length > 0) {
    content += `SKILLS\n${'-'.repeat(40)}\n`;
    content += skills.join(', ') + '\n';
  }

  return content;
}

// Load Resumes function
async function loadResumes() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    return;
  }

  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`/api/resume?userId=${user._id}`, {
      headers: {
        "Authorization": token ? `Bearer ${token}` : ""
      }
    });

    const data = await response.json();

    if (response.ok) {
      const resumesContainer = document.getElementById("resumes");
      if (!resumesContainer) return;
      
      if (data.resumes.length === 0) {
        resumesContainer.innerHTML = '<div class="no-resumes">No resumes found. Create your first resume!</div>';
      } else {
        resumesContainer.innerHTML = data.resumes.map(resume => `
          <div class="resume-card">
            <h3>${resume.title}</h3>
            <p>${resume.content.substring(0, 100)}...</p>
            <div class="resume-actions">
              <button onclick="viewResume('${resume._id}')" class="view-btn">View</button>
              <button onclick="deleteResume('${resume._id}')" class="delete-btn">Delete</button>
            </div>
          </div>
        `).join("");
      }
    }
  } catch (err) {
    console.error("Error loading resumes:", err);
  }
}

// View Resume function
async function viewResume(id) {
  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`/api/resume/${id}`, {
      headers: {
        "Authorization": token ? `Bearer ${token}` : ""
      }
    });

    const data = await response.json();

    if (response.ok && data.resume) {
      const resume = data.resume;
      const template = resume.template || 'modern';
      
      // Create a modal to display the resume
      const modal = document.createElement('div');
      modal.className = 'resume-modal';
      modal.innerHTML = `
        <div class="modal-content resume-${template}">
          <span class="close-btn" onclick="this.closest('.resume-modal').remove()">&times;</span>
          <div class="resume-preview">
            ${generateResumeHTML(resume, template)}
          </div>
          <button onclick="downloadResumePDF('${resume._id}')" class="save-btn" style="margin-top: 1rem;">
            <i class="fas fa-download"></i> Download PDF
          </button>
        </div>
      `;
      document.body.appendChild(modal);
    } else {
      alert("Failed to load resume");
    }
  } catch (err) {
    console.error("Error loading resume:", err);
    alert("An error occurred while loading the resume");
  }
}

// Generate HTML for resume display based on template
function generateResumeHTML(resume, template) {
  const { personalInfo, photo, objective, experience, education, skills, projects, certificates, languages, interests, additionalInfo } = resume;
  
  let html = '';
  
  if (template === 'modern') {
    // Modern template - gradient header with photo beside name
    html += `
      <div class="resume-header-modern" style="display: flex; align-items: center; gap: 20px;">
        ${photo ? `<img src="${photo}" alt="Profile Photo" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover;">` : ''}
        <div>
          <h1>${personalInfo?.name || 'Your Name'}</h1>
          <div class="contact-info">
            ${personalInfo?.email ? `<span><i class="fas fa-envelope"></i> ${personalInfo.email}</span>` : ''}
            ${personalInfo?.phone ? `<span><i class="fas fa-phone"></i> ${personalInfo.phone}</span>` : ''}
            ${personalInfo?.address ? `<span><i class="fas fa-map-marker-alt"></i> ${personalInfo.address}</span>` : ''}
            ${personalInfo?.linkedin ? `<span><i class="fab fa-linkedin"></i> ${personalInfo.linkedin}</span>` : ''}
            ${personalInfo?.website ? `<span><i class="fas fa-globe"></i> ${personalInfo.website}</span>` : ''}
          </div>
        </div>
      </div>
    `;
  } else if (template === 'classic') {
    // Classic template - traditional layout with photo beside name
    html += `
      <div class="resume-header-classic" style="display: flex; align-items: center; gap: 20px;">
        ${photo ? `<img src="${photo}" alt="Profile Photo" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover;">` : ''}
        <div>
          <h1>${personalInfo?.name || 'Your Name'}</h1>
          <div class="contact-line">
            ${[personalInfo?.email, personalInfo?.phone, personalInfo?.address].filter(Boolean).join(' | ')}
          </div>
          ${personalInfo?.linkedin ? `<div class="contact-line">${personalInfo.linkedin}</div>` : ''}
          ${personalInfo?.website ? `<div class="contact-line">${personalInfo.website}</div>` : ''}
        </div>
      </div>
    `;
  } else {
    // Minimal template - simple text with photo beside name
    html += `
      <div class="resume-header-minimal" style="display: flex; align-items: center; gap: 20px;">
        ${photo ? `<img src="${photo}" alt="Profile Photo" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover;">` : ''}
        <div>
          <h1>${personalInfo?.name || 'Your Name'}</h1>
          <p>${[personalInfo?.email, personalInfo?.phone, personalInfo?.address, personalInfo?.linkedin, personalInfo?.website].filter(Boolean).join(' • ')}</p>
        </div>
      </div>
    `;
  }

  // Objective
  if (objective) {
    html += `
      <div class="resume-section">
        <h2>Objective</h2>
        <p>${objective}</p>
      </div>
    `;
  }

  // Experience
  if (experience && experience.length > 0) {
    html += `
      <div class="resume-section">
        <h2>Experience</h2>
    `;
    experience.forEach(exp => {
      if (exp.company) {
        html += `
          <div class="experience-item">
            <div class="exp-header">
              <strong>${exp.position}</strong>
              <span class="date">${exp.startDate} - ${exp.endDate}</span>
            </div>
            <div class="exp-company">${exp.company}</div>
            ${exp.description ? `<p class="exp-desc">${exp.description}</p>` : ''}
          </div>
        `;
      }
    });
    html += `</div>`;
  }

  // Education
  if (education && education.length > 0) {
    html += `
      <div class="resume-section">
        <h2>Education</h2>
    `;
    education.forEach(edu => {
      if (edu.institution) {
        html += `
          <div class="education-item">
            <div class="edu-header">
              <strong>${edu.degree} in ${edu.field}</strong>
              <span class="date">${edu.graduationDate}</span>
            </div>
            <div class="edu-institution">${edu.institution}</div>
          </div>
        `;
      }
    });
    html += `</div>`;
  }

  // Skills
  if (skills && skills.length > 0) {
    html += `
      <div class="resume-section">
        <h2>Skills</h2>
        <div class="skills-list">
          ${skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
        </div>
      </div>
    `;
  }

  // Projects
  if (projects && projects.length > 0) {
    html += `
      <div class="resume-section">
        <h2>Projects</h2>
    `;
    projects.forEach(proj => {
      if (proj.name) {
        html += `
          <div class="project-item">
            <div class="proj-header">
              <strong>${proj.name}</strong>
              ${proj.tech ? `<span class="proj-tech">${proj.tech}</span>` : ''}
            </div>
            ${proj.description ? `<p class="proj-desc">${proj.description}</p>` : ''}
            ${proj.link ? `<a href="${proj.link}" class="proj-link">${proj.link}</a>` : ''}
          </div>
        `;
      }
    });
    html += `</div>`;
  }

  // Certificates
  if (certificates && certificates.length > 0) {
    html += `
      <div class="resume-section">
        <h2>Certificates</h2>
    `;
    certificates.forEach(cert => {
      if (cert.name) {
        html += `
          <div class="certificate-item">
            <div class="cert-header">
              <strong>${cert.name}</strong>
              ${cert.date ? `<span class="date">${cert.date}</span>` : ''}
            </div>
            ${cert.organization ? `<div class="cert-org">${cert.organization}</div>` : ''}
            ${cert.credentialId ? `<div class="cert-id">Credential ID: ${cert.credentialId}</div>` : ''}
          </div>
        `;
      }
    });
    html += `</div>`;
  }

  // Languages
  if (languages) {
    html += `
      <div class="resume-section">
        <h2>Languages</h2>
        <p>${languages}</p>
      </div>
    `;
  }

  // Interests/Hobbies
  if (interests) {
    html += `
      <div class="resume-section">
        <h2>Interests & Hobbies</h2>
        <p>${interests}</p>
      </div>
    `;
  }

  // Additional Information
  if (additionalInfo) {
    html += `
      <div class="resume-section">
        <h2>Additional Information</h2>
        <p>${additionalInfo}</p>
      </div>
    `;
  }

  return html;
}

// Download resume as PDF
async function downloadResumePDF(id) {
  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`/api/resume/${id}`, {
      headers: {
        "Authorization": token ? `Bearer ${token}` : ""
      }
    });

    const data = await response.json();

    if (response.ok && data.resume) {
      const resume = data.resume;
      
      // Generate text content
      let content = '';
      const { personalInfo, objective, experience, education, skills, photo } = resume;
      
      content += `${personalInfo?.name || 'Your Name'}\n`;
      content += `${[personalInfo?.email, personalInfo?.phone, personalInfo?.address].filter(Boolean).join(' | ')}\n\n`;
      
      if (objective) {
        content += `OBJECTIVE\n${'='.repeat(50)}\n${objective}\n\n`;
      }
      
      if (experience && experience.length > 0) {
        content += `EXPERIENCE\n${'='.repeat(50)}\n`;
        experience.forEach(exp => {
          if (exp.company) {
            content += `${exp.position} at ${exp.company}\n`;
            content += `${exp.startDate} - ${exp.endDate}\n`;
            if (exp.description) content += `${exp.description}\n`;
            content += '\n';
          }
        });
      }
      
      if (education && education.length > 0) {
        content += `EDUCATION\n${'='.repeat(50)}\n`;
        education.forEach(edu => {
          if (edu.institution) {
            content += `${edu.degree} in ${edu.field}\n`;
            content += `${edu.institution}, ${edu.graduationDate}\n\n`;
          }
        });
      }
      
      if (skills && skills.length > 0) {
        content += `SKILLS\n${'='.repeat(50)}\n${skills.join(', ')}\n`;
      }

      // Use jsPDF to create PDF
      if (typeof window.jspdf !== 'undefined') {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Add photo if available
        if (photo) {
          try {
            doc.addImage(photo, 'JPEG', 150, 10, 30, 30);
          } catch (e) {
            console.log('Could not add image to PDF:', e);
          }
        }
        
        // Split content into lines that fit the page
        const lines = doc.splitTextToSize(content, 180);
        doc.text(lines, 10, 20);
        
        doc.save(`${resume.title || 'resume'}.pdf`);
      } else {
        // Fallback: download as text file
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${resume.title || 'resume'}.txt`;
        a.click();
        URL.revokeObjectURL(url);
      }
    }
  } catch (err) {
    console.error("Error downloading resume:", err);
    alert("An error occurred while downloading the resume");
  }
}

// Delete Resume function
async function deleteResume(id) {
  if (!confirm("Are you sure you want to delete this resume?")) {
    return;
  }

  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`/api/resume/${id}`, {
      method: "DELETE",
      headers: {
        "Authorization": token ? `Bearer ${token}` : ""
      }
    });

    if (response.ok) {
      alert("Resume deleted successfully!");
      loadResumes();
    } else {
      alert("Failed to delete resume");
    }
  } catch (err) {
    console.error("Error deleting resume:", err);
    alert("An error occurred while deleting the resume");
  }
}
