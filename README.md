# InfraVision

**In simple words:** InfraVision reads a long government project report and tells reviewers, in minutes, whether the report is complete, where it is weak, and how risky the project looks — instead of someone reading hundreds of pages by hand.

It was built for **MDoNER** (Ministry of Development of North Eastern Region) at **Smart India Hackathon 2025**, problem statement **25185**, by **Team Xplore** (I was the Team Leader).

## The problem it solves

Before a big infrastructure project (a road, a bridge, a water project) gets approved and funded, someone prepares a **Detailed Project Report (DPR)** — a long document explaining what will be built, what it will cost, how long it will take, and what could go wrong.

Reviewing these reports manually is slow and inconsistent:
- Important sections can be missing or incomplete, and nobody notices.
- Cost estimates may not be justified properly.
- Risks (delays, budget overruns, land or environment issues) are often hidden in dense text.
- Different reviewers judge the same report differently.

## What InfraVision does

Think of it as a **first-pass reviewer that never gets tired**:

1. **Upload** — The reviewer uploads the DPR as a PDF.
2. **Read** — OCR (optical character recognition) extracts the text from the PDF, even from scanned pages, so the system can actually "read" the document.
3. **Check** — The system checks the report for completeness and quality: are the expected sections present, is the information consistent, what is missing or weak?
4. **Predict risk** — A machine-learning model classifies how risky the project looks based on what the report contains.
5. **Show** — Results appear on an analytics dashboard with charts, so a human reviewer can see the quality score, the gaps, and the risk level at a glance and then make the final decision.

The goal is not to replace the expert reviewer. It is to do the slow first reading for them, so they spend their time judging, not searching.

## Key features

- PDF upload and OCR text extraction (Tesseract) from scanned documents
- Completeness and quality assessment of project reports
- ML-based risk classification for proposed projects
- Analytics dashboard with charts (Recharts) for reviewers
- User accounts with secure login (JWT + bcrypt password hashing)
- Tender and DPR records stored and managed in MongoDB

## How it is built

| Part | Technology | What it does |
| --- | --- | --- |
| Frontend (`frontend/`) | React (Vite), Tailwind CSS, Recharts, Framer Motion | Upload screen, dashboard, charts |
| Backend (`api/`) | Node.js, Express, MongoDB (Mongoose), Multer, JWT | APIs, file upload, login, data storage |
| ML engine (`api/ml_engine/`) | Python, Tesseract OCR, machine learning | Reads documents, scores quality, predicts risk |

The Node.js backend talks to the Python ML engine using `python-shell`, so the web app and the AI parts work together as one system.

## Project structure

```text
InfraVision/
├── frontend/        # React app (Vite) — upload + dashboard UI
└── api/             # Express backend
    ├── controllers/ # OCR and tender logic
    ├── models/      # DPR, Tender, User (MongoDB models)
    ├── middleware/  # Auth and request handling
    └── ml_engine/   # Python OCR + ML risk engine
```

## Run it locally

```bash
# Backend
cd api
npm install
npm start

# Frontend (in a second terminal)
cd frontend
npm install
npm run dev
```

You will also need MongoDB running and a `.env` file in `api/` with your database connection and JWT secret. The Python ML engine dependencies are listed in `api/ml_engine/requirements.txt`.

## My role

Team Leader of Team Xplore at Smart India Hackathon 2025 — led the team building InfraVision for MDoNER's problem statement, from the idea and system design to the working prototype presented at the Grand Finale in Shillong.
