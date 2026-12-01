
/* =========================================
   1. SUBJECT TAB FUNCTIONALITY
========================================= */

// Get all subject tab buttons
const tabButtons = document.querySelectorAll(".tab-button");

// Get subject information elements
const subjectContent = document.getElementById("subjectContent");
const subjectIcon = document.getElementById("subjectIcon");
const subjectTitle = document.getElementById("subjectTitle");
const subjectLevel = document.getElementById("subjectLevel");
const subjectDescription = document.getElementById("subjectDescription");
const subjectTopics = document.getElementById("subjectTopics");


// Subject information database
const subjects = {

    mathematics: {
        icon: "📐",
        title: "Mathematics",
        level: "CORE SUBJECT",
        description:
            "Develop strong mathematical skills through problem-solving, calculations, algebra and geometry.",
        topics: [
            "Algebra and equations",
            "Geometry and trigonometry",
            "Statistics and probability",
            "Calculations and problem-solving"
        ]
    },

    english: {
        icon: "📖",
        title: "English Language",
        level: "LANGUAGE STUDIES",
        description:
            "Improve your communication skills, grammar, vocabulary, reading comprehension and writing abilities.",
        topics: [
            "Grammar and sentence construction",
            "Comprehension and summary",
            "Essay and letter writing",
            "Oral English and vocabulary"
        ]
    },

    physics: {
        icon: "⚛️",
        title: "Physics",
        level: "SCIENCE SUBJECT",
        description:
            "Understand the principles of physical science through practical examples and scientific problem-solving.",
        topics: [
            "Mechanics and motion",
            "Electricity and magnetism",
            "Waves and optics",
            "Energy and thermodynamics"
        ]
    },

    chemistry: {
        icon: "🧪",
        title: "Chemistry",
        level: "SCIENCE SUBJECT",
        description:
            "Explore chemical reactions, matter, elements and the scientific principles behind everyday materials.",
        topics: [
            "Atomic structure",
            "Chemical bonding",
            "Acids, bases and salts",
            "Organic and inorganic chemistry"
        ]
    },

    computer: {
        icon: "💻",
        title: "Computer Science",
        level: "TECHNOLOGY SUBJECT",
        description:
            "Build essential computer knowledge, programming skills and an understanding of modern technology.",
        topics: [
            "Computer fundamentals",
            "Introduction to programming",
            "Web development basics",
            "Data and information systems"
        ]
    }

};


// Function to display selected subject
function displaySubject(subjectName) {

    const subject = subjects[subjectName];

    if (!subject) return;

    subjectIcon.textContent = subject.icon;
    subjectTitle.textContent = subject.title;
    subjectLevel.textContent = subject.level;
    subjectDescription.textContent = subject.description;

    // Remove previous topics
    subjectTopics.innerHTML = "";

    // Display new topics
    subject.topics.forEach(function (topic) {

        const listItem = document.createElement("li");

        listItem.textContent = topic;

        subjectTopics.appendChild(listItem);

    });

    // Update selected tab
    tabButtons.forEach(function (button) {

        const isActive = button.dataset.subject === subjectName;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-selected", isActive);

        button.tabIndex = isActive ? 0 : -1;

    });

    // Update accessibility information
    const selectedTab = document.querySelector(
        `[data-subject="${subjectName}"]`
    );

    subjectContent.setAttribute(
        "aria-labelledby",
        selectedTab.id
    );

}


// Add click event to every subject button
tabButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedSubject = this.dataset.subject;

        displaySubject(selectedSubject);

    });

});


// Support keyboard navigation between tabs
tabButtons.forEach(function (button, index) {

    button.addEventListener("keydown", function (event) {

        let nextIndex = index;

        if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % tabButtons.length;
        }

        else if (event.key === "ArrowLeft") {
            nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
        }

        else if (event.key === "Home") {
            nextIndex = 0;
        }

        else if (event.key === "End") {
            nextIndex = tabButtons.length - 1;
        }

        else {
            return;
        }

        event.preventDefault();

        tabButtons[nextIndex].focus();

        displaySubject(tabButtons[nextIndex].dataset.subject);

    });

});


// Set Mathematics as the initial subject
displaySubject("mathematics");



/* =========================================
   2. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu when a navigation link is clicked
document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});



/* =========================================
   3. REGISTRATION FORM
========================================= */

const registrationForm = document.getElementById("registrationForm");

const formMessage = document.getElementById("formMessage");

registrationForm.addEventListener("submit", function (event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Collect student information
    const fullName = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const studentLevel = document.getElementById("studentLevel").value;

    const subjectChoice = document.getElementById("subjectChoice").value;


    // Check that all required fields are completed
    if (!fullName || !email || !phone || !studentLevel || !subjectChoice) {

        formMessage.textContent = "Please complete all required fields.";

        formMessage.className = "form-message error";

        return;

    }


    // Validate phone number
    const phonePattern = /^[+0-9\s()-]{7,20}$/;

    if (!phonePattern.test(phone)) {

        formMessage.textContent = "Please enter a valid phone number.";

        formMessage.className = "form-message error";

        return;

    }


    // Display successful registration message
    formMessage.textContent =
        "Thank you, " + fullName +
        "! Your registration details have been received in this demo.";

    formMessage.className = "form-message success";


    // Clear form after successful submission
    registrationForm.reset();

});



/* =========================================
   4. AUTOMATIC COPYRIGHT YEAR
========================================= */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();
