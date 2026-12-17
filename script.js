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
      "strip.tfg.value": "Contextual Navigation",
      "strip.tfg.sub": "Sancho Robot · Nav2 · BT.CPP · AI",
      "strip.lang.label": "Languages",
      "strip.lang.value": "Spanish · English C1",

      "sec1.eyebrow": "01 / FEATURED PROJECTS",
      "sec1.title": "Robotics, embedded systems, and control",
      "sec1.lead": "ROS 2 navigation architectures, FreeRTOS/ESP32 embedded control, 3D perception with micro-ROS, LVGL/IoT touch interfaces, and C++ safety supervision.",

      "tfg.kicker": "BACHELOR'S THESIS (TFG) · UNIVERSITY OF MÁLAGA · 2026–2027",
      "tfg.title": "Bachelor's Thesis — Contextual Robot Navigation with Behavior Trees & AI",
      "tfg.desc": "Contextual navigation architecture in ROS 2 Jazzy combining classical planning (Nav2) with semantic perception and AI for real-world environments, developed in simulation and targeted for validation on the Sancho mobile robot.",
      "tfg.status": "In progress",
      "tfg.c1.t": "Simulation & Sancho Robot",
      "tfg.c1.d": "Development and testing in simulation using <code>Gazebo Harmonic</code>, with a decoupled architecture designed for experimental validation on the <strong>Sancho</strong> mobile robot (UMA).",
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

      "p4.kicker": "MOBILE ROBOTICS · ESP32 · FREERTOS · MICRO-ROS · UMA · 2026",
      "p4.title": "Autonomous Differential Mobile Robot — ESP32, FreeRTOS & micro-ROS",
      "p4.desc": "Real differential-drive mobile robot designed, calibrated, and tested end-to-end on ESP32, FreeRTOS, and micro-ROS over Wi-Fi UDP. Features dual 100 Hz discrete PID control, a 3× US-016 sonar safety layer, onboard and distributed ROS 2 Jazzy Follow the Carrot navigation, wireless OTA updates, and an offline tablet web station.",
      "p4.tab.t8": "T8 · Web Station",
      "p4.tab.t7": "T7 · ROS 2 /cmd_vel",
      "p4.tab.t5": "T5 · ESP32 Square",
      "p4.tab.t3": "T3 · Circle",
      "p4.tab.t4": "T4 · Heading 2 m",
      "p4.tab.pid": "100 Hz PID",
      "p4.cap.t8": "<strong>T8 · Offline web control station (HTTP/SSE):</strong> joystick teleoperation, <em>Teach &amp; Repeat</em>, return-to-home, live 2D sonar mapping, and T6 obstacle safety braking (3× US-016) on the real robot.",
      "p4.m1.l": "Floor accuracy",
      "p4.m1.s": "2 m straight (T1/T2) · R = 0.4 m closure (T3)",
      "p4.m2.l": "Real-time loop",
      "p4.m2.s": "Dual PID Core 1 · micro-ROS UDP telemetry",
      "p4.m3.l": "Safety & OTA",
      "p4.m3.s": "30/35 cm hysteresis · /cmd_vel watchdog",
      "p4.m4.l": "Web station (T8)",
      "p4.m4.v": "Teach & Repeat · RTH",
      "p4.m4.s": "Joystick, return-to-home & live 2D map",
      "p4.c1.t": "100 Hz PID & FreeRTOS",
      "p4.c1.d": "Dual discrete C++ PID loops on ESP32 (<code>Core 1</code>, <code>vTaskDelayUntil</code>, 2× JGA25-370 with 4× Hall encoders 900 CPR, filtered derivative + anti-windup) calibrated on the floor and validated against MATLAB/Simulink.",
      "p4.c2.t": "micro-ROS, OTA & Safety",
      "p4.c2.d": "20 Hz Wi-Fi UDP telemetry (<code>/robot/pose</code>, <code>/robot/vel_*</code>, <code>/robot/sonares</code>), safe-stop wireless OTA firmware updates, 3× US-016 sonars on <code>Core 0</code>, and a 500 ms <code>/cmd_vel</code> watchdog.",
      "p4.c3.t": "T1–T8 Navigation & Web Station",
      "p4.c3.d": "Odometry and polyline-projected <em>Follow the Carrot</em> (<code>Ld = 0.20 m</code>) on both ESP32 and ROS 2 Python, plus an offline tablet web station (HTTP/SSE: joystick, <em>Teach &amp; Repeat</em>, return-to-home, and 2D obstacle map).",
      "p4.det.summary": "Technical details, ROS 2 architecture & hardware",
      "p4.dd1.t": "Polyline Follow the Carrot",
      "p4.dd1.d": "Instead of aiming directly at the next vertex, the robot's pose is projected onto the active segment and the carrot target slides <code>Ld = 0.20 m</code> along the path, preventing abrupt turns and corner cutting.",
      "p4.dd2.t": "Non-blocking sonar safety",
      "p4.dd2.d": "The 3 front US-016 sonars run in an independent task (<code>Core 0</code>) with median filtering and hysteresis (<code>30/35 cm</code>). Obstacles pause motion without losing task progress while still allowing reverse in remote mode.",
      "p4.dd3.t": "Split power rails & safe OTA",
      "p4.dd3.d": "Independent power for logic (<code>5 V</code> USB powerbank) and motors (<code>12 V</code> pack to the L298N driver with shared ground) prevents current-spike resets, paired with safe motor stop before flashing over Wi-Fi.",
      "p4.sp1.k": "ROS 2 Topics & QoS",
      "p4.sp1.v": "<code>/robot/pose</code>, <code>/robot/vel_izq/der</code>, <code>/robot/sonares</code> (<code>BEST_EFFORT</code>, 20 Hz) · <code>/robot/tarea</code> (<code>RELIABLE</code>) · <code>/cmd_vel</code> (<code>BEST_EFFORT</code> + 500 ms watchdog)",
      "p4.sp2.k": "Hardware",
      "p4.sp2.v": "ESP32 DevKitC · 2× JGA25-370 (12 V) geared motors w/ Hall encoders · L298N H-bridge driver · 3× US-016 ultrasonic sonars · differential chassis w/ caster wheel · 12 V battery pack + 5 V USB powerbank",
      "p4.t2": "Wi-Fi OTA",
      "p4.t3": "PID Control",

      "p5.kicker": "EMBEDDED SYSTEMS · IOT · ESP32 · LVGL · 2026",
      "p5.title": "ESP32 IoT Pomodoro Timer",
      "p5.desc": "Physical productivity device designed and programmed from scratch on an ESP32-2432S028R (Cheap Yellow Display) featuring a 2.8\" touch TFT display, passive buzzer, C++ GUI built with LVGL, and automatic cloud session logging.",
      "p5.c1.t": "Hardware & SPI bus",
      "p5.c1.d": "<code>ESP32-2432S028R</code> board (2.8\" 320×240 TFT via <code>TFT_eSPI</code>), resistive <code>XPT2046</code> touch over <code>VSPI</code> with manual coordinate calibration, and a passive buzzer alarm (GPIO 22).",
      "p5.c2.t": "C++ touch GUI (LVGL)",
      "p5.c2.d": "Screens designed in SquareLine Studio and exported to C/C++ on <code>LVGL</code>: subject selector, interactive <code>lv_arc</code> timer dial, event callbacks, and <em>Start / Pause / Stop</em> state logic.",
      "p5.c3.t": "IoT data logging (HTTPS)",
      "p5.c3.d": "Upon finishing each session, the ESP32 sends date, subject, and duration over Wi-Fi (<code>WiFiClientSecure</code> + <code>HTTPClient</code>) to Google Sheets via the Google Apps Script API.",

      "p6.kicker": "AUTONOMOUS ROBOTICS · ROS 2 JAZZY · COPPELIASIM · UMA · 2026",
      "p6.title": "Autonomous Navigation & Multi-Robot Combat — Crono Bot & Bot Royale",
      "p6.desc": "Two purely reactive Python agents for ROS 2 Jazzy and CoppeliaSim (CyPR team project, UMA): high-speed coin collection with 20 Hz inertial pose prediction and 2D LiDAR wall-following, plus multi-robot combat powered by a prioritized FSM and artificial potential fields.",
      "p6.tab.cronobot": "Crono Bot · racer.py",
      "p6.tab.botroyale": "Bot Royale · warrior.py",
      "p6.cap.cronobot": "<strong>Crono Bot (<code>racer.py</code>, 20 Hz):</strong> 9-sector 2D LiDAR reactive navigation, automatic wall-following, inertial pose prediction between 1 Hz scene updates, and distance-aware battery management with pre-orientation on the charger.",
      "p6.c1.t": "2D LiDAR & wall-following",
      "p6.c1.d": "Purely reactive navigation in <code>racer.py</code>: 9 frontal LiDAR sectors with a 3-sector safety window, PD angular damping with lateral repulsion, and automatic wall-following transitions.",
      "p6.c2.t": "Inertial prediction & battery",
      "p6.c2.d": "20 Hz dead-reckoning of <code>(x, y, γ)</code> with a first-order inertia filter (<code>α = 0.15</code>) bridging <code>1 Hz</code> global pose updates, paired with a dynamic distance-based charging threshold.",
      "p6.c3.t": "Combat FSM & APF (Bot Royale)",
      "p6.c3.d": "Prioritized state machine in <code>warrior.py</code> (<code>RECHARGE</code>, <code>BERSERK</code>, <code>EVADE</code>, <code>ATTACK</code>, <code>LOOT</code>, <code>EXPLORE</code>), LiDAR artificial potential fields, persistent charger memory, and anti-stuck recovery.",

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

  const ROBOT_MEDIA = {
    t8: {
      type: "video",
      src: "assets/video/robot-dif/t8-panel-web.mp4",
      poster: "assets/img/robot-dif/t8-panel-web.jpg",
      es: "<strong>T8 · Estación web offline (HTTP/SSE):</strong> teleoperación por joystick, <em>Teach &amp; Repeat</em>, retorno al origen, mapeo 2D en vivo y frenado de seguridad T6 (3× US-016) sobre el robot real.",
      en: "<strong>T8 · Offline web control station (HTTP/SSE):</strong> joystick teleoperation, <em>Teach &amp; Repeat</em>, return-to-home, live 2D sonar mapping, and T6 obstacle safety braking (3× US-016) on the real robot."
    },
    t7: {
      type: "video",
      src: "assets/video/robot-dif/t7-ros2-carrot.mp4",
      poster: "assets/img/robot-dif/t7-ros2-carrot.jpg",
      es: "<strong>T7 · Follow the Carrot distribuido en ROS 2 Jazzy:</strong> nodo Python en PC leyendo <code>/robot/pose</code> a 20 Hz por micro-ROS y enviando <code>/cmd_vel</code> con watchdog de 500 ms.",
      en: "<strong>T7 · Distributed ROS 2 Jazzy Follow the Carrot:</strong> Python PC node consuming <code>/robot/pose</code> at 20 Hz over micro-ROS and publishing <code>/cmd_vel</code> with a 500 ms watchdog."
    },
    t5: {
      type: "video",
      src: "assets/video/robot-dif/t5-esp32-carrot.mp4",
      poster: "assets/img/robot-dif/t5-esp32-carrot.jpg",
      es: "<strong>T5 · Follow the Carrot embebido en ESP32 (100 Hz):</strong> proyección sobre polilínea y anticipación <code>Ld = 0.20 m</code> cerrando un cuadrado de 1×1 m con telemetría <code>/robot/pose</code> en directo.",
      en: "<strong>T5 · Onboard ESP32 Follow the Carrot (100 Hz):</strong> polyline projection with <code>Ld = 0.20 m</code> lookahead closing a 1×1 m square with live <code>/robot/pose</code> telemetry."
    },
    t3: {
      type: "video",
      src: "assets/video/robot-dif/t3-circulo.mp4",
      poster: "assets/img/robot-dif/t3-circulo.jpg",
      es: "<strong>T3 · Circunferencia R = 0.4 m en 10 s:</strong> reparto cinemático inverso (<code>v = 0.251 m/s</code>, <code>ω = 2π/10 rad/s</code>) cerrando en <code>(−0.009 m, 0.001 m, −0.7°)</code> con supervisión Wi-Fi a 20 Hz.",
      en: "<strong>T3 · R = 0.4 m circle in 10 s:</strong> inverse kinematics split (<code>v = 0.251 m/s</code>, <code>ω = 2π/10 rad/s</code>) closing at <code>(−0.009 m, 0.001 m, −0.7°)</code> with 20 Hz Wi-Fi pose telemetry."
    },
    t4: {
      type: "video",
      src: "assets/video/robot-dif/t4-orientacion.mp4",
      poster: "assets/img/robot-dif/t4-orientacion.jpg",
      es: "<strong>T4 · Recta 2 m con control de orientación:</strong> perfil trapezoidal de velocidad y lazo de rumbo <code>v·max(0, cos eθ)</code> verificado con flexómetro físico sobre suelo real.",
      en: "<strong>T4 · 2 m straight with heading control:</strong> trapezoidal velocity profile and heading loop <code>v·max(0, cos eθ)</code> verified against a physical tape measure on the floor."
    },
    pid: {
      type: "image",
      src: "assets/img/pid-response.png",
      es: "<strong>Validación del PID discreto a 100 Hz:</strong> seguimiento de escalón y rechazo de perturbaciones de carga en ESP32 (0 % sobreimpulso) frente al modelo discreto en MATLAB/Simulink.",
      en: "<strong>100 Hz discrete PID validation:</strong> step tracking and load-disturbance rejection on ESP32 (0% overshoot) compared against the discrete MATLAB/Simulink model."
    }
  };

  let activeRobotMedia = "t8";
  const robotVideo = document.getElementById("robotDemoVideo");
  const robotImage = document.getElementById("robotDemoImage");
  const robotCaption = document.getElementById("robotDemoCaption");
  const robotTabs = document.querySelectorAll("#robot-diferencial .media-tab[data-media]");

  function updateRobotCaption() {
    if (!robotCaption) return;
    const item = ROBOT_MEDIA[activeRobotMedia];
    if (item) {
      robotCaption.innerHTML = currentLang === "en" ? item.en : item.es;
    }
  }

  function selectRobotMedia(key, autoplay = false) {
    const item = ROBOT_MEDIA[key];
    if (!item || !robotVideo || !robotImage) return;
    activeRobotMedia = key;

    robotTabs.forEach((tab) => {
      const active = tab.dataset.media === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (item.type === "video") {
      robotImage.hidden = true;
      robotVideo.hidden = false;
      const source = robotVideo.querySelector("source");
      if (source && source.getAttribute("src") !== item.src) {
        robotVideo.pause();
        source.setAttribute("src", item.src);
        robotVideo.setAttribute("poster", item.poster);
        robotVideo.load();
      }
      if (autoplay) {
        robotVideo.play().catch(() => {});
      }
    } else {
      robotVideo.pause();
      robotVideo.hidden = true;
      robotImage.setAttribute("src", item.src);
      robotImage.hidden = false;
    }

    updateRobotCaption();
  }

  robotTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectRobotMedia(tab.dataset.media, true));
  });

  const ROSGAME_MEDIA = {
    cronobot: {
      src: "assets/video/rosgame/cronobot-demo.mp4",
      poster: "assets/img/rosgame/cronobot-demo.jpg",
      es: "<strong>Crono Bot (<code>racer.py</code>, 20 Hz):</strong> navegación reactiva en 9 sectores LiDAR, seguidor de pared automático, predicción inercial entre lecturas de escena a 1 Hz y gestión dinámica de batería con pre-orientación en cargador.",
      en: "<strong>Crono Bot (<code>racer.py</code>, 20 Hz):</strong> 9-sector 2D LiDAR reactive navigation, automatic wall-following, inertial pose prediction between 1 Hz scene updates, and distance-aware battery management with pre-orientation on the charger."
    },
    botroyale: {
      src: "assets/video/rosgame/botroyale-demo.mp4",
      poster: "assets/img/rosgame/botroyale-demo.jpg",
      es: "<strong>Bot Royale (<code>warrior.py</code>, 10 Hz · <em>self-play</em>):</strong> combate autónomo multi-robot mediante FSM priorizada, campos de potencial artificiales sobre LiDAR, recogida de <em>power-ups</em>, memoria de cargadores y maniobras de embestida.",
      en: "<strong>Bot Royale (<code>warrior.py</code>, 10 Hz · <em>self-play</em>):</strong> autonomous multi-robot combat via prioritized FSM, LiDAR artificial potential fields, power-up looting, persistent charger memory, and ram-and-retreat maneuvers."
    }
  };

  let activeRosgameMedia = "cronobot";
  const rosgameVideo = document.getElementById("rosgameDemoVideo");
  const rosgameCaption = document.getElementById("rosgameDemoCaption");
  const rosgameTabs = document.querySelectorAll("#rosgame-bots .media-tab[data-rosgame-media]");

  function updateRosgameCaption() {
    if (!rosgameCaption) return;
    const item = ROSGAME_MEDIA[activeRosgameMedia];
    if (item) {
      rosgameCaption.innerHTML = currentLang === "en" ? item.en : item.es;
    }
  }

  function selectRosgameMedia(key, autoplay = false) {
    const item = ROSGAME_MEDIA[key];
    if (!item || !rosgameVideo) return;
    activeRosgameMedia = key;

    rosgameTabs.forEach((tab) => {
      const active = tab.dataset.rosgameMedia === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    const source = rosgameVideo.querySelector("source");
    if (source && source.getAttribute("src") !== item.src) {
      rosgameVideo.pause();
      source.setAttribute("src", item.src);
      rosgameVideo.setAttribute("poster", item.poster);
      rosgameVideo.load();
    }
    if (autoplay) {
      rosgameVideo.play().catch(() => {});
    }

    updateRosgameCaption();
  }

  rosgameTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectRosgameMedia(tab.dataset.rosgameMedia, true));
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

    updateRobotCaption();
    updateRosgameCaption();

    const cvHref = lang === "en"
      ? "assets/cv/JoseMariaLopez_CV_EN.pdf?v=11"
      : "assets/cv/JoseMariaLopez_CV_ES.pdf?v=11";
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
