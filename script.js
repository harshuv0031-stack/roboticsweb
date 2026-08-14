const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuBtn.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});

/* ==========================================
   WHATSAPP NUMBER
   Change only this number.
   Country code + number, without + or spaces.
   Example: 919876543210
========================================== */
const yourWhatsAppNumber = "919411936503";

/* ==========================================
   QUICK ENQUIRY POPUP
   Buttons:
   - Request a Demo
   - Setup a School Lab
   - Discuss College Setup
   - Get a Free Consultation
========================================== */
const quickModal = document.getElementById("quickModal");
const quickModalClose = document.getElementById("quickModalClose");
const quickModalOverlay = document.getElementById("quickModalOverlay");
const quickForm = document.getElementById("quickForm");
const quickFormMessage = document.getElementById("quickFormMessage");

function openQuickModal() {
  quickModal.classList.add("show");
  quickModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  setTimeout(() => {
    document.getElementById("quickName").focus();
  }, 150);
}

function closeQuickModal() {
  quickModal.classList.remove("show");
  quickModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  quickForm.reset();
  quickFormMessage.textContent = "";
}

document.querySelectorAll(".popup-trigger").forEach(button => {
  button.addEventListener("click", function(e) {
    e.preventDefault();
    openQuickModal();
  });
});

quickModalClose.addEventListener("click", closeQuickModal);
quickModalOverlay.addEventListener("click", closeQuickModal);

document.addEventListener("keydown", function(e) {
  if (e.key === "Escape" && quickModal.classList.contains("show")) {
    closeQuickModal();
  }
});

quickForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("quickName").value.trim();
  const phone = document.getElementById("quickPhone").value.trim();

  if (!name || !phone) {
    quickFormMessage.textContent = "Please enter your name and mobile number.";
    return;
  }

  if (yourWhatsAppNumber === "91XXXXXXXXXX") {
    quickFormMessage.textContent = "Please add your WhatsApp number in script.js first.";
    return;
  }

  const whatsappText =
`🤖 *New Robotics Website Enquiry*

👤 *Name:* ${name}
📱 *Mobile:* ${phone}

Hello, I am interested in your robotics services. Please contact me.`;

  const whatsappURL = `https://wa.me/${yourWhatsAppNumber}?text=${encodeURIComponent(whatsappText)}`;

  quickFormMessage.textContent = "Opening WhatsApp...";
  window.open(whatsappURL, "_blank");

  setTimeout(() => {
    closeQuickModal();
  }, 500);
});



/* ==========================================
   STUDENT PROJECT DETAILS POPUP
========================================== */
const projectData = {
  obstacle: {
    icon: "🚗",
    title: "Obstacle Avoiding Robot",
    intro: "An autonomous robot that detects obstacles in its path and automatically changes direction to avoid collisions.",
    tech: "Arduino + Ultrasonic Sensor",
    level: "Beginner / Intermediate",
    components: "Arduino, HC-SR04, Motors, Motor Driver",
    purpose: "Autonomous navigation and sensor-based decision making",
    how: "The ultrasonic sensor continuously measures the distance in front of the robot. When an obstacle is detected within a set range, the Arduino processes the reading and controls the motors to turn the robot toward a clear path.",
    learn: "Students learn sensors, motor control, Arduino programming, conditional logic, circuit wiring and basic autonomous robotics."
  },
  line: {
    icon: "⬛",
    title: "Line Follower Robot",
    intro: "A smart mobile robot that follows a marked path automatically using infrared sensors and programmed motor control.",
    tech: "Arduino + IR Sensors",
    level: "Beginner / Intermediate",
    components: "Arduino, IR Sensor Array, Motors, Motor Driver",
    purpose: "Line detection, navigation and real-time control",
    how: "IR sensors detect the difference between the track and its surrounding surface. The controller compares sensor readings and adjusts the left and right motors so the robot stays on the line.",
    learn: "Students understand sensor calibration, robotics algorithms, PWM motor control, troubleshooting and real-time decision making."
  },
  arm: {
    icon: "🦾",
    title: "Robotic Arm",
    intro: "A programmable robotic arm designed to demonstrate movement, positioning and pick-and-place automation.",
    tech: "Arduino + Servo Motors",
    level: "Intermediate / Advanced",
    components: "Arduino, Servo Motors, Arm Mechanism, Joystick",
    purpose: "Motion control, automation and robotic mechanisms",
    how: "Servo motors control individual joints of the arm. Inputs from a joystick or programmed commands are converted into servo angles, allowing the arm to move and perform controlled pick-and-place actions.",
    learn: "Students learn servo programming, mechanical design, coordinate movement, electronics, automation concepts and practical robotics control."
  },
  agriculture: {
    icon: "🌱",
    title: "Smart Agriculture",
    intro: "An IoT-based agriculture project that monitors environmental conditions and can automate irrigation according to sensor readings.",
    tech: "ESP32 + IoT Sensors",
    level: "Intermediate / Advanced",
    components: "ESP32, Soil Moisture Sensor, Relay, Pump, IoT Platform",
    purpose: "Smart monitoring, automation and resource management",
    how: "The soil moisture sensor measures the condition of the soil and sends readings to the controller. Based on the programmed threshold, the system can switch a water pump on or off and can also send data to an online dashboard.",
    learn: "Students learn IoT communication, sensor data, automation, ESP32 programming, dashboards and real-world problem solving."
  }
};

const projectModal = document.getElementById("projectModal");
const projectModalOverlay = document.getElementById("projectModalOverlay");
const projectModalClose = document.getElementById("projectModalClose");

function openProjectModal(key) {
  const data = projectData[key];
  if (!data) return;

  document.getElementById("projectModalIcon").textContent = data.icon;
  document.getElementById("projectModalTitle").textContent = data.title;
  document.getElementById("projectModalIntro").textContent = data.intro;
  document.getElementById("projectModalTech").textContent = data.tech;
  document.getElementById("projectModalLevel").textContent = data.level;
  document.getElementById("projectModalComponents").textContent = data.components;
  document.getElementById("projectModalPurpose").textContent = data.purpose;
  document.getElementById("projectModalHow").textContent = data.how;
  document.getElementById("projectModalLearn").textContent = data.learn;

  projectModal.classList.add("show");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProjectModal() {
  projectModal.classList.remove("show");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".project-detail-trigger").forEach(card => {
  card.addEventListener("click", () => openProjectModal(card.dataset.project));

  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectModal(card.dataset.project);
    }
  });
});

projectModalClose.addEventListener("click", closeProjectModal);
projectModalOverlay.addEventListener("click", closeProjectModal);

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && projectModal.classList.contains("show")) {
    closeProjectModal();
  }
});

/* =========================================
   DARK / LIGHT MODE
========================================= */

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

    // Saved theme check
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        themeToggle.textContent = "🌙";
    } else {
        themeToggle.textContent = "☀️";
    }

    // Toggle theme
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {

            themeToggle.textContent = "🌙";

            localStorage.setItem("theme", "light");

        } else {

            themeToggle.textContent = "☀️";

            localStorage.setItem("theme", "dark");
        }

    });
}
