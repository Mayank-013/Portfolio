# Mayank Portfolio Content Remap — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remap all user-facing Armory agency copy to Mayank Maurya’s personal portfolio (hybrid AI-minded DevOps / platform engineer) without changing UI, layout, or motion.

**Architecture:** Copy-and-data-only edits across existing React sections. Keep component structure, classNames (including `container-armory`), and media paths until replacement assets arrive. Brand mark = `Mayank`; CTAs = email + LinkedIn. Spec: `docs/superpowers/specs/2026-07-13-mayank-portfolio-content-design.md`.

**Tech Stack:** Vite + React 19 + TypeScript + existing section components. Verification = `rg` for leftover agency strings + `npm run build`.

**Constants (use everywhere):**
- Email: `mailto:mayankmaurya013@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/mayank-maurya-b52710152` (normalize from provided `http://`)
- Brand: `Mayank` / `mayank`

---

## File map

| File | Responsibility |
|---|---|
| `index.html` | Title + meta description |
| `src/components/MinimalMenu.tsx` | Nav brand, headline, links, CTAs |
| `src/components/Hero.tsx` | Categories, trusted row, H1, subcopy, buttons |
| `src/components/NeuralEnginesSection.tsx` | Stack narrative + pills |
| `src/components/ServicesAndStatsSection.tsx` | Four strengths + stats + video labels |
| `src/components/projects/projectData.ts` | Three selected projects |
| `src/components/projects/ProjectsSection.tsx` | Selected Work intro |
| `src/components/projects/ProjectDetailOverlay.tsx` | Overlay brand + quote/meta |
| `src/components/MarqueeBand.tsx` | Skill ticker |
| `src/components/Services.tsx` | Secondary services copy |
| `src/components/Stats.tsx` | Stats labels |
| `src/components/WorkflowBuilder.tsx` | Workflow narrative + node labels |
| `src/components/ProductStats.tsx` | Product/ops copy |
| `src/components/RiveMotionSection.tsx` | Section title/body |
| `src/components/Approach.tsx` | Approach steps |
| `src/components/FeatureTabs.tsx` | Tab labels/bodies |
| `src/components/Integrations.tsx` | Tool names |
| `src/components/Testimonials.tsx` | Outcome notes (no fake execs) |
| `src/components/Articles.tsx` | Paper / thesis / project notes |
| `src/components/FAQ.tsx` | Hiring FAQ |
| `src/components/FinalCTA.tsx` | CTA + Footer |
| `src/components/VideoFeatureSection.tsx` | Labels only if agency-branded |

Do **not** rename CSS utility `container-armory`. Do **not** change layout/motion.

---

### Task 1: Document head + menu + hero + final CTA/footer

**Files:**
- Modify: `index.html`
- Modify: `src/components/MinimalMenu.tsx`
- Modify: `src/components/Hero.tsx`
- Modify: `src/components/FinalCTA.tsx`

- [ ] **Step 1: Update `index.html`**

```html
<title>Mayank Maurya — AI-minded DevOps & Platform Engineer</title>
<meta name="description" content="DevOps / platform engineer building CI/CD, cloud infrastructure, and AI/LLM systems. Los Angeles · Open to relocation." />
```

- [ ] **Step 2: Update MinimalMenu constants and link labels**

Set:
- `BRAND_YEAR = 'Mayank · 2026'`
- `HEADLINE = 'AI-minded DevOps and platform engineering for reliable, observable systems.'`
- `ADDRESS = 'LOS ANGELES, CA · OPEN TO RELOCATION'`
- Brand text `mayank`
- Quick links → Home `#hero`, Work `#case-studies`, Experience `#services-grid`, Stack `#neural-engines`, Writing `#articles`, Contact `#final-cta`
- Primary CTA → Email mailto; secondary → LinkedIn https URL
- Remove or retarget any `hello@armory.ai` / Armory book-a-call copy

- [ ] **Step 3: Update Hero**

```ts
const CATEGORIES = ['CI/CD & Build', 'Cloud & Kubernetes', 'AI / LLM Infra', 'Observability']
const TRUSTED = ['DriveYo', 'Nitara', 'CSULB', 'AWS Certified']
```

H1 keep two-line structure, e.g. `Build reliable` / `systems with AI` (AI muted span intact).  
Subcopy: first-person 3+ years DevOps + AI/LLM workflow summary.  
Buttons: `Email Me` → mailto; `View Work` → `#case-studies`.

- [ ] **Step 4: Update FinalCTA + Footer**

CTA eyebrow: `Get in touch`  
H2: `Let's build reliable systems.` (or muted span variant fitting layout)  
Body: availability / hybrid positioning one-liner.  
Buttons: Email Me · LinkedIn.  
Footer brand Mayank; links match menu; contact email + LinkedIn; drop fake agency legal if needed → point Terms/Privacy to `#faq` or remove.

- [ ] **Step 5: Verify**

Run: `rg -n -i "armory|hello@armory" index.html src/components/MinimalMenu.tsx src/components/Hero.tsx src/components/FinalCTA.tsx`  
Expected: no matches (except possibly `container-armory` class — allowed).

- [ ] **Step 6: Commit** (only if user requested commits; otherwise skip)

```bash
git add index.html src/components/MinimalMenu.tsx src/components/Hero.tsx src/components/FinalCTA.tsx
git commit -m "$(cat <<'EOF'
refactor: remap hero, menu, and CTA copy to Mayank portfolio

EOF
)"
```

---

### Task 2: Stack + services/stats + marquee + integrations

**Files:**
- Modify: `src/components/NeuralEnginesSection.tsx`
- Modify: `src/components/ServicesAndStatsSection.tsx`
- Modify: `src/components/MarqueeBand.tsx`
- Modify: `src/components/Integrations.tsx`
- Modify: `src/components/Services.tsx`
- Modify: `src/components/Stats.tsx`
- Modify: `src/components/VideoFeatureSection.tsx` (labels only)

- [ ] **Step 1: NeuralEnginesSection**

Pills: `{ label: 'AWS', mark: 'A' }, { label: 'GCP', mark: 'G' }, { label: 'Kubernetes', mark: 'K' }, { label: 'vLLM', mark: 'V' }`  
Paragraph: first-person stack / CI+cloud+LLM serving.  
Support + drag hint: de-agency; keep interaction hint if UI needs it.

- [ ] **Step 2: ServicesAndStatsSection cards + STATS**

Cards titles/bodies:
1. Secure by default — IAM, TLS, policy gates, secrets  
2. AI in the loop — LLM tools in CI, RAG, guarded agents  
3. Cloud & scale — AWS/GCP, K8s, Terraform  
4. Data & pipelines — vector stores, logs/metrics → intel  

STATS values/labels from resume: `93` + `%` MTTR reduction; `1000` + `+` daily deploys; `99.8` + `%` uptime; `40` + `%` detection/cost improvement (one clear description each).

- [ ] **Step 3: MarqueeBand LINE**

Skill ticker string including: Python · Bash · Go · Jenkins · GitHub Actions · Docker · Kubernetes · AWS · GCP · Terraform · Prometheus · Grafana · vLLM · Triton · Argo CD · Ansible · …

- [ ] **Step 4: Integrations + Services + Stats**

Align tool list and secondary services/stats copy with Task 2 strengths; first person; no “our agency.”

- [ ] **Step 5: VideoFeatureSection**

If labels say Armory/PLAY for agency product, reword to portfolio-neutral (`Project walkthrough`, etc.). Keep video src.

- [ ] **Step 6: Verify**

Run: `rg -n -i "armory|our team|enterprise agents" src/components/NeuralEnginesSection.tsx src/components/ServicesAndStatsSection.tsx src/components/MarqueeBand.tsx src/components/Integrations.tsx src/components/Services.tsx src/components/Stats.tsx`  
Expected: clean of agency voice.

---

### Task 3: Selected work (projects)

**Files:**
- Modify: `src/components/projects/projectData.ts`
- Modify: `src/components/projects/ProjectsSection.tsx`
- Modify: `src/components/projects/ProjectDetailOverlay.tsx`

- [ ] **Step 1: Replace PROJECTS array**

Three entries:
1. `zk-rag` — Zero-Knowledge RAG — FastAPI, Next.js, Qdrant, OPA — stats from resume (50K+ chunks, sub-200ms, etc.)  
2. `stereo-sr` — Stereo-Aware VR Super-Resolution — PyTorch/CUDA — 4× / 48 FPS  
3. `guarded-sre` — GuardedSRE — K8s policy-gated incident copilot  

Keep `palette` / `accent` structure; retune colors if desired but not required. Year: `//2025`–`//2026` as fits.

- [ ] **Step 2: ProjectsSection intro**

Eyebrow: `Selected Work`  
H2: e.g. `Systems I've shipped`  
Body: personal projects proving hybrid DevOps + AI infra (not “we partner with industry leaders”).

- [ ] **Step 3: ProjectDetailOverlay**

Replace `↯ armory` → `↯ mayank`.  
Replace fake Anthem quote with project-outcome / first-person note tied to `project`.  
Meta fields: stack-relevant INDUSTRY/TIMELINE/PLATFORM/LINK (GitHub or `#` until URLs exist).

- [ ] **Step 4: Verify**

Run: `rg -n -i "armory|cigna|aetna|anthem|marcus thorne" src/components/projects`  
Expected: no matches.

---

### Task 4: Mid-page proof sections

**Files:**
- Modify: `src/components/WorkflowBuilder.tsx`
- Modify: `src/components/ProductStats.tsx`
- Modify: `src/components/RiveMotionSection.tsx`
- Modify: `src/components/Approach.tsx`
- Modify: `src/components/FeatureTabs.tsx`

- [ ] **Step 1: WorkflowBuilder**

Headline/body → how you design automation.  
Nodes/labels → Alert · Policy · Diagnose · Remediate · Verify (or equivalent fitting existing node count).  
No layout change.

- [ ] **Step 2: ProductStats + RiveMotionSection**

Retitle to ops/reliability / interactive systems craft; remove Armory product claims.

- [ ] **Step 3: Approach**

Four steps: Observe & measure → Automate the path → Gate risky actions → Verify & document.

- [ ] **Step 4: FeatureTabs**

Tabs: Build systems · Kubernetes / SRE · LLM inference · Developer tooling — bodies from resume skills.

- [ ] **Step 5: Verify**

Run: `rg -n -i "armory|no complex coding|neural agents" src/components/WorkflowBuilder.tsx src/components/ProductStats.tsx src/components/RiveMotionSection.tsx src/components/Approach.tsx src/components/FeatureTabs.tsx`  
Expected: clean.

---

### Task 5: Articles, FAQ, testimonials

**Files:**
- Modify: `src/components/Articles.tsx`
- Modify: `src/components/FAQ.tsx`
- Modify: `src/components/Testimonials.tsx`

- [ ] **Step 1: Articles**

1. SEET 2025 paper — Women’s Role in Software Engineering (Springer CCIS)  
2. Thesis — Unknown Unknowns in Language Models  
3. Optional: GuardedSRE project note  

Keep card layout; update titles, excerpts, dates; images can stay stock until replaced.

- [ ] **Step 2: FAQ**

Replace all Q&As with hiring FAQ per spec §4.17 (specialty, work auth, start ~June 2027, hybrid focus, stack, projects, contact).

- [ ] **Step 3: Testimonials**

Remove fabricated named executives. Use 3–4 **outcome notes** attributed as `Outcome` / role-neutral (MTTR, deploys, uptime, cost) — first person or impersonal results. Never invent “Head of AI, Client.”

- [ ] **Step 4: Verify**

Run: `rg -n -i "armory|what is the armory|pre-built agents" src/components/Articles.tsx src/components/FAQ.tsx src/components/Testimonials.tsx`  
Expected: clean.

---

### Task 6: Site-wide leftover sweep + build

**Files:** all under `src/` + `index.html`

- [ ] **Step 1: Grep sweep**

Run:
```bash
rg -n -i "armory|hello@armory|request demo|industry leaders|marcus thorne|cigna|aetna|anthem|unitedhealthcare|cvs pharmacy" src index.html
```
Expected: only allowed hits (`container-armory`, maybe asset filenames). Fix any remaining user-facing strings.

- [ ] **Step 2: Build**

Run: `npm run build`  
Expected: success, no TS errors.

- [ ] **Step 3: Smoke checklist (manual)**

- Hero shows Mayank positioning + Email / View Work  
- Menu brand `mayank`  
- Projects are RAG / VR SR / GuardedSRE  
- FAQ answers hiring questions  
- Footer email + LinkedIn work  

- [ ] **Step 4: Commit** (only if user requested)

```bash
git add -A
git commit -m "$(cat <<'EOF'
refactor: finish Mayank portfolio content remap

EOF
)"
```

---

## Spec coverage checklist

| Spec section | Task |
|---|---|
| §3 Global replacements | 1, 6 |
| §4.1 Menu | 1 |
| §4.2 Hero | 1 |
| §4.3 Neural | 2 |
| §4.4 Services+stats | 2 |
| §4.5 Projects | 3 |
| §4.6 Marquee | 2 |
| §4.7–4.8 Services/Stats | 2 |
| §4.9–4.13 Workflow→Tabs | 4 |
| §4.14 Integrations | 2 |
| §4.15–4.17 Testimonials/Articles/FAQ | 5 |
| §4.18 CTA/Footer | 1 |
| §5 Media keep | All (no forced asset swaps) |
| §6 Out of scope | Honored |

## Notes for implementers

- Prefer first person (“I”) over fake agency “we.”  
- Do not invent employer testimonials.  
- Videos/images stay until user provides replacements.  
- Skip git commits unless the user explicitly asks.
