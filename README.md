# ScamShield

### Stay one step ahead of digital scams.

ScamShield is a scam detection prototype designed to help users identify potentially fraudulent messages, links and online activities before they become victims.

The idea is to make online safety simpler by turning suspicious content into understandable security warnings.

## Features

- **Scam Detection:** Analyze suspicious messages and links.
- **Threat Analysis:** Identify potential scam indicators.
- **Security Verdict:** Present understandable results to users.
- **User-Friendly Interface:** Simple dashboard for interacting with the system.

## Tech Stack

- **Frontend:** React.js, Vite, JavaScript
- **Backend:** Python, FastAPI
- **API:** REST APIs
- **Version Control:** Git & GitHub

## Project Structure

```text
ScamShield/
├── backend/
│   └── main.py
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/anujShenoy9/ScamShield.git
cd ScamShield
```

### 2. Start the backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in your terminal.

## Why I Built This

Online scams are becoming increasingly convincing. I wanted to explore how technology can help people recognize suspicious digital activity and make safer decisions.

Building ScamShield has been a practical learning experience in full-stack development, API integration and cybersecurity.

## Developer

**Anuj Shenoy**

AI & ML Student | Aspiring Software Developer

[GitHub](https://github.com/anujShenoy9)

---

*Built as a learning project. ScamShield is a prototype and should not be treated as a guarantee that a message or link is safe.*
