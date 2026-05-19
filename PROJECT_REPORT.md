# Fundraising Web Application — Project Report

**Title Page**

- Project: Fundraising Web Application
- Stack: Django (DRF) + React + SQLite/MySQL (dev: SQLite) + TailwindCSS
- Author: Tayyab (or project team)
- Date: May 19, 2026

---

## Abstract / Introduction

This project is a full-stack fundraising web application that enables users to create campaigns, donate (fiat & crypto), upload payment proofs, comment, and manage profiles. The backend is implemented with Django and Django REST Framework, offering JWT-based authentication. The frontend is a responsive React SPA styled with TailwindCSS. The goal is to demonstrate a production-like architecture with modern web patterns and integrations (MetaMask / ethers for crypto payments).

---

## Features Overview

- User authentication and authorization (JWT)
- Campaign CRUD (create, read, update, delete)
- Donation recording (fiat: upload proof; crypto: MetaMask integration)
- Commenting on campaigns
- User profile and donation history
- Admin views for moderation
- Responsive UI and polished editorial-themed design

---

## Tools & Technologies

- Backend: Django 4.x, Django REST Framework, SimpleJWT
- Frontend: React 18, React Router v6, Axios
- Styling: TailwindCSS, custom global utilities
- Database: MySQL (production target) / SQLite (development on Windows)
- Crypto: ethers.js + MetaMask integration
- File uploads: Django `FileField` + multipart/form-data API
- Dev tools: Node.js, npm/yarn, virtualenv, Git

---

## App Architecture

A concise component diagram (Mermaid):

```mermaid
flowchart LR
  A[Browser / React SPA] -->|REST / JWT| B[Django REST API]
  B --> C[(Database) SQLite / MySQL]
  B --> D[(Media Storage) file system / cloud]
  A -->|MetaMask / ethers| E[Ethereum Provider]
  E -->|signed tx| B
  subgraph Frontend
    A
  end
  subgraph Backend
    B
  end
```

Architecture summary:
- The React SPA communicates with the Django API over HTTPS using JWT for authentication. Axios includes the `Authorization: Bearer <token>` header. Campaigns, donations, and comments are exposed via DRF ViewSets/endpoints.
- File uploads (bank transfer proofs) are posted as multipart/form-data to backend endpoints and stored in `MEDIA_ROOT`.
- Crypto payments are created on the client via MetaMask; transactions and minimal metadata are recorded on the backend for auditing.

---

## Screenshots (placeholders)

Replace these placeholders by copying screenshots into the project and naming them as suggested.

- Dashboard: `screenshots/dashboard.png`  
- Campaign list: `screenshots/campaigns.png`  
- Campaign detail & donate: `screenshots/campaign_detail.png`  
- Create campaign form: `screenshots/create_campaign.png`  

To include the images in this Markdown file, put the image files under `fundraising-app/screenshots/` and replace the placeholders below with actual links:

![Dashboard](screenshots/dashboard.png)

---

## Implementation Details

Backend (Django + DRF):
- Models: `Campaign`, `Donation`, `Comment`, `UserProfile`, `PaymentProof`, `CryptoTransaction`.
- Serializers: validate input, nested serializers for campaign details and donation history.
- Views: `ModelViewSet`s for campaigns and donations; custom endpoints for register/login returning JWT tokens.
- Auth: `djangorestframework-simplejwt` configured in `settings.py`.
- Migrations: managed with `makemigrations` / `migrate`.

Frontend (React + Tailwind):
- Project structure: `src/context/` (AuthContext, CampaignContext), `src/pages/` (Dashboard, Campaigns, CampaignDetail, CreateCampaign, Profile, Settings), `src/components/` (Header, Sidebar, CampaignCard).
- API: `src/services/api.js` with an Axios instance that attaches the JWT token and groups endpoints (authAPI, campaignAPI, paymentAPI).
- Styling: Tailwind with custom palette (`primary`, `accent`) and utilities such as `.card-glass` and `.btn-accent` for a premium editorial theme.
- MetaMask: client-side flow creates a signed transaction using `ethers.js` (with dynamic import fallback). After the user signs and broadcasts the transaction, the frontend posts transaction metadata to the backend for recording.
- File Upload: the donate-by-bank flow accepts a `File` and sends it as `FormData` to the backend `PaymentProof` endpoint.

Key files (examples):
- Backend: `fundraising_app/models.py`, `fundraising_app/serializers.py`, `fundraising_app/views.py`, `fundraising_project/settings.py`.
- Frontend: `src/context/AuthContext.js`, `src/services/api.js`, `src/pages/CampaignDetail.js`.

---

## Challenges Faced

- Windows compatibility for `mysqlclient` build: switched to `PyMySQL` during development and used `SQLite` locally.
- File uploads & media handling required `Pillow` for image fields — dependency awareness.
- Cross-origin requests: needed to configure `CORS_ALLOWED_ORIGINS` for frontend dev ports.
- Client-side handling of DRF `Decimal` fields (serialized as strings) — converted to numbers in the UI.
- MetaMask / ethers dynamic imports differ between bundlers — added robust fallbacks to detect `ethers` or `window.ethereum`.

---

## Conclusion

The fundraising web app demonstrates a practical full-stack architecture using Django REST Framework and React. It covers authentication, CRUD for campaigns, donation flows (fiat proof uploads and crypto via MetaMask), and a production-minded frontend built with TailwindCSS. The codebase is organized for maintainability, and the integrations provide a foundation to extend towards production (cloud storage for media, managed database, background verification of crypto transactions).

---

## References

- Django: https://www.djangoproject.com/
- Django REST Framework: https://www.django-rest-framework.org/
- Simple JWT: https://django-rest-framework-simplejwt.readthedocs.io/
- React: https://reactjs.org/
- Tailwind CSS: https://tailwindcss.com/
- Axios: https://axios-http.com/
- ethers.js: https://docs.ethers.org/
- MetaMask docs: https://docs.metamask.io/


---

Appendix: How to produce a PDF from this file (local):

1. Convert Markdown to PDF using `pandoc` (if installed):

```bash
pandoc PROJECT_REPORT.md -o PROJECT_REPORT.pdf --pdf-engine=xelatex
```

2. Or open in VS Code Markdown preview and export to PDF via a plugin.



