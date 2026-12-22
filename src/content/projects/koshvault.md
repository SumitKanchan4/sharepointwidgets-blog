---
name: "KoshVault"
tagline: "An offline-first, privacy-preserving personal finance vault and on-device SLM AI for Android—local SMS/email ingestion, mutual fund CAS sync, and encrypted ledger."
status: "Beta"
pricing: "In Active Development"
featured: true
order: 2
coverImage: "/images/projects/koshvault-teaser.jpg"
stack:
  - "Kotlin & Jetpack Compose"
  - "On-Device SLM (Llama / GGML)"
  - "Room & SQLite (Encrypted)"
  - "Android SMS & Email Ingestion"
  - "Local Financial Lexer & Parser"
---

## Overview

**KoshVault** is an offline-first, privacy-preserving personal finance aggregator and wealth tracker for Android. Named after *Kosh* (treasury), it operates entirely on-device with zero cloud synchronization, processing bank SMS alerts, email notifications, and mutual fund statements directly inside an encrypted local vault.

## Current Development Status

KoshVault is currently in **active beta development** in a private repository. It is designed from the ground up to address the privacy gap in financial aggregators—giving users automatic transaction tracking without uploading sensitive bank feeds, statements, or balances to third-party servers.

## Key Architecture & Features

### 1. On-Device SLM AI (Small Language Models)
* **Local Llama Inference** — Integrates on-device model execution via GGML/Llama-Android, running lightweight quantized LLMs on mobile NPU/CPU.
* **On-Device Categorization & Reasoning** — Understands complex transaction descriptions, anomalous spending, and provides second-opinion budget feedback without cloud API overhead.
* **Budget & Spend Cadence** — Analyzes pulse signals, recurring bills, and spending velocity locally.

### 2. Multi-Channel Local Ingestion
* **Indian Bank SMS Ingestion** — High-accuracy rule and lexer engine for UPI, debit, credit, NetBanking, and credit card alerts across major financial institutions.
* **Email Statement & CAS Sync** — Secure local IMAP and Gmail parser supporting Mutual Fund CAS (Consolidated Account Statements), EPF, and loan alerts.
* **Local Ingestion Pipeline**:
  ```text
  [ Incoming SMS / Email ] ──> [ Financial Lexer & Parser ] ──> [ On-Device SLM Classifier ] ──> [ Encrypted SQLite ]
  ```

### 3. Wealth & Asset Management
* **Comprehensive Portfolio Tracking** — Tracks mutual funds, stocks, deposits, EPF/PPF, gold, real estate, and liabilities.
* **Automated SIP & Bill Reconciliation** — Matches recurring commitments, card cycles, and auto-debit payments against incoming ledger transactions.
* **Loan Schedule Calculator** — Calculates EMIs, prepayments, rate changes, and dual-loan schedules.

### 4. Hardened On-Device Privacy
* **Cryptographic Vault Storage** — SQLCipher encrypted Room database utilizing Android Keystore and biometric auth.
* **Zero Cloud Dependence** — Runs entirely without external network dependencies, ensuring your net worth and cash flows never leave your phone.