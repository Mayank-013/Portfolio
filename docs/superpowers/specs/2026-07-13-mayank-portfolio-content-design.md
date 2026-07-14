# Portfolio Content Remap — Mayank Maurya

**Date:** 2026-07-13  
**Status:** Approved direction (Approach 2) — awaiting user review of this written spec before implementation  
**Constraint:** No UI/UX/layout/motion changes. Copy + image/video sources only.

---

## 1. Positioning

| Field | Value |
|---|---|
| Brand mark | **Mayank** |
| Full name | Mayank Maurya |
| Positioning | Hybrid — AI-minded DevOps / platform engineer |
| Location | Los Angeles, CA |
| Work auth | Authorized to work in the U.S. · Open to relocation |
| Availability | Full-time from ~June 2027 (M.S. CSULB through Jan 2027) |
| Primary CTA | Email — `mailto:mayankmaurya013@gmail.com` |
| Secondary CTA | LinkedIn — `http://www.linkedin.com/in/mayank-maurya-b52710152` |
| Certifications | AWS Solutions Architect – Associate · Azure AZ-900 · GCP Fundamentals |

---

## 2. Narrative (DOM order unchanged)

1. **Intro** — who Mayank is  
2. **Stack** — tools & platforms  
3. **Experience / skills** — what he ships  
4. **Projects** — selected work proof  
5. **Proof** — metrics, systems thinking, approach  
6. **Contact** — hire / reach out  

---

## 3. Global replacements

| From | To |
|---|---|
| armory / Armory | Mayank (mark) / Mayank Maurya (full) |
| Agency “we/our team” | First person “I” (or neutral “work”) |
| hello@armory.ai | mayankmaurya013@gmail.com |
| Request Demo / Build A Workflow | Email Me / View Work (context-dependent) |
| Case Studies (agency clients) | Selected Work (personal projects) |
| `index.html` title/description | Portfolio SEO for Mayank |

Keep CSS class names like `container-armory` (implementation detail; not user-facing).

---

## 4. Section-by-section copy map

### 4.1 Menu (`MinimalMenu`)
- Brand: **mayank**
- Year line: `Mayank · 2026` (or `Portfolio 2026`)
- Headline: short positioning line — e.g. *AI-minded DevOps & platform engineering for reliable systems.*
- Address → Los Angeles, CA · Open to relocation
- Links: Home · Work · Experience · Stack · Writing · Contact (remap hrefs to existing anchors where possible)
- CTA buttons: Email · LinkedIn

### 4.2 Hero (`Hero`)
- Categories (4): e.g. `CI/CD & Build` · `Cloud & Kubernetes` · `AI / LLM Infra` · `Observability`
- Trusted row → employers / schools: `DriveYo` · `Nitara` · `CSULB` · `AWS Certified`
- H1: keep structure; reword to personal — e.g. *Build reliable* / *systems with* **AI** (or *Ship infrastructure* / *that scales with* **AI**)
- Subcopy: 1–2 lines from resume summary (DevOps + AI/LLM workflows, 3+ years)
- Primary button: **Email Me** → mailto  
- Secondary: **View Work** → `#case-studies` (or LinkedIn)

### 4.3 Neural / Stack (`NeuralEnginesSection`)
- Role: “Stack I build with”
- Pills: AWS · GCP · K8s · vLLM (marks A/G/K/V or similar)
- Body: first-person line on connecting CI/CD, cloud, and LLM serving — not “neural engines for clients”
- Support: latency, reliability, developer velocity
- Hint line: keep interaction hint if UI requires it; reword lightly if agency-y

### 4.4 Services + Stats (`ServicesAndStatsSection` + `VideoFeatureSection`)
**Four cards (same icons layout):**
1. Secure Guard → **Secure by default** — IAM, TLS, policy gates, secrets  
2. Agent Build → **AI in the loop** — LLM tools in CI, RAG, guarded agents  
3. Cloud Scale → **Cloud & scale** — AWS/GCP, K8s, Terraform, HPA  
4. Data Mining → **Data & pipelines** — vector stores, observability, intel from logs/metrics  

**Stats (use resume numbers):**
- 93% → MTTR reduction (rollback automation)  
- 1,000+ → daily deployments supported  
- 99.8% → uptime across production services (DriveYo)  
- 40% → incident detection / cost improvement (pick one clear label)

Video feature: keep media until user provides new video; change labels only (“2 Minutes Watch” → e.g. “Project walkthrough” when video ready).

### 4.5 Projects / Case studies (`projects/*`)
Label: **Selected Work** · Intro: proven systems, not client agency pitch.

| Slot | Project | Accent story |
|---|---|---|
| 1 | Zero-Knowledge RAG | Fail-closed RAG, OPA, Qdrant, sub-200ms retrieval, 50K+ chunks |
| 2 | Stereo VR Super-Resolution | PyTorch/CUDA, 4× upscale, 48 FPS stereo |
| 3 | GuardedSRE | Policy-gated K8s incident copilot (observe → plan → gate → act → verify) |

Overlay: brand **mayank**; quote/testimonial → reframe as project outcome voice or first-person project note (no fake “Head of AI, Anthem”).  
Stats per project: derive from resume bullets.  
**Videos:** placeholder / current assets until user drops files into `public/`.

### 4.6 Marquee (`MarqueeBand`)
Skill ticker: Python · Bash · Go · Jenkins · GitHub Actions · Docker · Kubernetes · AWS · GCP · Terraform · Prometheus · Grafana · vLLM · Triton · Argo CD · …

### 4.7 Services (`Services`)
Align with the four strengths above (shorter card copy, first person).

### 4.8 Stats (`Stats`)
Same numeric story as §4.4; city/night image can stay or swap later — copy only for now.

### 4.9 Workflow (`WorkflowBuilder`)
Reframe as how Mayank designs automation: triggers → checks → agent/tooling → deploy/rollback.  
Node labels: e.g. Alert · Policy · Diagnose · Remediate · Verify (still a visual canvas — no layout change).

### 4.10 Product stats (`ProductStats`)
“Operating metrics” / platform reliability framing — CI health, latency, uptime — tied to personal experience language.

### 4.11 Rive (`RiveMotionSection`)
Keep animation; retitle/body to portfolio-relevant (e.g. interactive systems / motion as craft), no Armory product claims.

### 4.12 Approach (`Approach`)
Steps mapped to how you work, e.g.:
1. Observe & measure  
2. Automate the boring path  
3. Gate risky actions  
4. Verify & document  

### 4.13 Feature tabs (`FeatureTabs`)
Tabs → focus areas: Build systems · Kubernetes/SRE · LLM inference · Developer tooling (copy only).

### 4.14 Integrations (`Integrations`)
Tech stack names (Jenkins, GitHub, AWS, GCP, Docker, K8s, Grafana, etc.) — treat as “tools I use.”

### 4.15 Testimonials (`Testimonials`)
No fabricated executives. Options (prefer A):  
**A.** Role-framed blurbs from resume outcomes (“Teams shipping 1,000+ deploys/day…”) attributed as *Outcome notes* / anonymous  
**B.** Short first-person “lessons” cards  
Do **not** invent named client quotes.

### 4.16 Articles (`Articles`)
1. SEET 2025 paper — Women’s Role in Software Engineering  
2. Thesis teaser — Unknown Unknowns in Language Models  
3. Project note — GuardedSRE or RAG (optional third)

### 4.17 FAQ (`FAQ`)
Hiring-oriented:
- What do you specialize in?  
- Work authorization / relocation?  
- When can you start? (~June 2027 full-time)  
- DevOps vs AI — which? (Hybrid answer)  
- Stack?  
- Open source / projects?  
- How to reach you?

### 4.18 Final CTA + Footer (`FinalCTA`)
- CTA: *Let’s build reliable systems* · Email Me · LinkedIn  
- Footer: Mayank · LA · Email · LinkedIn · Work · Writing · no fake legal pages required (Terms → FAQ or remove links to dead agency pages)

---

## 5. Media policy

| Asset | Action |
|---|---|
| Hero video / poster | Keep until replacements provided |
| Project videos | User will supply; wire paths when files land in `public/` |
| Picsum / stock images | Prefer neutral keep; swap only if clearly “Armory agency” branded |
| Rive files | Keep |

---

## 6. Out of scope

- Layout, typography scale, motion, component structure  
- New sections or removing sections  
- Real testimonial outreach  
- Backend / CMS  

---

## 7. Implementation order (after this spec is approved)

1. Global brand + `index.html` + menu + hero + CTA/footer  
2. Neural + services/stats + marquee + integrations  
3. Projects data + overlay copy  
4. Mid-page (workflow, approach, tabs, product stats, Rive labels)  
5. Articles + FAQ + testimonials policy  
6. Pass for leftover “Armory / we / agents as product” strings  

---

## 8. Open items (non-blocking)

- Prefer **GuardedSRE** vs **InferMax** for project slot 3? → Default **GuardedSRE** (stronger hybrid signal).  
- Exact hero H1 line — finalize during implementation to fit existing line breaks.  
- LinkedIn uses `http://` as provided; can normalize to `https://` in code.
