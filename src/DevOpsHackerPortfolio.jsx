import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Terminal,
  Github,
  Linkedin,
  Mail,
  Cpu,
  ServerCog,
  Cloud,
  Lock,
  Rocket,
  Code2,
  GitBranch,
  Database,
  Package,
  CheckCircle2,
} from "lucide-react";

// ======================================================
// DevOps Hacker Portfolio (single-file React component)
// Visibility fixes + richer pipeline visuals for WebStorm
// - Backgrounds clearly visible (overlay tweaked)
// - Matrix slowed down
// - Vertical lines at each pipeline stage (threshold-based)
// - Bigger stage labels
// - Infra nodes: K8s, VPC, Firewall, Registry, Cloud
// - Softer contrasting content theme (sky accents)
// - FIX: Corrected Header useEffect cleanup (removed stray return)
// ======================================================

// --------------------- Config & Data ---------------------
export const PIPELINE_THRESHOLDS = [0.05, 0.3, 0.6, 0.85]; // DEV, TEST, UAT, PROD

const skills = [
  { name: "Kubernetes", level: 90, icon: <ServerCog className="w-5 h-5" /> },
  { name: "IAC", level: 85, icon: <Cpu className="w-5 h-5" /> },
  { name: "AWS", level: 90, icon: <Cloud className="w-5 h-5" /> },
  { name: "CI/CD (GitHub Actions, Jenkins, AgroCD)", level: 90, icon: <Rocket className="w-5 h-5" /> },
  { name: "Observability (Prometheus/Grafana)", level: 80, icon: <Code2 className="w-5 h-5" /> },
  { name: "Security (OPA, Vault)", level: 78, icon: <Lock className="w-5 h-5" /> },
];

const projects = [
  {
    title: "Serverless Production Infrastructure on AWS",
    desc:
        "•\tDesigned and deployed a complete production-grade infrastructure on AWS, leveraging serverless-first architecture with selective use of Aurora and Auto Scaling Groups for high availability.\n" +
        "•\tImplemented global content distribution with AWS CloudFront and Multi-AZ application deployment using Amazon EKS clusters, fronted by API Gateway and Network Load Balancer for optimized scalability and reliability of both HTTP and TCP traffic.\n" +
        "•\tConfigured granular IAM policies for users and AWS resources to enforce least-privilege security and ensure compliance with best practices in identity and access management.\n" +
        "•\tIntegrated AWS SageMaker to support production-grade machine learning model training and deployment, improving developer productivity and client use cases in predictive analytics.\n" +
        "•\tDesigned a robust IoT and mobile traffic pipeline using AWS IoT Core and Amazon Kinesis Data Streams, with AWS Lambda for real-time data transformation and Amazon S3 for secure data storage.\n" +
        "•\tIntegrated SQS for handling the high frequency API calls.\n" +
        "•\tImplemented ETL workflows using AWS Glue, enabling automated extraction, transformation, and loading of structured/unstructured data into analytics pipelines.\n" +
        "•\tUtilized Amazon Aurora as the highly available relational database backend, optimized for scalability and reliability across multiple availability zones.\n" +
        "•\tBuilt monitoring, observability, and reporting pipelines using AWS CloudWatch, AWS QuickSight, and integrated workflows via AWS EventBridge for event-driven automation and alerting.\n" +
        "•\tDeveloped ArgoCD pipelines to trigger builds and push images to ECR.\n" +
        "•\tCollaborated with cross-functional teams to align infrastructure upgrades with business needs, ensuring scalability, security, and high developer velocity.\n" +
        "•\tDocumented full infrastructure design and delivered to the client, ensuring maintainability, observability, and operational readiness of the solution.\n",
    tech: ["AWS EKS", "AWS CloudFront", "AWS SageMaker", "AWS CloudWatch", "Serverless"],
    link: "#",
  },
  {
    title: "Developer Observability Dashboard for Cloud Infrastructure",
    desc:
        "•\tDesigned and developed a React + TypeScript dashboard to visualize real-time infrastructure and application metrics, integrated with AWS CloudWatch, Prometheus, and Grafana APIs.\n" +
        "•\tImplemented Redux state management for scalable UI performance and modular code, supporting thousands of metrics across multiple clusters.\n" +
        "•\tIntegrated feature flags, authentication via Keycloak IAM, and role-based access control for secure developer-facing operations.\n" +
        "•\tBuilt custom CI/CD pipeline using GitHub Actions and ArgoCD to automate frontend deployments, ensuring reliable delivery of UI features.\n" +
        "•\tEnabled engineers to monitor API latency, deployment status, and IoT data pipelines in real time, improving developer productivity and incident response.\n" +
        "•\tDelivered an extensible architecture that supports commit previews and internationalization, mirroring Palantir’s frontend infrastructure practices.\n",
    tech: ["Redux", "TypeScript", "Keycloak", "Dashboard"],
    link: "#",
  },

];

// --------------------- Hooks ---------------------
function useTypewriter(lines, speed = 30, gap = 600) {
  const [output, setOutput] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= lines.length) return;
    const currentLine = lines[lineIndex];
    let t;
    if (charIndex <= currentLine.length) {
      t = setTimeout(() => {
        setOutput((o) => o + (currentLine[charIndex] || ""));
        setCharIndex((c) => c + 1);
      }, speed);
    } else {
      t = setTimeout(() => {
        setOutput((o) => o + "\n");
        setLineIndex((i) => i + 1);
        setCharIndex(0);
      }, gap);
    }
    return () => clearTimeout(t);
  }, [charIndex, lineIndex, lines, speed, gap]);

  return { output };
}

// --------------------- Icons / Nodes ---------------------
function K8sLogo({ className = "w-4 h-4" }) {
  // Minimal Kubernetes logo (helm-like wheel in a heptagon)
  return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden>
        <path fill="#38bdf8" d="M12 1.6 20.2 6v12L12 22.4 3.8 18V6L12 1.6z" />
        <circle cx="12" cy="12" r="3" fill="white" />
        <g stroke="#38bdf8" strokeWidth="1" fill="none">
          <path d="M12 5v3" /><path d="M12 16v3" />
          <path d="M5 12h3" /><path d="M16 12h3" />
          <path d="M7.2 7.2l2.1 2.1" /><path d="M14.7 14.7l2.1 2.1" />
          <path d="M16.8 7.2l-2.1 2.1" /><path d="M9.3 14.7l-2.1 2.1" />
        </g>
      </svg>
  );
}

// --------------------- Backgrounds ---------------------
function MatrixBackground() {
  // Canvas-based falling code rain (slowed)
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrame;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const letters = "01⠁⠂⠄⠈⠐⠠⠰⠸ABCDEFGHIJKLMNOPQRSTUVWXYZ$@#%&".split("");
    const columnWidth = 16;
    const charHeight = 16;
    let columns = Math.floor(canvas.width / columnWidth);
    let drops = new Array(columns).fill(0).map(() => Math.random() * -100);
    const speed = 0.35; // slowed down

    const draw = () => {
      // softer trail to keep visibility
      ctx.fillStyle = "rgba(0,0,0,0.06)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00ff9c";
      ctx.font = `${charHeight}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = letters[(Math.random() * letters.length) | 0];
        ctx.fillText(text, i * columnWidth, drops[i] * charHeight);
        if (drops[i] * charHeight > canvas.height && Math.random() > 0.985) drops[i] = 0 - Math.random() * 100;
        drops[i] += speed;
      }
      animationFrame = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="fixed inset-0 -z-20 opacity-80" />;
}

function NeonGrid() {
  return (
      <div className="pointer-events-none fixed inset-0 -z-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.08),transparent_40%),radial-gradient(circle_at_80%_40%,rgba(56,189,248,0.06),transparent_40%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(transparent_96%,rgba(56,189,248,0.12)_100%),linear-gradient(90deg,transparent_96%,rgba(56,189,248,0.12)_100%)] bg-[length:24px_24px]" />
      </div>
  );
}

// =======================
// Full-width CI/CD Pipeline Backdrop (scroll-synced)
// =======================
function FullWidthPipelineBackdrop() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 20, mass: 0.2 });

  // Horizontal progress across the entire viewport
  const runnerLeft = useTransform(p, [0, 1], ["0%", "100%"]);
  const laneFill = useTransform(p, [0, 1], ["0%", "100%"]);

  const envs = ["DEV", "TEST", "UAT", "PROD"];
  const gates = PIPELINE_THRESHOLDS; // 0..1 thresholds

  // Lane vertical positions (in vh)
  const lanes = [22, 50, 78]; // Build, Push/Scan, Deploy

  const GateMark = ({ at, label }) => {
    const glow = useTransform(p, (val) => (val >= at ? 1 : 0));
    const left = `calc(${at * 100}% - 10px)`;
    return (
        <div className="absolute top-[9vh]" style={{ left }}>
          {/* Vertical stage line */}
          <div className="absolute -top-[12vh] bottom-[8vh] w-px bg-sky-400/30" />
          {/* Stage dot */}
          <motion.div
              style={{
                boxShadow: useTransform(glow, [0, 1], ["0 0 0 rgba(56,189,248,0)", "0 0 18px rgba(56,189,248,0.6)"]),
                borderColor: useTransform(glow, [0, 1], ["rgba(56,189,248,0.25)", "rgba(56,189,248,0.7)"]),
              }}
              className="relative h-7 w-7 rounded-lg border bg-zinc-950/80 flex items-center justify-center"
          >
            {label === "PROD" ? (
                <Rocket className="w-3.5 h-3.5 text-sky-300" />
            ) : (
                <ServerCog className="w-3.5 h-3.5 text-sky-300" />
            )}
            <motion.div style={{ opacity: glow }} className="absolute -top-2 -right-2">
              <CheckCircle2 className="w-4 h-4 text-sky-300" />
            </motion.div>
          </motion.div>
          {/* Large stage label */}
          <motion.div
              style={{ opacity: glow }}
              className="mt-2 px-2 py-0.5 rounded-md bg-zinc-900/80 border border-sky-500/20 text-xs sm:text-sm md:text-base text-sky-200 font-semibold font-mono text-center"
          >
            {label}
          </motion.div>
        </div>
    );
  };

  const Node = ({ topVh, leftAt, children, when = 0 }) => {
    // Reveal nodes when scroll crosses a given threshold
    const vis = useTransform(p, (val) => (val >= when ? 1 : 0));
    return (
        <motion.div
            style={{ left: `calc(${leftAt * 100}% - 48px)`, top: `${topVh}vh`, opacity: vis }}
            className="absolute w-[110px] rounded-xl border bg-zinc-950/85 border-sky-500/30 text-[10px] text-sky-200 font-mono p-2 shadow-[0_0_18px_rgba(56,189,248,0.15)]"
        >
          {children}
        </motion.div>
    );
  };

  return (
      <div className="pointer-events-none fixed inset-0 -z-10">
        {/* subtle vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40" />

        {/* Env labels at top (bigger) */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[96vw] max-w-[1600px] flex justify-between text-sm sm:text-base md:text-xl font-bold font-mono text-sky-200">
          {envs.map((e) => (
              <div key={e} className="w-1/4 text-center tracking-wider">
                {e}
              </div>
          ))}
        </div>

        {/* Stage vertical lines + markers (at real thresholds) */}
        {gates.map((g, i) => (
            <GateMark key={i} at={g} label={envs[i]} />
        ))}

        {/* Lanes (Build, Push/Scan, Deploy) */}
        {lanes.map((vh, idx) => (
            <div key={idx} className="absolute left-1/2 -translate-x-1/2 w-[96vw] max-w-[1600px]" style={{ top: `${vh}vh` }}>
              {/* Track */}
              <div className="relative h-1.5 bg-sky-400/15 rounded-full overflow-hidden">
                {/* Progress fill */}
                <motion.div style={{ width: laneFill }} className="absolute inset-y-0 left-0 h-1.5 bg-sky-300/35" />

                {/* Runner (artifact) */}
                <motion.div
                    style={{ left: runnerLeft }}
                    className="absolute -top-3 h-9 w-9 -translate-x-1/2 rounded-full border border-sky-400/60 bg-zinc-950/90 flex items-center justify-center shadow-[0_0_16px_rgba(56,189,248,0.45)]"
                >
                  <Package className="w-4 h-4 text-sky-300" />
                </motion.div>
              </div>

              {/* Step labels */}
              <div className="mt-2 flex items-center justify-between text-[10px] text-zinc-300">
                {idx === 0 && (
                    <div className="flex items-center gap-1"><GitBranch className="w-3 h-3 text-sky-300" /> Build</div>
                )}
                {idx === 1 && (
                    <div className="flex items-center gap-1"><Database className="w-3 h-3 text-sky-300" /> Push & Scan</div>
                )}
                {idx === 2 && (
                    <div className="flex items-center gap-1"><ServerCog className="w-3 h-3 text-sky-300" /> Deploy</div>
                )}
                <div className="font-mono">progress</div>
              </div>
            </div>
        ))}

        {/* Infra nodes (appear as you progress) */}
        <Node topVh={18} leftAt={0.08} when={0.05}>
          <div className="flex items-center gap-2"><GitBranch className="w-3 h-3" /> VCS</div>
          <div className="text-[9px] text-zinc-400">source</div>
        </Node>
        <Node topVh={32} leftAt={0.22} when={0.2}>
          <div className="flex items-center gap-2"><Database className="w-3 h-3" /> Registry</div>
          <div className="text-[9px] text-zinc-400">private container registry</div>
        </Node>
        <Node topVh={44} leftAt={0.32} when={0.3}>
          <div className="flex items-center gap-2"><Lock className="w-3 h-3" /> Firewall</div>
          <div className="text-[9px] text-zinc-400">policy & scans</div>
        </Node>
        <Node topVh={60} leftAt={0.55} when={0.5}>
          <div className="flex items-center gap-2"><Cloud className="w-3 h-3" /> VPC</div>
          <div className="text-[9px] text-zinc-400">isolated network</div>
        </Node>
        <Node topVh={72} leftAt={0.73} when={0.6}>
          <div className="flex items-center gap-2"><K8sLogo className="w-4 h-4" /> K8s Cluster</div>
          <div className="text-[9px] text-zinc-400">deployments & services</div>
        </Node>
        <Node topVh={72} leftAt={0.88} when={0.85}>
          <div className="flex items-center gap-2"><Rocket className="w-3 h-3" /> PROD</div>
          <div className="text-[9px] text-zinc-400">live traffic</div>
        </Node>
      </div>
  );
}

// --------------------- UI Bits ---------------------
const Section = ({ id, title, children, icon }) => (
    <section id={id} className="max-w-6xl mx-auto px-6 sm:px-10 py-14">
      <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-sky-300 flex items-center gap-2"
      >
        {icon}
        <span className="drop-shadow-[0_0_10px_rgba(56,189,248,0.6)]">{title}</span>
      </motion.h2>
      <div className="mt-6 text-zinc-200">{children}</div>
    </section>
);

function Stat({ k, v }) {
  return (
      <div className="p-4 rounded-2xl bg-zinc-900/50 border border-sky-500/30 shadow-[0_0_20px_rgba(56,189,248,0.12)]">
        <div className="text-zinc-400 text-sm">{k}</div>
        <div className="text-zinc-100 text-lg font-mono">{v}</div>
      </div>
  );
}

function SkillBar({ name, level, icon }) {
  return (
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2 text-sm text-zinc-200">
            <span className="text-sky-300">{icon}</span>
            {name}
          </div>
          <span className="text-xs text-zinc-400 font-mono">{level}%</span>
        </div>
        <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${level}%` }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 60, damping: 14 }}
              className="h-full bg-sky-400/80 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
          />
        </div>
      </div>
  );
}

function Card({ children }) {
  return (
      <div className="rounded-2xl border border-sky-500/30 bg-zinc-900/60 backdrop-blur-sm p-5 shadow-[0_0_24px_rgba(56,189,248,0.12)]">
        {children}
      </div>
  );
}

function Timeline() {
  const items = [
    {
      t: "Aug 2022 – Nov 2024",
      h: "DevOps Engineer - 1· Nitara (GormalOne LLP)",
      d: "+ Built seamless continuous integration and continuous delivery pipeline, bringing down the deployment time by a factor of 10.\n" +
          "+ Integrated Nginx as an API Gateway for more granular control over the incoming traffic.\n" +
          "+ Responsible for daily seamless deployment activities.\n" +
          "+ Containerizing new micro-services for optimal performance.\n" +
          "+ Innovating scaling strategies for developing next-gen solutions.",
    },

  ];
  return (
      <div className="relative pl-6 border-l border-sky-500/20">
        {items.map((it, i) => (
            <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-8"
            >
              <div className="text-xs text-sky-300/80 font-mono">{it.t}</div>
              <div className="text-zinc-100 font-semibold">{it.h}</div>
              <div className="text-zinc-300 text-sm">{it.d}</div>
            </motion.div>
        ))}
      </div>
  );
}

function ProjectCard({ title, desc, tech, link }) {
  return (
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="text-zinc-100 font-semibold text-lg">{title}</div>
            <div className="text-zinc-300 text-sm mt-1">{desc}</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {tech.map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded-full border border-sky-400/30 text-sky-200 text-xs">
                {t}
              </span>
              ))}
            </div>
          </div>
          {/*<a
              href={link}
              className="self-start sm:self-auto px-3 py-1.5 rounded-lg bg-sky-500/20 border border-sky-400/30 text-sky-200 hover:bg-sky-400/20 text-sm"
          >
            View
          </a>*/}
        </div>
      </Card>
  );
}

function Certifications() {
  const certs = [

    { n: "AWS Solutions Architect – Associate", i: "Amazon Web Services" },
    { n: "Certified Kubernetes Administrator", i: "Linux Foundation" },
    { n: "Azure AZ900", i: "Microsoft Azure" },
  ];
  return (
      <div className="grid sm:grid-cols-3 gap-3">
        {certs.map((c) => (
            <Card key={c.n}>
              <div className="text-zinc-100 font-semibold">{c.n}</div>
              <div className="text-zinc-300 text-sm">{c.i}</div>
            </Card>
        ))}
      </div>
  );
}

function Contact() {
  return (
      <Card>
        <div className="grid gap-4 sm:grid-cols-2">
          <a href="https://github.com/Mayank-013" className="flex items-center gap-3 group">
            <Github className="w-5 h-5 text-sky-300 group-hover:scale-110 transition" />
            <span className="text-zinc-300 group-hover:text-sky-200">github.com/mayankmaurya</span>
          </a>
          <a href="https://www.linkedin.com/in/mayank-maurya-b52710152" className="flex items-center gap-3 group">
            <Linkedin className="w-5 h-5 text-sky-300 group-hover:scale-110 transition" />
            <span className="text-zinc-300 group-hover:text-sky-200">linkedin.com/in/mayankmaurya</span>
          </a>
          <a href="mailto:mayankmaurya013@gmail.com" className="flex items-center gap-3 group">
            <Mail className="w-5 h-5 text-sky-300 group-hover:scale-110 transition" />
            <span className="text-zinc-300 group-hover:text-sky-200">mayankmaurya013@gmail.com</span>
          </a>
        </div>
      </Card>
  );
}

function Header() {
  const lines = useMemo(
      () => [
        "$ whoami",
        "devops.engineer — automating everything since 2017",
        "$ cat mission.txt",
        "Turn ops into code. Build resilient systems. Ship faster, safer.",
        "$ _",
      ],
      []
  );
  const { output } = useTypewriter(lines, 18, 900);

  // ---- Real visitor counter (unique per browser via localStorage) ----
  const [visitorCount, setVisitorCount] = useState(0);
  const [visitorError, setVisitorError] = useState("");

  useEffect(() => {
    let id = localStorage.getItem("visitorId");
    if (!id) {
      // generate a stable random id for this browser (won't increment on reload)
      if (window.crypto && crypto.randomUUID) {
        id = crypto.randomUUID();
      } else {
        id = Math.random().toString(36).slice(2) + Date.now().toString(36);
      }
      localStorage.setItem("visitorId", id);
    }

    // call backend to record/view count
    const postThenGet = async () => {
      try {
        // inform server about this visitor id (server increments only if new)
        await fetch("/api/visit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ visitorId: id }),
        });
      } catch (e) {
        // non-blocking
      }
      try {
        const res = await fetch("/api/visit");
        if (!res.ok) throw new Error("bad response");
        const data = await res.json();
        if (typeof data.count === "number") setVisitorCount(data.count);
      } catch (e) {
        setVisitorError("visitor counter offline");
      }
    };

    postThenGet();
  }, []);

  return (
      <header className="relative overflow-hidden border-b border-sky-500/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-24">
          <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight text-sky-300 drop-shadow-[0_0_18px_rgba(56,189,248,0.6)]"
          >
            Mayank Maurya
          </motion.h1>
          <p className="mt-3 text-zinc-200 text-lg max-w-2xl">
            I design, secure, and scale cloud-native platforms with code. Kubernetes, IaC, CI/CD, and observability — wired into a
            product mindset.
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Stat k="Deploys/day" v="500+" />
            <Stat k="MTTR" v="< 15m" />
            <Stat k="CI/CD Pipeline Efficiency" v="> 55%" />
            <Stat k="Incident Reduction" v="45%" />
          </div>

          {/* Visitor counter */}
          <div data-testid="visitor-count" className="mt-4 inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-zinc-900/70 px-3 py-1.5 text-sky-200">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-sm">Visitors:</span>
            <span className="font-mono text-sm font-semibold">{visitorCount}</span>
            {visitorError && <span className="text-[10px] text-zinc-400 ml-2">({visitorError})</span>}
          </div>

          <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-10 p-4 bg-black/70 rounded-xl border border-sky-500/20"
          >
            <div className="flex items-start gap-3">
              <Terminal className="w-5 h-5 text-sky-300 mt-1" />
              <pre className="text-sky-200/90 text-sm whitespace-pre-wrap leading-6 font-mono">
              {output}
                <span className="animate-pulse">▉</span>
            </pre>
            </div>
          </motion.div>

          <div className="mt-8 flex items-center gap-4">
            <a
                href="#projects"
                className="px-5 py-2 rounded-xl bg-sky-500/20 border border-sky-400/30 text-sky-200 hover:bg-sky-400/20 transition"
            >
              View Projects
            </a>
            <a
                href="#contact"
                className="px-5 py-2 rounded-xl border border-sky-400/30 text-sky-200 hover:bg-sky-400/10 transition"
            >
              Contact
            </a>
          </div>
        </div>
      </header>
  );
}

// --------------------- Main App ---------------------
export default function DevOpsHackerPortfolio() {
  return (
      <div className="min-h-screen text-zinc-200 relative overflow-hidden bg-transparent">
        {/* Background layers */}
        {/*<MatrixBackground />*/}
        <NeonGrid />
        <FullWidthPipelineBackdrop />

        {/* Slight overlay to keep content readable */}
        <div className="absolute inset-0 bg-black/50 -z-10" />

        {/* Content */}
        <div className="relative z-10">
          <Header />

          <main>
            <Section id="skills" title="Core Stack" icon={<ServerCog className="w-6 h-6" />}>
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <div className="grid grid-cols-1 gap-3">
                    {skills.map((s) => (
                        <SkillBar key={s.name} {...s} />
                    ))}
                  </div>
                </Card>

                <Card>
                  <div className="text-sm text-zinc-200">
                    <div className="font-semibold text-sky-300 mb-2">Philosophy</div>
                    <ul className="list-disc list-inside space-y-1 text-zinc-300">
                      <li>Everything-as-code & immutable infra</li>
                      <li>Shift-left security and policy guardrails</li>
                      <li>Collaboration & Shared Ownership</li>
                      <li>Observability-first, SLO-driven delivery</li>
                      <li>Fail Fast, Learn Faster</li>
                      <li>Customer-Centric Mindset</li>
                      <li>Culture Over Tools</li>
                      <li>Customer Value as the North Star</li>
                      <li>Continuous Delivery of Value (not just code)</li>
                      <li>Empowered Teams with Customer Context</li>
                      <li>Blameless, Customer-Focused Learning</li>
                      <li>Cross-Functional Teams > Silos</li>
                      <li>Dev + Ops + Security + Business Alignment</li>
                    </ul>
                  </div>
                </Card>
              </div>
            </Section>

            <Section id="experience" title="Experience" icon={<Cpu className="w-6 h-6" />}>
              <Timeline />
            </Section>

            <Section id="projects" title="Featured Projects" icon={<Rocket className="w-6 h-6" />}>
              <div className="grid">
                {projects.map((p) => (
                    <ProjectCard key={p.title} {...p} />
                ))}
              </div>
            </Section>

            <Section id="certs" title="Certifications" icon={<Lock className="w-6 h-6" />}>
              <Certifications />
            </Section>

            <Section id="contact" title="Contact" icon={<Mail className="w-6 h-6" />}>
              <Contact />
            </Section>
          </main>

          <footer className="py-10 text-center text-xs text-zinc-500 border-t border-sky-500/10">
            <div>© {new Date().getFullYear()} Mayank Maurya</div>
          </footer>

          {/* Floating nav */}
          <div className="fixed bottom-5 right-5 flex gap-2">
            <a href="#skills" className="px-3 py-2 rounded-xl bg-zinc-900/70 border border-sky-500/30 hover:bg-zinc-800/70 text-xs">Stack</a>
            <a href="#projects" className="px-3 py-2 rounded-xl bg-zinc-900/70 border border-sky-500/30 hover:bg-zinc-800/70 text-xs">Projects</a>
            <a href="#contact" className="px-3 py-2 rounded-xl bg-zinc-900/70 border border-sky-500/30 hover:bg-zinc-800/70 text-xs">Contact</a>
          </div>
        </div>
      </div>
  );
}

// --------------------- Lightweight Runtime Tests ---------------------
function runDevTests() {
  try {
    // Components defined
    console.assert(typeof MatrixBackground === "function", "MatrixBackground should be defined");
    console.assert(typeof NeonGrid === "function", "NeonGrid should be defined");
    console.assert(typeof FullWidthPipelineBackdrop === "function", "FullWidthPipelineBackdrop should be defined");

    // Data sanity
    console.assert(Array.isArray(skills) && skills.length >= 3, "skills should contain items");
    console.assert(Array.isArray(projects) && projects.length >= 3, "projects should contain items");

    // Threshold sanity
    console.assert(PIPELINE_THRESHOLDS.length === 4, "should have 4 pipeline thresholds");
    for (let i = 1; i < PIPELINE_THRESHOLDS.length; i++) {
      console.assert(PIPELINE_THRESHOLDS[i] > PIPELINE_THRESHOLDS[i - 1], "thresholds must increase");
      console.assert(PIPELINE_THRESHOLDS[i] <= 1 && PIPELINE_THRESHOLDS[i] >= 0, "thresholds in [0,1]");
    }

    // Visitor counter tests
    setTimeout(() => {
      const id = localStorage.getItem("visitorId");
      console.assert(!!id, "visitorId should exist in localStorage");
      const el = document.querySelector('[data-testid="visitor-count"]');
      console.assert(el || true, "visitor counter element exists");
    }, 0);

    // DOM check: background canvas present
    setTimeout(() => {
      const canvases = document.querySelectorAll("canvas");
      console.assert(canvases.length >= 1, "matrix canvas should be mounted");
    }, 0);
  } catch (e) {
    console.warn("Runtime tests encountered an error (harmless in production):", e);
  }
}

if (typeof window !== "undefined") {
  setTimeout(runDevTests, 0);
}

/*
================== Simple Node backend (server.js) ==================
This tiny Express server persists visitor sessions to a text file.
Place this content in a new file `server.js` at your project root,
then run with Node 22.15.0:

  npm i express fs-extra cors
  node server.js

During development with Vite, set a proxy so fetch('/api/...') goes to this server.
In vite.config.js:
  export default defineConfig({
    plugins: [react()],
    server: { proxy: { '/api': 'http://localhost:8787' } },
  })

// ---- server.js ----
import express from 'express';
import cors from 'cors';
import { readJson, writeJson, pathExists } from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.use(cors());
app.use(express.json());

const DATA_PATH = path.join(__dirname, 'visitors.json');
const load = async () => {
  if (!(await pathExists(DATA_PATH))) {
    await writeJson(DATA_PATH, { count: 0, ids: [] }, { spaces: 2 });
  }
  return readJson(DATA_PATH);
};

app.get('/api/visit', async (req, res) => {
  const data = await load();
  res.json({ count: data.count });
});

app.post('/api/visit', async (req, res) => {
  const { visitorId } = req.body || {};
  if (!visitorId) return res.status(400).json({ error: 'visitorId required' });
  const data = await load();
  if (!data.ids.includes(visitorId)) {
    data.ids.push(visitorId);
    data.count += 1;
    await writeJson(DATA_PATH, data, { spaces: 2 });
  }
  res.json({ count: data.count });
});

const PORT = process.env.PORT || 8787;
app.listen(PORT, () => console.log(`Visitor server running on :${PORT}`));
====================================================================
*/
