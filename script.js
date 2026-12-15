(() => {
  const I18N = {
    en: {
      "nav.projects": "Projects",
      "nav.stack": "Stack",
      "nav.background": "Education",
      "nav.contact": "Contact",
      "nav.menu": "Menu",

      "hero.eyebrow": "ROBOTICS & EMBEDDED SYSTEMS ENGINEERING · ROS 2 · C++ · LINUX · RTOS · OT/IIOT",
      "hero.title": "I build systems that perceive, decide, and act.",
      "hero.summary": "Final-year Electronics, Robotics &amp; Mechatronics Engineering student at the University of Málaga. Focused on designing, integrating, and deploying real-world <strong>robotics software (ROS 2 / C++)</strong>, <strong>embedded systems (ESP32 / FreeRTOS / Linux)</strong>, and <strong>applied perception &amp; AI</strong> from first principles. Open to <strong>Junior Robotics / Embedded Systems Engineer</strong> roles and engineering internships.",
      "cta.email": "Email me",
      "cta.copy": "Copy email",
      "cta.cv": "Download CV (PDF)",

      "strip.degree.label": "Degree",
      "strip.degree.value": "B.Sc. Robotics & Mechatronics",
      "strip.degree.sub": "University of Málaga (2023–2027)",
      "strip.focus.label": "Focus",
      "strip.focus.value": "Robotics, Embedded & Control",
      "strip.focus.sub": "ROS 2 · C++ · Linux · RTOS · OT",
      "strip.tfg.label": "Current thesis",
      "strip.tfg.value": "Contextual Navigation (MAPIR)",
      "strip.tfg.sub": "Sancho Robot · Nav2 · BT.CPP · AI",
      "strip.lang.label": "Languages",
      "strip.lang.value": "Spanish · English C1",

      "sec1.eyebrow": "01 / FEATURED PROJECTS",
      "sec1.title": "Robotics, embedded systems, and control",
      "sec1.lead": "ROS 2 navigation architectures, 3D perception with micro-ROS, C++ safety supervision, and deterministic microcontroller PID control.",

      "tfg.kicker": "BACHELOR'S THESIS (TFG) · MAPIR LAB (UMA) · 2026–2027",
      "tfg.title": "Bachelor's Thesis — Contextual Robot Navigation with Behavior Trees & AI",
      "tfg.desc": "Contextual navigation architecture developed on the real Sancho mobile robot at the MAPIR research group (UMA), combining classical ROS 2 Jazzy planning with semantic perception and AI for real-world environments.",
      "tfg.status": "In progress",
      "tfg.c1.t": "Real Sancho Platform (MAPIR)",
      "tfg.c1.d": "Development and integration on the real <strong>Sancho</strong> mobile robot at the <strong>MAPIR lab (UMA)</strong>, validated in simulation using <code>Gazebo Harmonic</code>.",
      "tfg.c2.t": "Planning & Behavior Trees",
      "tfg.c2.d": "Deterministic task orchestration and fault recovery integrating <code>ROS 2 Jazzy</code>, <code>Nav2</code>, <code>BehaviorTree.CPP v4</code>, and live inspection in <code>Groot2</code>.",
      "tfg.c3.t": "Semantic Perception & AI",
      "tfg.c3.d": "Integration of computer vision models (<code>YOLO</code> and <code>LVLMs</code>) inside deterministic behavior trees for robust decision-making in real environments.",

      "p2.kicker": "3D PERCEPTION · MICRO-ROS · ESP32 · 2026",
      "p2.title": "Low-Cost 3D LiDAR Scanner with micro-ROS",
      "p2.desc": "Low-cost 3D spatial scanner built from a VL53L0X infrared Time-of-Flight sensor mounted on a dual-servo Pan & Tilt mechanism driven by an ESP32, integrated wirelessly with ROS 2 Jazzy on Linux (Ubuntu 24.04) and RViz2.",
      "p2.c1.t": "Pan & Tilt scanning",
      "p2.c1.d": "<code>VL53L0X</code> Time-of-Flight sensor actuated by two <code>SG90</code> servos on a battery-powered ESP32 sweeping azimuth and elevation.",
      "p2.c2.t": "micro-ROS over UDP",
      "p2.c2.d": "Wireless streaming of angular telemetry and range measurements via micro-ROS over UDP into ROS 2 Jazzy on Linux (Ubuntu 24.04).",
      "p2.c3.t": "PointCloud2 cloud",
      "p2.c3.d": "Python ROS 2 node projecting spherical readings into <code>PointCloud2</code> in <code>RViz2</code>, including reflectance analysis on matte black surfaces.",

      "p3.kicker": "ROBOTICS · ROS 2 JAZZY · C++ · 2026",
      "p3.title": "Haptic Safety Supervisor — TurtleBot3",
      "p3.desc": "C++ supervisor safety node in ROS 2 monitoring a TurtleBot3 teleoperated via a physical PS4 controller in Gazebo, stopping the robot before collision and sending USB haptic feedback.",
      "p3.c1.t": "LiDAR front-cone filtering",
      "p3.c1.d": "Subscribes to <code>/scan</code> (<code>LaserScan</code>, <code>SensorDataQoS</code>), isolating the <code>±15°</code> frontal cone with <code>NaN/Inf</code> validation against false triggers.",
      "p3.c2.t": "Autonomous /cmd_vel override",
      "p3.c2.d": "Intercepts teleoperation (<code>/mando_vel</code> → <code>/cmd_vel</code>) for autonomous emergency braking paired with a scan-timeout watchdog.",
      "p3.c3.t": "PS4 haptic hysteresis",
      "p3.c3.d": "Hysteresis state machine (<code>0.55 m / 0.60 m</code>) governing USB PS4 Force Feedback rumble without saturating the bus.",

      "p4.kicker": "MOBILE ROBOTICS · ESP32 · FREERTOS · MICRO-ROS · UMA",
      "p4.title": "Autonomous Differential Mobile Robot — ESP32, FreeRTOS & micro-ROS",
      "p4.desc": "Modular differential-drive mobile robot architecture on ESP32 with FreeRTOS, Wi-Fi UDP micro-ROS telemetry/commands, and autonomous navigation in ROS 2 Jazzy. Tasks T1–T8 validated on test bench and simulation (final chassis integration pending).",
      "p4.status": "In progress",
      "p4.c1.t": "100 Hz PID & FreeRTOS",
      "p4.c1.d": "Dual discrete C++ PID loops on ESP32 (<code>Core 1</code>, <code>vTaskDelayUntil</code>, 4× Hall encoders 900 CPR, filtered derivative + anti-windup) validated against MATLAB/Simulink.",
      "p4.c2.t": "micro-ROS, OTA & Safety",
      "p4.c2.d": "Wi-Fi UDP telemetry (<code>/robot/pose</code>, <code>/robot/vel_*</code>, <code>/robot/sonares</code>), safe-stop <code>ArduinoOTA</code>, non-blocking 3-sonar layer (<code>Core 0</code>) with hysteresis, and 500 ms <code>/cmd_vel</code> watchdog.",
      "p4.c3.t": "Navigation & Web Station",
      "p4.c3.d": "Odometry + <em>Follow the Carrot</em> in ESP32 &amp; ROS 2 Python (7,500+ C++ ASan/UBSan assertions) and an offline tablet web panel (HTTP/SSE: joystick, <em>Teach &amp; Repeat</em>, waypoints, 2D map).",
      "p4.t3": "PID Control",

      "sec2.eyebrow": "02 / OTHER PROJECTS",
      "sec2.title": "Industrial automation, hardware, and engineering tooling",

      "g1.kicker": "OT/IIOT AUTOMATION · SCADA · UMA",
      "g1.title": "Industrial SCADA System (Continuous Distillation Plant)",
      "g1.desc": "OT/IIoT architecture connecting a <strong>Beckhoff TwinCAT 3</strong> controller to an <strong>Ignition Perspective</strong> SCADA interface over industrial <code>OPC UA</code> for process variable monitoring, alarm handling, and plant control.",

      "g2.kicker": "INDUSTRIAL ROBOTICS · UMA",
      "g2.title": "Industrial Palletizing — ABB RobotStudio",
      "g2.desc": "Modular <code>RAPID</code> programming on an <code>ABB IRB 1090</code> with parametric <code>robtarget</code> generation (<code>OrientZYX</code>, <code>RelTool</code>), FlexPendant input, and station logic to build or disassemble levels.",

      "g3.title": "Custom SMD PCB Design & Manufacturing — KiCad",
      "g3.desc": "End-to-end custom PCB designed from scratch in KiCad and fabricated at JLCPCB: full workflow from schematic capture and compact SMD layout (1206 LEDs, KMR2 switch, CR2032 holder) to custom silkscreen and Gerber output.",

      "g4.kicker": "CONTEXT ENGINEERING · OPEN SOURCE",
      "g4.title": "Study Skills — AI Study & Co-Coding Workflows",
      "g4.desc": "Open-source suite of <strong>7 skills</strong> in <code>SKILL.md</code>: adaptive exam planning (<code>study-plan</code> with a low-token Python scanner), closed-loop active study, and anti-\"vibe coding\" guardrails (<code>TODO(human)</code> blocks and <code>git diff</code> audits).",

      "sec3.eyebrow": "03 / TECHNICAL STACK",
      "sec3.title": "Tools and technologies",
      "st.c1": "Robotics & perception",
      "st.c2": "Languages & embedded systems",
      "st.c3": "Industrial automation & OT/IIoT",

      "sec4.eyebrow": "04 / EDUCATION & CERTIFICATIONS",
      "sec4.title": "Academic foundation and credentials",
      "edu.dates": "2023 – 2027 · MÁLAGA, SPAIN",
      "edu.degree": "B.Sc. in Electronics, Robotics & Mechatronics Engineering (GIERM)",
      "edu.note": "Final-year student at the School of Industrial Engineering. Focused on robotics engineering, C++/Linux/RTOS embedded systems, applied perception, and industrial automation.",
      "lang.es.l": "Spanish",
      "lang.es.v": "Native",
      "lang.en.l": "English",
      "cert.view": "Verify ↗",

      "ft.eyebrow": "CONTACT",
      "ft.title": "Open to engineering opportunities.",
      "ft.text": "Looking for Junior Robotics / Embedded Systems Engineer roles or engineering internships. If you work in robotics, embedded systems, or industrial automation, reach out by email or LinkedIn.",
      "ft.top": "Back to top ↑"
    }
  };

  const ES_TEXT = {};
  const ES_HTML = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    ES_TEXT[el.dataset.i18n] = el.textContent;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    ES_HTML[el.dataset.i18nHtml] = el.innerHTML;
  });

  let currentLang = "es";

  const langButtons = document.querySelectorAll(".lang-btn");
  function setLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = lang === "en" && I18N.en[key] ? I18N.en[key] : ES_TEXT[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      el.innerHTML = lang === "en" && I18N.en[key] ? I18N.en[key] : ES_HTML[key];
    });

    const cvHref = lang === "en"
      ? "assets/cv/JoseMariaLopez_CV_EN.pdf"
      : "assets/cv/JoseMariaLopez_CV_ES.pdf";
    document.querySelectorAll(".cv-download-link").forEach((link) => {
      link.setAttribute("href", cvHref);
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });

  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      btn.textContent = currentLang === "en" ? "Copied" : "Copiado";
      setTimeout(() => {
        btn.textContent = currentLang === "en" ? I18N.en["cta.copy"] : ES_TEXT["cta.copy"];
      }, 1800);
    });
  });

  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const navLinks = document.querySelectorAll(".nav-links .nav-link");
  const sectionToNav = {
    projects: "#projects",
    "other-projects": "#projects",
    stack: "#stack",
    background: "#background"
  };
  const sections = Object.keys(sectionToNav)
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetHref = sectionToNav[entry.target.id];
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === targetHref);
            });
          }
        });
      },
      { rootMargin: "-30% 0px -58% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
