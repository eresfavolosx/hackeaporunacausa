# Hackea por una Causa — Civic Co-Creation & Youth Mentorship Hub

[![Live](https://img.shields.io/badge/site-hackea.novu.works-0f172a?style=flat-square)](https://hackea.novu.works)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Express-339933?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)

> *"How can we gather engineers, artists, and mentors into a shared digital commons to build life-changing civic prototypes with Puerto Rico's youth?"*

**Live Interactive Prototype:** **[hackea.novu.works](https://hackea.novu.works)** · [Explore on Novu Works](https://novu.works/#hackeaporunacausa)  
**Maker:** **Fabián Vélez Vicente** (`@eresfavolosx`)

---

## 🌍 The Concept
Born at the **Hackea por una Causa** civic hackathon in Puerto Rico, this project was created out of optimism and collective care. Community centers and Boys & Girls Clubs across the island needed an intuitive way to connect professionals, artists, and engineers with at-risk youth for hands-on mentorship. We asked: *what if finding and scheduling a mentorship session felt as inviting and effortless as joining a neighborhood creative studio?*

---

## ⚙️ The Technology
- **Full-Stack Interactive Scheduling Canvas:** Engineered with **React**, **Redux**, **Node.js / Express**, and **MongoDB** to coordinate mentor skills, youth curiosity tracks, and community center calendars in real time.
- **Disaster-Resilient Web Portal (`hackea.novu.works`):** Paired with a lightweight, zero-dependency bilingual showcase hosted on **Firebase Edge Hosting** that loads instantaneously even on constrained mobile connections.

---

## 🌱 The Impact
- Replaced fragmented phone trees and paper spreadsheets with a warm, transparent community hub—mobilizing mentors and student makers across Puerto Rico to learn, imagine, and build together.

---

## 🚀 Quick Start (Open-Source Experiment)

```bash
git clone https://github.com/eresfavolosx/hackeaporunacausa.git
cd hackeaporunacausa
npm install
npm start
```

### Verify the original prototype

The app in this fork is the React scheduling prototype. The separate [static demo](https://github.com/eresfavolosx/novuworks/tree/master/subdomains/hackea) has its own release path.

Use Node 22.15 or newer. Run `npm ci && npm test` in the root for the API, then repeat in `app/` for lint, route tests and the browser bundle. Tests use synthetic mentors and no database. For local use configure `MONGODB_URI`, run `npm start` in the root and run `npm start` in `app/` for the interface at `http://localhost:8080`.

Use synthetic data in the prototype. Both public mentor GET endpoints return display names and appointment date strings. Anyone with access to the API can read those fields. The profile and calendar show the first returned mentor, with no signed-in account selection.
