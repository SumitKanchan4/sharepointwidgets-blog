---
name: "SecurePhotos"
tagline: "An offline-first, privacy-preserving desktop photo manager with local AI search, face clustering, and an encrypted vault—built to run portably on CPU or GPU."
status: "Live"
pricing: "Free / Open Source"
featured: true
order: 1
repoUrl: "https://github.com/SumitKanchan4/SecurePhotos"
coverImage: "https://raw.githubusercontent.com/SumitKanchan4/SecurePhotos/master/docs/images/screenshot-photos.jpg"
gallery:
  - src: "https://raw.githubusercontent.com/SumitKanchan4/SecurePhotos/master/docs/images/screenshot-people.jpg"
    alt: "SecurePhotos People view showing local face clustering and naming"
  - src: "https://raw.githubusercontent.com/SumitKanchan4/SecurePhotos/master/docs/images/screenshot-stories.jpg"
    alt: "SecurePhotos Stories view with automated highlights and slideshows"
  - src: "https://raw.githubusercontent.com/SumitKanchan4/SecurePhotos/master/docs/images/screenshot-what-to-keep.jpg"
    alt: "SecurePhotos What to Keep view for reviewing duplicates and cleanup"
stack:
  - "Tauri (Rust)"
  - "React & TypeScript"
  - "Python FastAPI Engine"
  - "ONNX Runtime (CPU/GPU)"
  - "SQLite"
---

## Overview

**SecurePhotos** is a local-first desktop photo and video manager designed for people who want Google Photos–style organization without uploading personal memories to the cloud. It runs portably from an external drive and supports both CPU and GPU execution for local AI tasks.

## Key Capabilities

* **Offline AI Face Clustering & Recognition** — Groups faces locally with ONNX models, including group checks, person merge tools, and name autocomplete without sending biometric data to external servers.
* **Encrypted Private Vault** — Protects sensitive photos and videos behind an encrypted vault with setup wizard, auto-lock, and emergency recovery flows.
* **Old Photo Restoration & Enhancement** — Includes local pipelines for scratch repair, face sharpening, super-resolution, and before/after comparisons.
* **Smart Cleanup ("What to Keep")** — Detects duplicates, low-focus shots, and video leftovers to help reclaim disk space safely.
* **Stories & Collages** — Automatically plans highlights, builds custom collages, and plays slideshows with bundled background music.
* **Portable Multi-Computer Support** — Tracks external drives by volume so you can move your library between PCs without breaking relative paths.

## Architecture Snapshot

```text
[ Tauri Desktop Shell (Rust) ]
             │
   [ React + TypeScript UI ]
             │  (Local IPC + Auth Token)
  [ Python Engine (FastAPI) ]
      ├── SQLite Metadata & Search
      ├── ONNX Runtime (CPU / GPU)
      └── Encrypted Vault Storage
```

Built with a strict local-first boundary: the React frontend communicates only with the local Python engine over an authenticated IPC channel, keeping your media, thumbnails, and AI indexes strictly on your disk.