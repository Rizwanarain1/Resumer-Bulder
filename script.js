// ========================
// 🌐 Live Preview Inputs
// ========================
const nameInput = document.getElementById("name");
const titleInput = document.getElementById("title");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const locationInput = document.getElementById("location");
const linksInput = document.getElementById("links");
const summaryInput = document.getElementById("summary");
const photoInput = document.getElementById("photo");

nameInput.addEventListener("input", () => document.getElementById("preview-name").textContent = nameInput.value);
titleInput.addEventListener("input", () => document.getElementById("preview-title").textContent = titleInput.value);
emailInput.addEventListener("input", updateContact);
phoneInput.addEventListener("input", updateContact);
locationInput.addEventListener("input", updateContact);
linksInput.addEventListener("input", () => document.getElementById("preview-links").textContent = linksInput.value);
summaryInput.addEventListener("input", () => document.getElementById("preview-summary").textContent = summaryInput.value);

photoInput.addEventListener("change", e => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(event) {
      document.getElementById("preview-photo").src = event.target.result;
    };
    reader.readAsDataURL(file);
  }
});

function updateContact() {
  document.getElementById("preview-contact").textContent = 
    `${emailInput.value || "Email"} · ${phoneInput.value || "Phone"} · ${locationInput.value || "Location"}`;
}


// Toggle Menu
document.getElementById("menu-toggle").addEventListener("click", function () {
  document.getElementById("nav-links").classList.toggle("active");
});

// ========================
// 🌐 Skills Handling
// ========================
const skillCheckboxes = document.querySelectorAll(".skills-options input");
const customSkillInput = document.getElementById("custom-skill");
const previewSkills = document.getElementById("preview-skills");

function updateSkills() {
  previewSkills.innerHTML = "";
  skillCheckboxes.forEach(cb => {
    if (cb.checked) {
      const li = document.createElement("li");
      li.textContent = cb.value;
      previewSkills.appendChild(li);
    }
  });
}

skillCheckboxes.forEach(cb => cb.addEventListener("change", updateSkills));

customSkillInput.addEventListener("keypress", e => {
  if (e.key === "Enter" && customSkillInput.value.trim() !== "") {
    e.preventDefault();
    const value = customSkillInput.value.trim();
    const li = document.createElement("li");
    li.textContent = value;
    previewSkills.appendChild(li);
    customSkillInput.value = "";
  }
});

// ========================
// 🌐 Experience Handling
// ========================
const expContainer = document.getElementById("experience-container");
const previewExp = document.getElementById("preview-experience");
document.getElementById("add-experience").addEventListener("click", addExperience);

function addExperience() {
  const wrapper = document.createElement("div");
  wrapper.className = "exp-block";
  wrapper.innerHTML = `
    <input type="text" placeholder="Company" class="exp-company">
    <input type="text" placeholder="Role" class="exp-role">
    <input type="text" placeholder="Years" class="exp-years">
    <div class="bullets"></div>
    <input type="text" placeholder="Add bullet & press Enter" class="exp-bullet-input">
  `;
  expContainer.appendChild(wrapper);

  const bulletInput = wrapper.querySelector(".exp-bullet-input");
  bulletInput.addEventListener("keypress", e => {
    if (e.key === "Enter" && bulletInput.value.trim() !== "") {
      e.preventDefault();
      const bulletText = bulletInput.value.trim();
      const bulletDiv = document.createElement("div");
      bulletDiv.textContent = "• " + bulletText;
      wrapper.querySelector(".bullets").appendChild(bulletDiv);
      bulletInput.value = "";
      renderExperience();
    }
  });

  wrapper.querySelectorAll("input").forEach(inp => {
    inp.addEventListener("input", renderExperience);
  });
}

function renderExperience() {
  previewExp.innerHTML = "";
  expContainer.querySelectorAll(".exp-block").forEach(block => {
    const company = block.querySelector(".exp-company").value;
    const role = block.querySelector(".exp-role").value;
    const years = block.querySelector(".exp-years").value;
    const bullets = block.querySelector(".bullets").innerHTML;

    if (company || role || years || bullets) {
      const div = document.createElement("div");
      div.innerHTML = `<strong>${company}</strong> — ${role} (${years})<div>${bullets}</div>`;
      previewExp.appendChild(div);
    }
  });
}

// ========================
// 🌐 Education Handling
// ========================
const eduContainer = document.getElementById("education-container");
const previewEdu = document.getElementById("preview-education");
document.getElementById("add-education").addEventListener("click", addEducation);

function addEducation() {
  const wrapper = document.createElement("div");
  wrapper.className = "edu-block";
  wrapper.innerHTML = `
    <input type="text" placeholder="Degree" class="edu-degree">
    <input type="text" placeholder="Institute" class="edu-institute">
    <input type="text" placeholder="Years" class="edu-years">
  `;
  eduContainer.appendChild(wrapper);

  wrapper.querySelectorAll("input").forEach(inp => {
    inp.addEventListener("input", renderEducation);
  });
}

function renderEducation() {
  previewEdu.innerHTML = "";
  eduContainer.querySelectorAll(".edu-block").forEach(block => {
    const degree = block.querySelector(".edu-degree").value;
    const inst = block.querySelector(".edu-institute").value;
    const years = block.querySelector(".edu-years").value;

    if (degree || inst || years) {
      const div = document.createElement("div");
      div.textContent = `${degree} | ${inst} | ${years}`;
      previewEdu.appendChild(div);
    }
  });
}

// ========================
// 🌐 Reset & PDF Download
// ========================
document.getElementById("reset-btn").addEventListener("click", () => {
  document.getElementById("resume-form").reset();
  expContainer.innerHTML = "";
  eduContainer.innerHTML = "";
  previewSkills.innerHTML = "";
  previewExp.innerHTML = "";
  previewEdu.innerHTML = "";
  document.getElementById("preview-photo").src = "";
  updatePreview();
});

document.getElementById("download-btn").addEventListener("click", () => {
  const element = document.getElementById("resume-preview");
  html2pdf().from(element).save("resume.pdf");
});

// ========================
// 🌐 Template Selector
// ========================
const templateSelect = document.getElementById("template-select");
templateSelect.addEventListener("change", changeTemplate);

function changeTemplate() {
  const resumePreview = document.getElementById("resume-preview");
  resumePreview.className = "resume-card"; // reset
  resumePreview.classList.add(templateSelect.value);
}

// ========================
// 🌐 Default Preview Text
// ========================
function updatePreview() {
  document.getElementById("preview-name").textContent = nameInput.value || "Your Name";
  document.getElementById("preview-title").textContent = titleInput.value || "Job Title";
  updateContact();
  document.getElementById("preview-links").textContent = linksInput.value || "";
  document.getElementById("preview-summary").textContent = summaryInput.value || "Short summary displays here.";
}
updatePreview();
