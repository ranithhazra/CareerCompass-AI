# CareerCompass AI - Professional Career Suite

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![React](https://img.shields.io/badge/Frontend-React%2019-indigo.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Build%20Tool-Vite%208-purple.svg)](https://vite.dev/)

CareerCompass AI is a premium, client-side career development platform designed to optimize resumes, evaluate job readiness, analyze skill gaps, generate milestone roadmaps, match candidates to top companies, and conduct personalized interview preparation.

Built entirely on the frontend with modern design principles (glassmorphism, vibrant HSL color schemes, and micro-interactions), CareerCompass AI operates 100% locally in the browser to ensure absolute data privacy and security.

---

## 📖 Table of Contents
1. [Project Overview](#-project-overview)
2. [Problem Statement](#%EF%B8%8F-problem-statement)
3. [Objectives](#-objectives)
4. [Core Features](#-core-features)
5. [Tech Stack](#-tech-stack)
6. [Folder Structure](#-folder-structure)
7. [Installation Guide](#-installation-guide)
8. [Usage Guide](#-usage-guide)
9. [Screenshots Section](#-screenshots-section)
10. [Future Scope](#-future-scope)
11. [Contributors](#-contributors)
12. [License](#-license)

---

## 🌟 Project Overview
CareerCompass AI acts as a personal career advisor and optimization toolkit. Users input their professional profile details (personal info, work history, projects, skills, education, certifications, achievements, and languages) into an interactive builder. 

The application evaluates this data in real-time, feeding insights into multiple specialized analytical modules:
*   **ATS Analyzer:** Scores resume syntax against standard applicant tracking filters.
*   **Job Readiness Meter:** Gauges employability score based on weighted profile parameters.
*   **Skill Gap Analyzer:** Measures compatibility against 9 industry paths or custom job descriptions.
*   **Milestone Roadmap:** Outlines a 6-phase chronological timeline to job readiness.
*   **Placement Recommendations:** Matches scores to requirements at 10 global tech companies.
*   **Interview Prep:** Compiles personalized behavioral, technical, and project-based Q&As.

---

## ⚠️ Problem Statement
Modern recruitment processes are heavily automated. Over **75% of resumes** are filtered out by Applicant Tracking Systems (ATS) before reaching human eyes. Additionally, candidates face key career challenges:
1.  **Impenetrable ATS Filters:** Resumes are rejected due to formatting issues, missing contact links, or lacking industry keywords.
2.  **Ambiguous Employability:** Candidates struggle to evaluate how "job ready" they actually are for specific roles.
3.  **Ambiguous Skill Roadmaps:** Finding the next step in learning (which skills to gain or projects to build) is confusing.
4.  **Impersonal Prep:** Interview practice is generic, failing to test candidates on their specific experience, projects, or technical stack.
5.  **Privacy Concerns:** Uploading detailed resumes to online AI platforms risks exposing sensitive personal information.

---

## 🎯 Objectives
*   **Frictionless Optimization:** Provide a unified builder where editing details immediately updates scorecards and career recommendations.
*   **Absolute Data Privacy:** Operate entirely on the client-side. No cookies, no remote server uploads, and no external tracking API keys.
*   **Dynamic Visual Feedback:** Use animated circular gauges, color-coded classifications (Red, Yellow, Indigo, Emerald), and responsive layouts.
*   **Actionable Roadmap guidance:** Direct users to their "Next Best Action" with quantified impacts on their score profiles.

---

## ⚡ Core Features

### 1. Interactive Resume Builder
*   **Accordion-style Editor:** Group input fields dynamically (Personal Info, Education, Experience, Projects, Skills, Certifications, Achievements, and Languages).
*   **Live Render Preview:** Reflect edits instantly in a side-by-side (desktop) or tabbed (mobile) resume document sheet.
*   **Style Presets:** Switch layout profiles in real-time:
    *   *Modern:* Outfit sans-serif font, vibrant indigo accents, skill pill badges.
    *   *Corporate:* Georgia serif font, classic centered alignment, clean divider lines.
    *   *Professional:* Inter neutral sans-serif, teal borders, compact spacing.

### 2. Print & PDF Exporter
*   **Print-Friendly layout:** Configured print queries (`@media print`) to hide application navs, sidebars, and control switchers.
*   **Multi-Page Canvas Slicing:** Converts resume paper to canvas elements (`html2canvas`) and shifts canvas offsets systematically across A4 boundaries inside `jsPDF` to avoid cut-off lines.

### 3. Real-Time ATS Scorecard
*   **Parser Scoring (0-100):** Evaluates presence of profile links, work experience description length, project technical tags, and section density.
*   **Classification Badges:** Classifies resumes as *Excellent*, *Good*, *Average*, or *Needs Improvement*.
*   **Audit Lists:** Outlines green checked verified strengths and amber/red actionable alerts to optimize formatting.

### 4. Job Readiness Meter
*   **Weighted Multi-Factor Scoring:** Integrates ATS metrics (40%), skills density (20%), project checks (15%), experiences (15%), and certifications (10%).
*   **Career Action Plans:** Recommends targeted activities (e.g. "Add 3 more technical skills", "Document at least 1 work experience") to cross the employability threshold.

### 5. Skill Gap & Career Compatibility Analyzer
*   **Predefined Industry Paths:** Check fit against 9 major engineering roles (Frontend, Backend, Full Stack, Data Analyst, Data Scientist, UI/UX Designer, Cybersecurity, Cloud, and DevOps).
*   **Custom Job Description Parser:** Paste target job listings to extract keywords and run comparison audits locally.

### 6. Career Roadmap Generator
*   **6-Phase Vertical Timeline:** Guides candidates through Fundamentals, Core Skills, Advanced Skills, Portfolio Projects, Internships, and Job Preparation.
*   **Next Best Action Widget:** Flags the first incomplete milestone phase and calculates the exact score impact on ATS and Job Readiness metrics upon completion.

### 7. Company Placement Recommendation
*   **Tiers Assessment:** Evaluates fit for Tier 1 (TCS, Infosys, Capgemini, etc.) and Tier 2 (Accenture, IBM, Deloitte) organizations.
*   **Eligibility Formula:** Weights Skill Match (40%), ATS Match (30%), and Job Readiness Match (30%).
*   **Target-Next Insights:** Displays missing requirements and step-by-step suggestions to cross eligibility thresholds.

### 8. Personal Prep Interview Dashboard
*   **Resume-Aware Questions:** personalizes HR behavioral templates dynamically using the candidate's name, college, major projects, and experiences.
*   **Technical & Project Cards:** Generates difficulty badges (Easy, Medium, Hard) and technical questions mapped to the active career role and projects.
*   **Collapsible Answers:** Hides guideline lists and expert tips behind self-test accordions to promote retrieval practice.

### 9. State Persistence & Auto-Save
*   **Local Caching:** Auto-saves the builder form, active design theme, and selected career path into browser `localStorage` on modifications.
*   **Startup Recovery:** Restores session states synchronously on application startup.
*   **Safe Fallbacks:** Encloses data reads in robust parse blocks to isolate and clear corrupted keys without throwing runtime errors.
*   **Reset Operations:** Provides a double-confirmed glassmorphism warning dialog to restore templates cleanly.

---

## 🛠️ Tech Stack
*   **Language:** TypeScript (Strict Compilation Mode)
*   **Library:** React 19 (Component-driven design, state hooks, dynamic import lazy loading)
*   **Styling:** Vanilla CSS (HSL styling tokens, premium transitions, custom layouts, media print overlays)
*   **Icons:** Lucide React (Sleek vector layouts)
*   **Canvas Export:** html2canvas (Rasterizes browser DOM node trees)
*   **PDF Compiler:** jsPDF (Assembles multi-page documents)
*   **Bundling/Compiler:** Vite 8 + Rolldown client bundler

---

## 📂 Folder Structure
The repository is split into frontend and backend directories, with the primary application residing in the React frontend:

```
careercompass-ai/
├── backend/                  # API and future backend services
│   ├── server.js             # Basic mock express layout
│   ├── services.js           # Placement data mocks
│   └── models.js             # User schematics
│
└── frontend/                 # Vite + React Client Suite
    ├── dist/                 # Production compiled assets folder
    ├── public/               # Static icons and assets
    ├── src/
    │   ├── components/       # Shared structural elements
    │   │   ├── Navbar.tsx    # Header tab button bar with scoring badges
    │   │   ├── ResumePreview.tsx # Styles and templates for CV layouts
    │   │   └── ThemeSwitcher.tsx # Color theme presetter toggle widget
    │   │
    │   ├── data/             # Static libraries and dictionary mocks
    │   │   ├── appData.ts    # Initial template resume builder details
    │   │   ├── companyDb.ts  # Placement targets and eligibility metrics
    │   │   ├── questionBank.ts # Behavioral and role technical questions database
    │   │   └── roleLibrary.ts # Predefined roadmap skills configurations
    │   │
    │   ├── pages/            # Analytical dashboard tab views
    │   │   ├── ATSAnalyzer.tsx # Parser score checks page
    │   │   ├── CareerRoadmap.tsx # 6-phase milestones timeline
    │   │   ├── CompanyRecommendation.tsx # Tier matches and suggestion lists
    │   │   ├── Dashboard.tsx # Unified main career hub & Job Readiness gauge
    │   │   ├── InterviewPreparation.tsx # Tailored behavioral & technical prep
    │   │   ├── ResumeBuilder.tsx # Core inputs builder and export toolbar
    │   │   └── SkillGapAnalyzer.tsx # Role compatibility & parser page
    │   │
    │   ├── types/            # TypeScript schema configurations
    │   │   └── types.ts      # Profile type interfaces
    │   │
    │   ├── utils/            # Modular scoring algorithms & export helpers
    │   │   ├── analysis/     # Decoupled scoring utilities
    │   │   │   ├── atsAnalysis.ts
    │   │   │   ├── companyAnalysis.ts
    │   │   │   ├── gapAnalysis.ts
    │   │   │   ├── interviewAnalysis.ts
    │   │   │   ├── readinessAnalysis.ts
    │   │   │   └── roadmapAnalysis.ts
    │   │   │
    │   │   └── resumeUtils.ts # PDF canvas exports and window print triggers
    │   │
    │   ├── App.tsx           # Global state control, navigation, & auto-saving
    │   ├── index.css         # Global design variables, layout classes, & animations
    │   └── main.tsx          # Render injection point
    │
    ├── package.json          # Production dependencies
    ├── tsconfig.json         # Strict TypeScript compiler configurations
    └── vite.config.ts        # Bundler configuration file
```

---

## 🚀 Installation Guide

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18.0.0 or higher recommended).

### Steps
1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/your-username/careercompass-ai.git
    cd careercompass-ai
    ```

2.  **Navigate to the Frontend Directory:**
    ```bash
    cd frontend
    ```

3.  **Install Dependencies:**
    ```bash
    npm install
    ```

4.  **Start the Local Development Server:**
    ```bash
    npm run dev
    ```

5.  **Access the Suite:**
    Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 💡 Usage Guide

### Step 1: Input Your Professional Profile
Go to the **Builder** tab. Fill out your details or utilize the pre-populated professional template. Edits immediately propagate to the live preview card on the right.

### Step 2: Optimize ATS Compliance
Click the **ATS** tab to see your resume parser compliance scorecard. Modify fields in the builder to resolve outstanding suggestions (e.g. adding missing contact links or expanding description details) to raise your score.

### Step 3: Run Career Match & Gap Audits
Select the **Skill Gap** tab. Explore the match gauges across the 9 pre-defined roles. To test a specific job posting, toggle to **Custom Job Description** and paste the text to extract target skills dynamically.

### Step 4: Follow the Career Roadmap
Select the **Roadmap** tab. Review the 6-phase milestones. Follow the **Next Best Action** callout to identify the highest-impact learning skill or portfolio item needed to progress.

### Step 5: Study Personalized Interview Q&As
Select the **Interview Prep** tab. Filter questions by behavioral focus, technical categories, or project structures. Review the expert STAR-method response guidelines and interviewer tips to prepare for placement.

### Step 6: Export Your Resume
Go back to the **Builder** tab. Click **Download PDF** to export a clean, multi-page vector-raster PDF document, or click **Print Resume** to launch your native OS print manager.

---

## 📸 Screenshots Section

Here is a preview of the premium dashboard pages:

```
+-----------------------------------------------------------------------------------+
|  [Brand Icon] CareerCompass AI                                                    |
|  [Builder]  [ATS (88%)]  [Dashboard (82%)]  [Skill Gap]  [Roadmap]  [Prep]        |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|  +-----------------------------+       +---------------------------------------+  |
|  |  ATS Parser scorecard       |       |  Job Readiness Index                  |  |
|  |  +-----------------------+  |       |  +---------------------------------+  |  |
|  |  |      88% GOOD         |  |       |  |          82% Nearly Ready       |  |  |
|  |  +-----------------------+  |       |  +---------------------------------+  |  |
|  |  Strengths Checklist:       |       |  Weighted Breakdowns:                 |  |  |
|  |  [x] Full Contact Info      |       |  - ATS Score: 35.2 / 40 pts           |  |  |
|  |  [x] Technical Skills Count |       |  - Technical Skills: 12 / 20 pts      |  |  |
|  |  Suggestions:               |       |  - Project Density: 10 / 15 pts       |  |  |
|  |  [!] Add Certification      |       |  - Experience Details: 15 / 15 pts    |  |  |
|  +-----------------------------+       +---------------------------------------+  |
|                                                                                   |
+-----------------------------------------------------------------------------------+
```

---

## 🔮 Future Scope
*   **Multi-Resume Profile Management:** Support saving and toggling multiple resume profiles (e.g., matching different industry roles) inside client storage.
*   **Export Formats:** Extend exports to include docx (MS Word) and raw JSON resume format.
*   **WebAssembly OCR Parser:** Implement a client-side WebAssembly parser to scan and import existing PDF documents directly into the builder.
*   **Semantic Local Search:** Integrate lightweight on-device vector models (like WebGPU-based transformers) to run sophisticated semantic matching without sending data to servers.

---

## 👥 Contributors
*   **Antigravity** — Lead AI Architect & Full-Stack Developer (Google DeepMind Team)
*   **The Project Community** — For testing themes, contrast ratios, and canvas splits.

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
