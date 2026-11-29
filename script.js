(() => {
  const I18N = {
    en: {
      "nav.projects": "Projects",
      "nav.background": "Education",
      "nav.stack": "Stack",
      "nav.contact": "Contact",
      "hero.eyebrow": "ROBOTICS & MECHATRONICS ENGINEERING · ROS 2 · COMPUTER VISION · EMBEDDED · AI",
      "hero.title": "At the intersection of robotics and artificial intelligence.",
      "hero.summary": "I'm <strong>José María López Sánchez</strong>, a 4th-year Electronics, Robotics &amp; Mechatronics Engineering student at the University of Málaga. My goal is to research and build at the <strong>intersection of robotics and artificial intelligence</strong>, combining ROS 2, computer vision, embedded systems, and AI agents. Driven by a <em>learning by doing</em> mindset, I'm especially interested in <strong>process control</strong> and automating any task that can be automated.",
      "cta.email": "Email me",
      "cta.copy": "Copy email",
      "strip.degree.label": "Degree",
      "strip.degree.value": "B.Sc. Robotics & Mechatronics",
      "strip.degree.sub": "University of Málaga (2023–2027)",
      "strip.focus.label": "Goal",
      "strip.focus.value": "Robotics × AI",
      "strip.focus.sub": "ROS 2 · Vision · Agents · Control",
      "strip.tfg.label": "Current thesis",
      "strip.tfg.value": "Mobile Robotics & AI",
      "strip.tfg.sub": "Computer Vision · In progress",
      "strip.lang.label": "Languages",
      "strip.lang.value": "Spanish · English C1",
      "sec1.eyebrow": "01 / PROJECTS",
      "sec1.title": "Robotics, embedded systems, and applied AI",
      "sec1.lead": "Current bachelor's thesis, core builds in ROS 2 and AI agents, plus earlier electronics and control work.",
      "tfg.kicker": "BACHELOR'S THESIS (TFG) · UNIVERSITY OF MÁLAGA · 2026–2027",
      "tfg.title": "Mobile robotics, computer vision, and artificial intelligence",
      "tfg.desc": "Undergraduate thesis currently underway in Electronics, Robotics & Mechatronics Engineering (GIERM), focused on integrating visual perception and AI models into mobile robotics.",
      "tfg.status": "In progress",
      "tfg.t1": "Mobile Robotics",
      "tfg.t3": "Artificial Intelligence",
      "p4.kicker": "AI AGENTS · OPEN SOURCE · 2026",
      "p4.title": "Study Skills — Closed-Loop Learning System for AI Agents",
      "p4.desc": "Open-source suite of four standard SKILL.md agent skills compatible with any agent (Antigravity, Claude Code, Codex, Cursor) to study technical subjects from real PDFs with active recall, visual verification, and persistent error tracking.",
      "p4.c1.d": "Binary-search knowledge frontier mapping, Mermaid dependency graphs, and visually verified Python/SVG diagrams before delivery.",
      "p4.c2.d": "Cue-free exam training: 5 problem archetypes, symmetric multiple-choice items, confidence calibration, and mock-exam or coding modes.",
      "p4.c3.d": "30-second Feynman recall that distills each session into Markdown notes with spaced-repetition dates and [ACTIVE]/[RESOLVED] mistake logs.",
      "p2.kicker": "ROBOTICS · ROS 2 JAZZY · C++ · 2026",
      "p2.title": "Autonomous Emergency Brake & Haptic Feedback for TurtleBot3",
      "p2.desc": "C++ supervisor safety node in ROS 2 monitoring a TurtleBot3 teleoperated via a physical PS4 controller in Gazebo, stopping the robot before collision and sending USB haptic feedback.",
      "p2.c1.t": "LiDAR front-cone filtering",
      "p2.c1.d": "Asynchronous <code>/scan</code> (<code>LaserScan</code>) processing isolating the forward cone to compute obstacle distance without lateral false triggers.",
      "p2.c2.t": "Autonomous /cmd_vel override",
      "p2.c2.d": "Intercepts teleoperation commands (<code>/mando_vel</code> → <code>/cmd_vel</code>) and stops the robot autonomously whenever frontal clearance drops below 0.5 m.",
      "p2.c3.t": "PS4 haptic hysteresis",
      "p2.c3.d": "State machine governing Force Feedback rumble on the physical controller to avoid USB bus saturation near the distance threshold.",
      "p3.kicker": "3D PERCEPTION · MICRO-ROS · ESP32 · 2026",
      "p3.title": "1D Time-of-Flight Sensor to 3D LiDAR Scanner (ESP32 & ROS 2)",
      "p3.desc": "Low-cost 3D spatial scanner built from a VL53L0X infrared Time-of-Flight sensor mounted on a dual-servo Pan & Tilt rig under ESP32, integrated wirelessly with ROS 2 Jazzy and RViz2.",
      "p3.c1.t": "Pan & Tilt scanning",
      "p3.c1.d": "<code>VL53L0X</code> Time-of-Flight sensor actuated by two <code>SG90</code> servos on a battery-powered ESP32 sweeping azimuth and elevation.",
      "p3.c2.t": "micro-ROS over UDP",
      "p3.c2.d": "Wireless streaming of angular telemetry and range measurements via micro-ROS over UDP into ROS 2 Jazzy on WSL.",
      "p3.c3.t": "PointCloud2 cloud",
      "p3.c3.d": "Python ROS 2 node projecting spherical readings into <code>PointCloud2</code> in <code>RViz2</code>, including reflectance analysis on matte black surfaces.",
      "sec1.other": "OTHER PROJECTS & LAB WORK",
      "g2.title": "ESP32 IoT Pomodoro Timer",
      "g2.desc": "Physical timer on an <code>ESP32-2432S028R</code> 2.8\" touch TFT board with passive buzzer. C++ UI designed in SquareLine Studio with <code>LVGL</code> and automatic Wi-Fi logging to Google Sheets via Apps Script.",
      "g0.kicker": "DIGITAL CONTROL · ESP32 · UMA",
      "g0.title": "Discrete Position & Velocity PID Control on ESP32",
      "g0.desc": "C++ implementation on a DC motor with 4× Hall encoder (900 CPR) and deterministic 100 Hz <code>hw_timer_t</code> loop. Experimental benchmark using MATLAB PID Tuner with derivative-on-measurement and low-pass filtering.",
      "g1.kicker": "INDUSTRIAL ROBOTICS · UMA",
      "g1.title": "Dynamic Palletizing Cell in ABB RobotStudio",
      "g1.desc": "Modular <code>RAPID</code> programming on an <code>ABB IRB 1090</code> with parametric <code>robtarget</code> generation (<code>OrientZYX</code>, <code>RelTool</code>), FlexPendant input, and station logic to build or disassemble levels.",
      "g3.title": "SMD PCB Design & Fabrication in KiCad",
      "g3.desc": "First custom PCB designed from scratch in KiCad and fabricated at JLCPCB: schematic capture, compact SMD layout (1206 LEDs, KMR2 switch, CR2032 holder), custom silkscreen, and Gerber output.",
      "sec3.eyebrow": "02 / EDUCATION & CERTIFICATIONS",
      "sec3.title": "Academic foundation and credentials",
      "edu.degree": "B.Sc. in Electronics, Robotics & Mechatronics Engineering (GIERM)",
      "edu.note": "4th-year student at the School of Industrial Engineering. Focusing through personal builds and my bachelor's thesis on the intersection of robotics, computer vision, embedded systems, and AI.",
      "lang.es.l": "Spanish",
      "lang.es.v": "Native",
      "lang.en.l": "English",
      "cert.view": "Verify ↗",
      "sec4.eyebrow": "03 / TECHNICAL STACK",
      "sec4.title": "Tools and technologies",
      "st.c1": "Robotics & perception",
      "st.c2": "AI & agents",
      "st.c3": "Embedded & control",
      "st.c4": "Hardware & infrastructure",
      "ft.eyebrow": "CONTACT",
      "ft.title": "Let's talk robotics, automation, or AI.",
      "ft.text": "If any project caught your attention or you want to exchange ideas on robotics and AI agents, feel free to reach out by email or LinkedIn.",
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
  const sections = ["projects", "background", "stack"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: "-30% 0px -58% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
