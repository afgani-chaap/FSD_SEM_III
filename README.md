# SDMS — Secure Digital Document Management System

> **Academic Demonstration System** — Built to demonstrate **SECURITY + INTELLIGENCE + TRUST + INTEROPERABILITY** for legal and investigation departments using synthetic data.

---

## 1. Overview & Problem Statement

Legal and investigation departments manage sensitive records (FIRs, charge sheets, witness statements, evidence records, forensic reports, investigation reports, legal notices, and court judgments) that are often fragmented across physical and siloed systems. SDMS provides a unified, encrypted, auditable, and intelligent document management layer.

### Key Features
- **Encrypted Document Vault**: AES-256-GCM encryption at rest with abstracted storage adapter (`local` filesystem by default, S3-compatible interface ready).
- **Tamper-Evident Integrity Ledger**: SHA-256 file hashing + append-only hash-chain ledger (`LOCAL_TAMPER_EVIDENT_LEDGER`) with a pluggable Hyperledger Fabric adapter interface.
- **Digital Signatures**: Ed25519 cryptographic signing and verification (development keypairs in `keys/`, clearly distinguished from legally recognized government PKI/eSign certificates).
- **OCR & AI Processing Pipeline**: 7-step non-destructive pipeline using `pdf-parse`, `mammoth` (DOCX), and `tesseract.js` (images), paired with a transparent rule-based classifier and metadata extractor (optional OpenAI LLM integration via `AI_MODE=openai`).
- **Smart Search**: Keyword search across OCR text, metadata, tags, and case numbers, plus semantic vector similarity search (local 64-dim vector + full-text fallback when external embeddings are unconfigured).
- **RBAC + ABAC Authorization**: Default-deny backend enforcement across 7 roles (`SUPER_ADMIN`, `POLICE_OFFICER`, `INVESTIGATOR`, `PROSECUTOR`, `JUDICIARY`, `FORENSIC_OFFICER`, `DEPARTMENT_ADMIN`), 4 confidentiality levels, department boundaries, and case assignments.
- **Version Control, Controlled Sharing, Case Management, Audit Logs & Analytics**: Full version preservation, expirable/revocable shares, append-only audit trail, notifications, Recharts analytics, and CSV export.

---

## 2. System Architecture

```mermaid
flowchart LR
    U[React + Vite + Tailwind UI] -->|HTTPS / JWT Bearer| API[Express.js REST API]
    API --> AUTH[RBAC / ABAC & Rate Limiter]
    API --> DOC[Document & Version Service]
    DOC --> CRYPTO[AES-256-GCM + SHA-256]
    CRYPTO --> STORE[(Encrypted Storage / S3 Adapter)]
    DOC --> OCR[Tesseract.js / PDF / DOCX Pipeline]
    OCR --> AI[Rule-Based / Optional LLM Classifier]
    DOC --> LEDGER[Hash-Chain Ledger / Fabric Adapter]
    DOC --> SIG[Ed25519 Signature Service]
    API --> DB[(PostgreSQL + Prisma ORM)]
```

---

## 3. Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, React Router, Axios, Lucide React, Recharts
- **Backend**: Node.js, Express.js, Prisma ORM, Zod, Multer, Helmet, CORS, Swagger/OpenAPI
- **Database**: PostgreSQL (with Docker Compose `pgvector/pgvector:pg16` or local PostgreSQL)
- **AI / OCR**: `tesseract.js`, `pdf-parse`, `mammoth`, rule-based NLP + optional OpenAI API

---

## 4. Database Setup & Running Locally

### Option A: Docker Compose (Recommended when Docker is installed)
```bash
docker-compose up --build
```

### Option B: Local Development
1. **Configure Environment**:
   Copy `.env.example` to `server/.env` and set `DATABASE_URL` and secrets.
2. **Start PostgreSQL**:
   If PostgreSQL is not installed system-wide, start the included local PostgreSQL helper:
   ```bash
   cd server
   node scripts/start-local-pg.js
   ```
3. **Run Migrations & Seed Data**:
   ```bash
   cd server
   npx prisma generate
   npx prisma migrate deploy
   npm run prisma:seed
   ```
4. **Start Backend API**:
   ```bash
   cd server
   npm start
   ```
   API runs at `http://localhost:5000` (Swagger UI at `http://localhost:5000/api/docs`).
5. **Start Frontend**:
   ```bash
   cd client
   npm run dev
   ```
   Frontend runs at `http://localhost:5173`.

---

## 5. Demo Login Credentials (Synthetic Data Only)

Password for all demo accounts: **`SdmsDemo@2026`**

| Role | Email |
| :--- | :--- |
| Super Admin | `admin@sdms.demo` |
| Police Officer | `officer@sdms.demo` |
| Investigator | `investigator@sdms.demo` |
| Forensic Officer | `forensic@sdms.demo` |
| Prosecutor | `prosecutor@sdms.demo` |
| Judiciary | `judge@sdms.demo` |
| Department Admin | `deptadmin@sdms.demo` |

---

## 6. Running Tests

```bash
cd server
npm test
```

---

## 7. Known Limitations & Simulated Integrations

- **Hyperledger Fabric**: Implemented via `HyperledgerFabricAdapterStub` interface; currently uses `LocalTamperEvidentLedgerAdapter` (SHA-256 hash-chain in PostgreSQL) for academic demonstration.
- **Government PKI / eSign**: Digital signatures use local Ed25519 development keys (`keys/`), not legally binding government-issued certificates.
- **External AI / pgvector**: Defaults to transparent local rule-based classification and 64-dim local vector similarity fallback unless `AI_MODE=openai` and `OPENAI_API_KEY` are configured.
- **MFA**: Database schema includes `mfaEnabled` and `mfaSecret` fields ready for TOTP enrollment.
