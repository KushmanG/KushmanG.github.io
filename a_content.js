/*
  =====================================================================
  a_content.js  ·  EVERY word on my site lives in this file
  =====================================================================
  How I edit the site (no Claude needed):
  1. Change any text inside the "quotes". Save. Done.
  2. ADD a project / research item / achievement / anything in a [ ] list:
     copy one whole { ... }, block, paste it right below, change the text.
     Keep the comma after the closing }   ← 90% of breakages are a missing comma lol
  3. HIDE something without deleting it: put   hidden: true,   inside its { }.
  4. A link left as "" just doesn't show up. So I can keep empty slots ready (Paper, Résumé).
  5. Formatting inside any text: **bold** → bold, *italic* → italic. That's all.
  6. Files (PDFs etc.): drop them in docs/, then link them by path, e.g. pdf: "docs/paper.pdf". Thumbnails live in img/.
  7. Preview: double-click index.html.  Publish: git add .  →  git commit -m "update"  →  git push  (live in ~1 min).
     index.html always fetches the newest copy of this file, so no stale-cache problem after a push.

  If the page goes blank or a red box shows up: I broke a comma or a quote.
  Open the browser console (Cmd + Option + J), it names the exact line.

  Only thing NOT in here: the text Google / WhatsApp / LinkedIn previews show → top of index.html (<title>, description).
*/

window.SITE = {

  // ---------------- Hero (top of the page) ----------------
  name: "Kushman Goyal",
  designation: "CSE Undergraduate · IIIT Bangalore",
  interests: ["AI / ML", "Physics"],
  tagline: "Computer science by profession, Physics by passion.",

  // ---------------- My links (hero, channels band and contact all read from here) ----------------
  links: {
    email:     "kushman.goyal@iiitb.ac.in",
    phone:     "+91 98166 78887",               // set to "" to take it off the public site
    github:    "https://github.com/KushmanG",
    linkedin:  "https://www.linkedin.com/in/kushman-goyal-93b512376/",
    instagram: "https://www.instagram.com/kushmangoyal/",
    youtube:   "https://www.youtube.com/@KushmanGoyal",
    resume:    "",                               // drop resume.pdf next to index.html, then write "resume.pdf"
  },

  // ---------------- YouTube + Instagram (band is switched off in b_render.js, they sit at the bottom of Contact now) ----------------
  channels: [
    {
      platform: "YouTube",
      handle:   "@KushmanGoyal",
      url:      "https://www.youtube.com/@KushmanGoyal",
      blurb:    "Build logs and explainers on my projects, from physics engines to ML.",   // TODO: say it in my own words
    },
    {
      platform: "Instagram",
      handle:   "@kushmangoyal",
      url:      "https://www.instagram.com/kushmangoyal/",
      blurb:    "Short updates on what I'm building and learning.",                         // TODO: say it in my own words
    },
  ],

  // ---------------- Experience ----------------
  // files: [{ label, pdf, thumb }] → small front-page cards under the entry, click opens the PDF.
  //   thumb is optional: leave it out and the page draws the PDF's first page itself (needs the live site, not a double-clicked file).
  experience: [
    {
      role:  "Research Intern",
      org:   "CPP-IPR · Centre of Plasma Physics, Institute for Plasma Research",
      place: "Guwahati, Assam",
      dates: "Jun – Jul 2026",
      points: [
        "Built a **plasma molecular-dynamics engine** from scratch (Python, NumPy)",
        "Developed **ML tools (CNNs, PyTorch)** to infer coupling Γ and screening κ from simulation data",
        "Turned it into a **research paper**, now submitted to Physics of Plasmas",
      ],
      tags:  ["Python", "NumPy", "PyTorch", "Simulation"],
      links: [],
      files: [
        { label: "Internship certificate", pdf: "docs/cpp-ipr-internship-certificate.pdf" },
      ],
    },
  ],

  // ---------------- Education ----------------
  education: [
    {
      degree: "B.Tech, Computer Science & Engineering",
      school: "International Institute of Information Technology, Bangalore",
      dates:  "2025 – 2029",
      coursework: ["Optimization", "Linear Algebra", "Probability & Statistics", "Data Structures & Algorithms", "Discrete Mathematics", "Operating Systems"],
    },
  ],

  // ---------------- Research ----------------
  // left column: year + the PDF's front page (click = open the PDF). right: title, 2-line abstract, skills, icon links.
  // github: [{ label, url }] → big GitHub icons. arxiv: "" shows a greyed "arXiv soon" slot, paste the link once it's live.
  research: [
    {
      title:    "Inferring Coupling and Screening Parameters of Two-Dimensional Yukawa Liquids from Single Snapshots using Convolutional Neural Networks and Radial Distribution Functions",
      year:     "2026",
      status:   "Submitted to Physics of Plasmas",
      pdf:      "docs/yukawa-cnn-paper.pdf",
      thumb:    "img/thumb-paper.png",
      abstract: "Benchmarks CNNs against five g(r) methods for reading Γ and κ of a 2D Yukawa liquid off one snapshot. The CNN finds more about κ than g(r) can (R² 0.49 vs 0.37).",
      tags:     ["PyTorch", "CNNs", "Optuna", "NumPy", "SciPy", "Molecular dynamics", "Statistics"],
      github: [
        { label: "Simulator", url: "https://github.com/KushmanG/Yukawa-Dusty-Plasma-Molecular-Dynamics-Engine" },
        { label: "CNN",       url: "https://github.com/KushmanG/YDP-Convolutional-Neural-Network" },
        { label: "Datasets",  url: "https://github.com/KushmanG/YDP-Datasets" },
      ],
      arxiv: [{label: "Paper", url: "https://arxiv.org/abs/2612.42573"}],     // arXiv link goes here once it's announced
    },
    {
      title:    "Halving Count Structure of Odd Integers in the Collatz Problem",
      year:     "2025 – 26",
      status:   "Independent",
      pdf:      "collatz.pdf",
      thumb:    "img/thumb-collatz.png",
      abstract: "Collatz reduced to the odd-to-odd map, under which the odd integers split exactly into disjoint arithmetic progressions, one per halving count. A year of solo work.",
      tags:     ["Number theory", "Discrete dynamics"],
      github:   [],
    },
  ],

  // ---------------- Projects ----------------
  // year + logo (optional) on the left. github: [{ label, url }] → the same big GitHub buttons as Research.
  projects: [
    {
      title:  "ODESim",
      logo:   "img/odesim-logo.png",
      year:   "2026",
      points: [
        "Write a system of ODEs in **LaTeX**, get the solved trajectory and plots back, all from a polished terminal app",
        "Java, with its own **LaTeX tokenizer and parser** (272 tests), explicit **Runge–Kutta** solvers and a **JLine** CLI",
      ],
      tags:  ["Java", "JLine", "Parsing", "Numerical methods"],
      github: [{ label: "GitHub", url: "https://github.com/KushmanG/ODE-Simulator" }],
    },
    {
      title:  "Orbit fitting",
      year:   "2026",
      points: [
        "Predicts the orbit of any celestial body from a set of **telescope RA / Dec observations** by least squares",
        "**Convex vs non-convex** formulations compared on the same data, team project with Siddharth Arya & Manvik Kumar Gupta",
      ],
      tags:  ["Python", "Optimization", "Astronomy"],
      github: [{ label: "GitHub", url: "https://github.com/KushmanG/Orbit-Fitting-using-Telescope-Observations" }],
    },
    {
      title:  "Yukawa MD Simulator",
      year:   "2026",
      points: [
        "2D Yukawa **molecular-dynamics engine** written from scratch in Python and NumPy, Langevin **O–BAB–O** integrator",
        "Validation ladder (thermostat, g(r), melting check) and a CLI that generates the paper's datasets",
      ],
      tags:  ["Python", "NumPy", "Simulation"],
      github: [{ label: "GitHub", url: "https://github.com/KushmanG/Yukawa-Dusty-Plasma-Molecular-Dynamics-Engine" }],
    },
    {
      title:  "YDP CNN",
      year:   "2026",
      points: [
        "PyTorch **CNNs** that read Γ and κ off one rasterised snapshot, circular padding for the periodic box",
        "Tuned with **Optuna** and benchmarked against five g(r) methods, the code behind the paper",
      ],
      tags:  ["PyTorch", "CNNs", "Optuna"],
      github: [{ label: "GitHub", url: "https://github.com/KushmanG/YDP-Convolutional-Neural-Network" }],
    },
    {
      hidden:   true,
      title:    "RAGCB",
      subtitle: "RAG ChatBot Builder",
      points: [
        "Add a **retrieval-augmented chatbot** to any site with a **one-line embed**",
        "Bring-your-own LLM API key",
      ],
      tags:  ["RAG", "LLMs", "Web"],
      github: [{ label: "GitHub", url: "https://github.com/KushmanG/RAG-ChatBot-Builder" }],
    },
    {
      hidden:   true,
      title:    "NLDL",
      subtitle: "A programming language for nonlinear dynamics",
      points: [
        "A language for **physics & nonlinear-dynamics** systems (.nldl files)",
        "**Compiler written from scratch in C++**",
      ],
      tags:  ["C++", "Compilers", "DSL"],
      github: [{ label: "GitHub", url: "https://github.com/KushmanG/NLD-Programming-Language" }],
    },
  ],

  // ---------------- Letters of recommendation ----------------
  lors: [
    { from: "Dr. Rakesh Moulick", detail: "Scientific Officer, CPP-IPR (Centre of Plasma Physics, Institute for Plasma Research) · 2026", pdf: "docs/cpp-ipr-lor.pdf" },
  ],

  // ---------------- Open source contributions ----------------
  opensource: [
    {
      project: "Paranoid",
      year:    "2026",
      context: "Picked up at Black Hat India Arsenal 2026",
      points: [
        "Proposed **PyPI support** for Paranoid's dependency capability engine, in 3 stages (issue #209)",
        "Stage 1 open as **draft PR #280**, Python rules for process, environment and network access",
      ],
      tags:   ["Python", "Security", "Supply chain"],
      github: [
        { label: "PR #280",   url: "https://github.com/theAstiv/paranoid/pull/280" },
        { label: "Issue #209", url: "https://github.com/theAstiv/paranoid/issues/209" },
      ],
    },
  ],

  // ---------------- Achievements (metric = the bold bit on the left) ----------------
  achievements: [
    { metric: "Gold",     title: "WorldQuant BRAIN",                 detail: "Invited for a Quant Research Consultant role" },
    { metric: "Round 2",  title: "International Quant Championship", detail: "Qualified for the 2nd round of WorldQuant's IQC 2026 (top 20% of teams)" },
    { metric: "Selected", title: "AICTE IDE Bootcamp",               detail: "3rd edition · national innovation & entrepreneurship bootcamp" },
    { metric: "AIR 5326", title: "JEE Main",                         detail: "All India Rank · NSEP qualifier (physics olympiad)" },
  ],

  // ---------------- Timeline (newest first, the page sorts it anyway) ----------------
  // date: "YYYY-MM-DD". kind: work / paper / code / win / life → just the little label on the left.
  timeline: [
    { date: "2026-12-26", kind: "paper", text: "Paper submitted to **arXiv**" },
    { date: "2026-12-26", kind: "code",  text: "**ODESim** · JLine CLI with prompt, theme and banner", url: "https://github.com/KushmanG/ODE-Simulator" },
    { date: "2026-12-23", kind: "code",  text: "Opened draft PR #280 on **Paranoid** (PyPI rules)", url: "https://github.com/theAstiv/paranoid/pull/280" },
    { date: "2026-12-22", kind: "paper", text: "Paper passed the **Physics of Plasmas** submission check, now in editorial review" },
    { date: "2026-12-18", kind: "paper", text: "Paper submitted to **Physics of Plasmas**" },
    { date: "2026-12-18", kind: "code",  text: "Paper versions pushed · **Simulator** (melting line check), **CNN** v1.0.0, **Datasets**" },
    { date: "2026-12-10", kind: "code",  text: "**ODESim** · line builder done" },
    { date: "2026-12-03", kind: "code",  text: "**ODESim** · LaTeX parser v1 complete" },
    { date: "2026-11-29", kind: "code",  text: "**ODESim** · first push, solver core (Euler, RK2, RK4)" },
    { date: "2026-11-15", kind: "code",  text: "**Orbit fitting** · restructured into a standalone orbit determination project", url: "https://github.com/KushmanG/Orbit-Fitting-using-Telescope-Observations" },
    { date: "2026-11-07", kind: "code",  text: "**Orbit fitting** · method 1 formulation and analysis" },
    { date: "2026-11-05", kind: "code",  text: "**Orbit fitting** · first push, data fetcher and RA / Dec pipeline" },
    { date: "2026-10-30", kind: "win",   text: "**Black Hat India Arsenal**, picked up open-source work on Paranoid" },
    { date: "2026-08-28", kind: "code",  text: "**YDP Datasets** · first datasets pushed", url: "https://github.com/KushmanG/YDP-Datasets" },
    { date: "2026-08-19", kind: "code",  text: "**CNN** v2 · first fully validated baseline" },
    { date: "2026-08-14", kind: "code",  text: "**Simulator** v6.2 · CLI controls and time-based dataset splitting" },
    { date: "2026-08-03", kind: "code",  text: "**CNN** v1.5 · optimised, better diagnostics" },
    { date: "2026-07-20", kind: "code",  text: "**Simulator** v6.1 · final repo cleanup" },
    { date: "2026-07-16", kind: "code",  text: "**CNN** v1 · first usable version", url: "https://github.com/KushmanG/YDP-Convolutional-Neural-Network" },
    { date: "2026-07-13", kind: "code",  text: "**Simulator** v6 · first usable release" },
    { date: "2026-07-08", kind: "code",  text: "**Simulator** v4 · melting line check" },
    { date: "2026-07-04", kind: "code",  text: "**Simulator** v3 · thermostat, RDF, validation ladder" },
    { date: "2026-06-20", kind: "code",  text: "**Simulator** v0 · first push", url: "https://github.com/KushmanG/Yukawa-Dusty-Plasma-Molecular-Dynamics-Engine" },
    { date: "2026-06-16", kind: "work",  text: "Accepted as a summer research intern at **CPP-IPR**" },
    { date: "2026-05-26", kind: "win",   text: "Qualified for **IQC 2026** Stage 2" },
    { date: "2026-04-06", kind: "win",   text: "**AICTE IDE Bootcamp**, Hyderabad (6 – 10 Apr)" },
    { date: "2026-03-26", kind: "win",   text: "Reached **Gold** on WorldQuant BRAIN" },
    { date: "2025-08-17", kind: "life",  text: "Joined **IIIT Bangalore**, B.Tech CSE" },
    { date: "2025-01-19", kind: "win",   text: "**JEE Main** result, AIR 5326" },
    // { date: "2026-??-??", kind: "paper", text: "Collatz paper published in the college mathazine" },
  ],

  // ---------------- Skill toolkit ----------------
  skills: [
    { group: "AI / ML",               items: ["PyTorch", "CNNs", "Linear & logistic regression", "Ridge & polynomial ridge regression", "k-nearest neighbours", "Random forests", "Gradient-boosted trees", "RAG"] },
    { group: "Languages & libraries", items: ["Python (NumPy, SciPy, Matplotlib)", "C++", "Java (JLine)"] },
    { group: "Build & ship",          items: ["Clerk / Firebase (auth)", "Supabase (database)", "Railway / Vercel (deploy)", "Claude Code"] },
  ],

  // ---------------- Contact ----------------
  // Email / phone / GitHub / LinkedIn / YouTube / Instagram / résumé come from `links` above automatically.
  contact: {
    heading: "Open to AI/ML and Physics research / dev internships and collaborations.",
    extra: [
      // any other channel, same shape:
      // { label: "Kaggle", value: "kushmang", url: "https://www.kaggle.com/kushmang" },
    ],
  },

};

// Program Completed
