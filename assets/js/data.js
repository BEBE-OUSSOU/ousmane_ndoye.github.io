/* =====================================================================
   SITE CONTENT: edit this file to update the portfolio.
   ---------------------------------------------------------------------
   Links: any link left as "" is hidden on the site, so placeholders
   never show as broken buttons. Search for "TODO" to find every slot
   waiting for a URL.

   Project categories (used by the filter buttons):
     "uav"       UAV & control
     "embedded"  Embedded & hardware
     "ai"        Full-stack & AI
   ===================================================================== */

window.PORTFOLIO = {
  github: "https://github.com/BEBE-OUSSOU",

  contact: [
    { label: "Email",    value: "ndoyeousmane058@gmail.com", href: "mailto:ndoyeousmane058@gmail.com" },
    { label: "GitHub",   value: "github.com/BEBE-OUSSOU",    href: "https://github.com/BEBE-OUSSOU" },
    { label: "LinkedIn", value: "linkedin.com/in/your-handle", href: "" }, // TODO: LinkedIn profile URL
    { label: "CV",       value: "Download PDF",              href: "" }    // TODO: e.g. "assets/Ousmane-Ndoye-CV.pdf"
  ],

  education: [
    {
      period: "2026 – 2028",
      degree: "M.Sc. Electrical & Electronics Engineering",
      school: "Ondokuz Mayıs University, Samsun",
      note: "Türkiye Scholarships recipient. Research: navigation integrity, multi-sensor fusion and resilient positioning in SWaP-C constrained UAV teams."
    },
    {
      period: "2025 – 2026",
      degree: "Erasmus+ exchange semester, Energy Technology",
      school: "Thomas More University of Applied Sciences, Geel, Belgium",
      note: ""
    },
    {
      period: "Graduated June 2026",
      degree: "B.Sc. Electrical & Electronics Engineering",
      school: "Tokat Gaziosmanpaşa University",
      note: "4.0/4.0 GPA. Ranked 1st in the EEE department and 2nd in the Faculty of Engineering & Architecture. Among the university's most successful students (2026)."
    }
  ],

  skills: [
    { domain: "UAV & robotics",
      items: ["ArduPilot SITL", "Gazebo", "MAVProxy", "PyMAVLink", "DroneKit", "QGroundControl", "Mission Planner", "Pixhawk", "Cube Orange+"] },
    { domain: "Embedded hardware & DSP",
      items: ["TI TMS320F28379D (C2000Ware)", "Teensy 4.0", "STM32", "ESP32-S", "Arduino", "MPU6050 IMU", "BMP280 / BMP180", "SSD1306"] },
    { domain: "Edge AI & computing",
      items: ["NVIDIA Jetson Orin Nano", "Raspberry Pi 4", "Python (NumPy, ML, image processing)", "C", "C++ (Eigen)", "Assembly"] },
    { domain: "Simulation & CAD",
      items: ["Ansys Maxwell 2D", "Ansys RMxprt", "MATLAB / Simulink", "EasyEDA (PCB design)"] },
    { domain: "Web & cloud prototyping",
      items: ["Firebase", "Supabase", "Cloudflare Pages", "Vercel", "Google Apps Script"] }
  ],

  /* ---------------------------------------------------------------
     PROJECTS
     featured: true  → large card at the top
     private:  true  → shows "Private repository" instead of a code link
     links: code / demo / paper / video / doi / instagram → "" hides it
     --------------------------------------------------------------- */
  projects: [
    {
      featured: true,
      title: "Custom Teensy 4.0 flight controller with 2D Kalman sensor fusion",
      categories: ["uav", "embedded"],
      summary: "A flight-controller PCB designed in EasyEDA around the Teensy 4.0, with a 2D Kalman filter estimating attitude and altitude in real time from an MPU6050 IMU and barometric sensors. Validated with hardware-in-the-loop breadboard tests.",
      achievement: "Finalist, Proje Ligi 2026 university innovation competition",
      tags: ["Teensy 4.0", "EasyEDA", "Kalman filter", "MPU6050", "BMP280", "C++"],
      links: { code: "https://github.com/BEBE-OUSSOU/Drone_Flight_Controller" }
    },
    {
      featured: true,
      title: "Real-time motor and power control on a TI C2000 DSP",
      categories: ["embedded"],
      summary: "Low-level firmware for the TMS320F28379D dual-core DSP: high-speed ADC sampling synchronised with interrupt-driven ePWM, updating the duty cycle through the CMPA compare register on every control cycle.",
      achievement: "",
      tags: ["TMS320F28379D", "C2000Ware", "ePWM", "ADC", "Interrupts", "C"],
      links: { code: "https://github.com/BEBE-OUSSOU/ADC_PWM" } 
    },
    {
      featured: true,
      title: "High-efficiency 3-phase induction motor design",
      categories: ["embedded"],
      summary: "Modelled, simulated and optimised a 3-phase, 4-pole, 0.75 kW squirrel-cage induction motor with Ansys RMxprt and Maxwell 2D finite-element analysis.",
      achievement: "8% net efficiency gain, published as a peer-reviewed paper (DergiPark, 2026)",
      tags: ["Ansys Maxwell 2D", "Ansys RMxprt", "FEA", "Electric machines"],
      links: { paper: "https://dergipark.org.tr/tr/pub/ejovoc/article/2017164" } 
    },
    {
      featured: true,
      title: "Autonomous swarm and agricultural drone systems",
      categories: ["uav", "ai"],
      summary: "Led a 5-member R&D team at SOPI building autonomous spraying and crop-monitoring drones. Also competed in the TEKNOFEST Robotaxi autonomous vehicle and unmanned marine vehicle programmes.",
      achievement: "SOPI selected for the BTM Istanbul incubation programme. 1st place, TOGÜ TARIMFEST 2026",
      tags: ["ArduPilot", "Swarm autonomy", "Pixhawk", "Jetson Orin Nano", "Precision agriculture"],
      links: { instagram: "https://www.instagram.com/s.o.p.i.26/" }
    },
    {
      featured: true,
      title: "Metaheuristic optimisation in UAV navigation: a systematic review",
      categories: ["uav"],
      summary: "A review of bio-inspired and metaheuristic solvers applied to resilient autonomous navigation, published as “The Role of Metaheuristic Optimization in UAV Navigation Integrity and Absolute Positioning” (2026).",
      achievement: "",
      tags: ["Literature review", "Metaheuristics", "Navigation integrity"],
      links: { paper: "https://github.com/BEBE-OUSSOU/research_paper_metaheuristic" }
    },

    /* ---------- From GitHub (github.com/BEBE-OUSSOU) ---------- */
    {
      title: "VibeGuard: phone-based predictive maintenance",
      categories: ["ai", "embedded"],
      summary: "Turns any phone (or a $5 MEMS sensor) into a vibration sensor for small workshops. Streams accelerometer data over WebSockets, extracts RMS, crest, kurtosis and band-energy features, learns a healthy baseline with an Isolation Forest, then drafts a diagnosis and work order with an LLM, with offline rules as fallback.",
      tags: ["Python", "FastAPI", "scikit-learn", "WebSockets", "LLM"],
      links: { code: "https://github.com/BEBE-OUSSOU/VIBGARD", demo: "" }
    },
    {
      title: "HbA1c estimation from low-cost measurements",
      categories: ["ai"],
      summary: "Research prototype estimating HbA1c from a few fingerstick readings a week plus blood pressure and weight, using NHANES data. Patient-level cross-validation, leakage checks and clinical baselines (GMI, inverted eAG). Course project for Machine Learning with Python, OMÜ.",
      tags: ["Python", "pandas", "scikit-learn", "NHANES", "pytest"],
      private: true, // repo: BEBE-OUSSOU/hba1c-estimation_real
      links: {}
    },
    {
      title: "Taskly: real-time team task tracker",
      categories: ["ai"],
      summary: "Lightweight task tracker for the SOPI startup team, with email and Google sign-in and tasks that sync live across devices.",
      tags: ["JavaScript", "Firebase Auth", "Firestore"],
      links: { code: "https://github.com/BEBE-OUSSOU/TASKLY" }
    }
  ],

  publications: [
    {
      year: "2026",
      title: "Integrated Electromagnetic Design and Finite Element Assessment of a 0.75 kW Squirrel-Cage Induction Motor",
      venue: "Peer-reviewed journal, DergiPark",
      authors: "O. Ndoye",               // TODO: full author list
      links: { paper: "https://dergipark.org.tr/tr/pub/ejovoc/article/2017164", doi: "https://doi.org/10.17339/ejovoc.2017164" }
    }
  ],

  /* kind: "win" | "honor" | "program"  (controls the marker colour) */
  awards: [
    { year: "2026", kind: "win",     title: "1st place, Google DevFest Samsun", org: "Google Developer Groups", note: "" },
    { year: "2026", kind: "win",     title: "1st place, TOGÜ TARIMFEST", org: "Tokat Gaziosmanpaşa University", note: "Plant Production Technologies & Innovative Approaches. Team leader." },
    { year: "2026", kind: "honor",   title: "Among the most successful students", org: "Tokat Gaziosmanpaşa University", note: "4.0 GPA, department valedictorian." },
    { year: "2026", kind: "honor",   title: "Finalist, Proje Ligi innovation competition", org: "", note: "Custom Teensy 4.0 flight controller." },
    { year: "2026", kind: "honor",   title: "Selected startup, BTM Istanbul incubation programme", org: "", note: "SOPI agri-tech drones." },
    { year: "2025", kind: "program", title: "Young Talent Takeover Hackathon, Brussels", org: "", note: "AI administrative automation concept." },
    { year: "Programs", kind: "program", title: "Aspire Leaders Program (ALP)", org: "Alumni", note: "" },
    { year: "Programs", kind: "program", title: "Autonomous Driving Specialization Program", org: "Turkish Ministry of Industry and Technology", note: "Alumni." },
    { year: "Programs", kind: "program", title: "Digital University Program of Türkiye", org: "", note: "Selected for the Machine Learning and Modern Application Development modules." }
  ]
};
