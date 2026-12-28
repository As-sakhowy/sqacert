
/* =========================================
   1. LEARNING RECORDS
========================================= */

const certifications = [
  {
    id: 1,
    name: "freeCodeCamp Quality Assurance",
    category: "Software Quality Assurance",
    provider: "freeCodeCamp",
    type: "Project-based learning",
    url: "https://www.freecodecamp.org/learn/quality-assurance/",
    status: "Not Started"
  },

  {
    id: 2,
    name: "freeCodeCamp Relational Database",
    category: "Database Testing",
    provider: "freeCodeCamp",
    type: "Course / Learning Path",
    url: "https://www.freecodecamp.org/learn/relational-database/",
    status: "Not Started"
  },

  {
    id: 3,
    name: "Grafana k6 Learning",
    category: "Performance Testing",
    provider: "Grafana",
    type: "Practical Learning Resource",
    url: "https://grafana.com/docs/k6/latest/",
    status: "Not Started"
  },

  {
    id: 4,
    name: "PortSwigger Web Security Academy",
    category: "Security Testing",
    provider: "PortSwigger",
    type: "Practical Security Labs",
    url: "https://portswigger.net/web-security",
    status: "Not Started"
  },

  {
    id: 5,
    name: "OpenSSF Developing Secure Software",
    category: "Security Testing",
    provider: "OpenSSF",
    type: "Course / Learning Resource",
    url: "https://openssf.org/training/",
    status: "Not Started"
  },

  {
    id: 6,
    name: "AI Testing and Test Engineering",
    category: "AI Test Engineering",
    provider: "To be selected",
    type: "Learning Resource",
    url: "https://www.pcloudy.com/",
    status: "Not Started"
  }
];


/* =========================================
   2. LOAD SAVED PROGRESS
========================================= */

function loadProgress() {
  try {
    const savedProgress = JSON.parse(
      localStorage.getItem("sqacert-progress")
    );

    if (!Array.isArray(savedProgress)) {
      return;
    }

    certifications.forEach(certification => {

      const saved = savedProgress.find(
        item => item.id === certification.id
      );

      if (
        saved &&
        ["Not Started", "In Progress", "Completed"].includes(
          saved.status
        )
      ) {
        certification.status = saved.status;
      }

    });

  } catch (error) {
    console.error("Unable to load saved progress:", error);
  }
}


/* =========================================
   3. SELECT HTML ELEMENTS
========================================= */

const certificationList = document.getElementById(
  "certification-list"
);

const totalCount = document.getElementById("total-count");

const completedCount = document.getElementById(
  "completed-count"
);

const progressCount = document.getElementById(
  "progress-count"
);

const remainingCount = document.getElementById(
  "remaining-count"
);

const progressPercentage = document.getElementById(
  "progress-percentage"
);

const progressBar = document.getElementById(
  "progress-bar"
);


/* =========================================
   4. DISPLAY LEARNING RECORDS
========================================= */

function displayCertifications() {

  certificationList.innerHTML = "";

  certifications.forEach(certification => {

    const card = document.createElement("article");

    card.className = "certification-card";

    card.innerHTML = `
      <div class="certification-info">

        <h3>${certification.name}</h3>

        <p>${certification.category}</p>

        <small>
          Provider: ${certification.provider}
        </small>

        <small class="record-type">
          Type: ${certification.type}
        </small>

        <a
          href="${certification.url}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit learning resource
        </a>

      </div>

      <div class="certification-status">

        <label for="status-${certification.id}">
          Learning status
        </label>

        <select id="status-${certification.id}">

          <option value="Not Started">
            Not Started
          </option>

          <option value="In Progress">
            In Progress
          </option>

          <option value="Completed">
            Completed
          </option>

        </select>

      </div>
    `;

    certificationList.appendChild(card);

    const statusSelect = card.querySelector("select");

    statusSelect.value = certification.status;

    statusSelect.addEventListener("change", event => {

      certification.status = event.target.value;

      saveProgress();

      updateDashboard();

    });

  });

}


/* =========================================
   5. UPDATE DASHBOARD
========================================= */

function updateDashboard() {

  const total = certifications.length;

  const completed = certifications.filter(
    certification =>
      certification.status === "Completed"
  ).length;

  const inProgress = certifications.filter(
    certification =>
      certification.status === "In Progress"
  ).length;

  const remaining = total - completed;

  const percentage = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  totalCount.textContent = total;

  completedCount.textContent = completed;

  progressCount.textContent = inProgress;

  remainingCount.textContent = remaining;

  progressPercentage.textContent = `${percentage}%`;

  progressBar.style.width = `${percentage}%`;

}


/* =========================================
   6. SAVE PROGRESS
========================================= */

function saveProgress() {

  try {

    localStorage.setItem(
      "sqacert-progress",
      JSON.stringify(certifications)
    );

  } catch (error) {

    console.error("Unable to save progress:", error);

  }

}


/* =========================================
   7. START APPLICATION
========================================= */

loadProgress();

displayCertifications();

updateDashboard();
