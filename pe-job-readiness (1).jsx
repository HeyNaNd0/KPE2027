import { useState } from "react";

// ─── JOB INTEL ────────────────────────────────────────────────
const JOB = {
  title: "Kubernetes Platform Engineer",
  company: "Apple",
  team: "Silicon Technologies — Chip Design Infrastructure",
  id: "200623798",
  req: "BS + 3 years relevant experience",
  salary: "$166,600 – $250,600 base + RSU",
  location: "Cupertino, CA (on-site)",
  context: "This team builds the Kubernetes infrastructure that Apple's silicon engineers (the people designing M-series/A-series chips) use to run EDA (Electronic Design Automation) workloads. These are massive, specialized compute jobs — not typical microservices. Think large batch jobs, GPU scheduling, on-prem bare-metal clusters, and extremely high SLA requirements.",
  whyHard: "Apple Silicon infra runs on-prem, not cloud-managed K8s like AKS. Performance optimization for EDA workloads is domain-specific. Go is the primary language for K8s tooling here. Linux sysadmin must be rock-solid.",
};

// ─── GAP ANALYSIS ─────────────────────────────────────────────
const gaps = [
  {
    skill: "Kubernetes Architecture & Administration",
    jobWeight: "CRITICAL",
    yourStatus: "STRONG",
    statusColor: "#39ff14",
    detail: "AKS Escalation Engineering is daily production K8s ops at fleet scale. You debug the same problems Apple's platform team prevents. This is your biggest competitive advantage for this role.",
    action: "Reframe on resume: shift language from 'escalation support' to 'production cluster operations, incident response, and platform reliability at scale.' Quantify cluster count and team size.",
    gap: 10,
  },
  {
    skill: "Linux System Administration",
    jobWeight: "CRITICAL",
    yourStatus: "GAP",
    statusColor: "#ff3366",
    detail: "You've self-identified this as a known weakness. Apple's Silicon infra is predominantly on-prem Linux — bare-metal, not cloud VMs. Deep Linux proficiency is non-negotiable here.",
    action: "LFCS (Linux Foundation Certified SysAdmin) is the cert that closes this gap on paper AND in practice. Target Q3 2026. Daily hands-on: set up a home lab with Ubuntu servers, manage systemd services, write production-grade bash scripts.",
    gap: 45,
  },
  {
    skill: "Go Programming",
    jobWeight: "CRITICAL",
    yourStatus: "GAP",
    statusColor: "#ff3366",
    detail: "Go is the native language of Kubernetes. Apple's platform team writes custom controllers, operators, and tooling in Go. The Glassdoor skill tags for this exact role list Go first. Python helps but won't substitute here.",
    action: "Start Go within 60 days. Target: able to write a basic Kubernetes controller in Go using controller-runtime by Q4 2026. Resources: Tour of Go → Effective Go → Kubebuilder book. Build one real tool in Go for your portfolio.",
    gap: 55,
  },
  {
    skill: "Terraform (IaC)",
    jobWeight: "HIGH",
    yourStatus: "DEVELOPING",
    statusColor: "#ffdd00",
    detail: "You're studying Terraform but don't have production depth yet. Apple uses Terraform for provisioning on-prem and hybrid cluster infrastructure. The Terraform Associate cert is expected at this level.",
    action: "Terraform Associate exam by Q2 2026. Build real modules: provision an AKS cluster with node pools, networking, and storage entirely via Terraform. Make it a public GitHub project on HeyNaNd0.",
    gap: 40,
  },
  {
    skill: "Ansible (Configuration Management)",
    jobWeight: "HIGH",
    yourStatus: "GAP",
    statusColor: "#ff3366",
    detail: "Ansible is explicitly in the Glassdoor skill tags for this Apple role. On-prem K8s clusters require node-level configuration management that containers alone can't handle — OS config, CUDA drivers, kernel parameters.",
    action: "6 weeks of focused Ansible: write playbooks for K8s node bootstrapping, NVIDIA driver installation, and cluster hardening. Jeff Geerling's Ansible for DevOps is the gold standard resource.",
    gap: 50,
  },
  {
    skill: "Container Security",
    jobWeight: "HIGH",
    yourStatus: "DEVELOPING",
    statusColor: "#ffdd00",
    detail: "Security best practices are explicitly listed in the job description. CKS (Certified Kubernetes Security Specialist) directly validates this. Apple's silicon design infra handles extremely sensitive IP — security posture is non-negotiable.",
    action: "CKS after CKA. Covers Pod Security Standards, OPA/Gatekeeper, Falco, supply chain security. Timeline: CKA by Q3 2026, CKS by Q1 2027.",
    gap: 35,
  },
  {
    skill: "Performance Optimization at Scale",
    jobWeight: "HIGH",
    yourStatus: "DEVELOPING",
    statusColor: "#ffdd00",
    detail: "The job explicitly mentions 'large distributed environment' and 'performance optimization.' EDA workloads are compute-intensive. Understanding K8s scheduler tuning, resource QoS classes, node affinity, and NUMA-aware scheduling is important here.",
    action: "Study K8s scheduler internals deeply (you've started this). Add: resource QoS (Guaranteed vs Burstable vs BestEffort), bin-packing vs spread scheduling, Topology Manager for NUMA-aware pod placement.",
    gap: 40,
  },
  {
    skill: "On-Prem / Bare-Metal K8s",
    jobWeight: "HIGH",
    yourStatus: "GAP",
    statusColor: "#ff3366",
    detail: "Your entire K8s experience is AKS — a managed cloud service where the control plane is abstracted away. Apple Silicon's clusters are likely on-prem or hybrid. You've never bootstrapped a cluster from scratch or managed etcd directly.",
    action: "Build and destroy at least 3 bare-metal clusters using kubeadm. Manage etcd backups/restores manually. Set up a home lab with 3 Raspberry Pis or use cheap VMs. This is a critical experience gap.",
    gap: 55,
  },
  {
    skill: "Cloud-Native Practices",
    jobWeight: "MEDIUM",
    yourStatus: "STRONG",
    statusColor: "#39ff14",
    detail: "GitOps, CI/CD, declarative config, IaC — you have strong awareness from your DevOps roadmap work. Your AKS ARO background covers this well.",
    action: "No major action needed. Ensure your resume articulates GitOps (ArgoCD), declarative cluster management, and IaC clearly.",
    gap: 15,
  },
  {
    skill: "BS Degree + 3 Years Experience",
    jobWeight: "CRITICAL",
    yourStatus: "MET",
    statusColor: "#39ff14",
    detail: "BS IT from UCF ✓. By 2027, you'll have 5 years of relevant K8s/cloud engineering experience across Meta, Google, and Microsoft. Exceeds the minimum requirement.",
    action: "No action needed. Your experience arc (Meta → Google K8s → Microsoft AKS) is a compelling progression story.",
    gap: 0,
  },
];

// ─── 18-MONTH PLAN ────────────────────────────────────────────
const plan = [
  {
    period: "Apr – Jun 2026",
    label: "Q2 2026",
    color: "#00e5ff",
    focus: "Close the Foundation Gaps",
    milestones: [
      { task: "Start Go: complete Tour of Go + Effective Go", type: "SKILL", urgent: true },
      { task: "AZ-104 exam — clear this certification first", type: "CERT", urgent: true },
      { task: "Terraform Associate exam", type: "CERT", urgent: true },
      { task: "Linux deep-dive: 1hr/day — systemd, networking, kernel, bash scripting", type: "SKILL", urgent: false },
      { task: "Build: provision AKS cluster entirely in Terraform (HeyNaNd0 GitHub)", type: "PROJECT", urgent: false },
      { task: "Set up bare-metal K8s home lab with kubeadm (3 nodes)", type: "PROJECT", urgent: true },
    ],
  },
  {
    period: "Jul – Sep 2026",
    label: "Q3 2026",
    color: "#39ff14",
    focus: "K8s Depth + Linux Certification",
    milestones: [
      { task: "CKA exam — your most important cert for this role", type: "CERT", urgent: true },
      { task: "LFCS (Linux Foundation Certified SysAdmin) exam", type: "CERT", urgent: true },
      { task: "Ansible: complete Ansible for DevOps — Jeff Geerling", type: "SKILL", urgent: false },
      { task: "Go project: write a basic K8s controller using controller-runtime", type: "PROJECT", urgent: true },
      { task: "Study K8s scheduler internals: QoS classes, topology manager, bin-packing", type: "SKILL", urgent: false },
      { task: "Build: K8s node bootstrap Ansible playbook (GPU + OS config)", type: "PROJECT", urgent: false },
    ],
  },
  {
    period: "Oct – Dec 2026",
    label: "Q4 2026",
    color: "#ff9500",
    focus: "Security Stack + Go Proficiency",
    milestones: [
      { task: "CKAD exam (validates Go + K8s application patterns)", type: "CERT", urgent: false },
      { task: "Go: build a real Namespace Operator with Kubebuilder", type: "PROJECT", urgent: true },
      { task: "OPA/Gatekeeper: deploy full policy stack on bare-metal cluster", type: "SKILL", urgent: false },
      { task: "Falco: runtime security setup + custom rules", type: "SKILL", urgent: false },
      { task: "PE.org Practitioner certification", type: "CERT", urgent: false },
      { task: "Refine resume: translate AKS escalation work into platform engineering language", type: "CAREER", urgent: true },
      { task: "Start networking: connect with Apple engineers on LinkedIn at KubeCon", type: "CAREER", urgent: false },
    ],
  },
  {
    period: "Jan – Mar 2027",
    label: "Q1 2027",
    color: "#bf5fff",
    focus: "Apple-Specific Prep + Security Cert",
    milestones: [
      { task: "CKS exam — Certified Kubernetes Security Specialist", type: "CERT", urgent: true },
      { task: "PE.org Architect certification (capstone IDP project)", type: "CERT", urgent: false },
      { task: "Build capstone: minimal IDP with Backstage + ArgoCD + Gatekeeper + Operator", type: "PROJECT", urgent: true },
      { task: "Study EDA workload patterns: batch scheduling, Kueue, NUMA-aware placement", type: "SKILL", urgent: false },
      { task: "Mock interviews: K8s architecture, Linux troubleshooting, system design", type: "CAREER", urgent: false },
      { task: "Apple engineer informational interviews (LinkedIn outreach)", type: "CAREER", urgent: false },
    ],
  },
  {
    period: "Apr – Jun 2027",
    label: "Q2 2027",
    color: "#ff3366",
    focus: "Application Ready — Hiring Season",
    milestones: [
      { task: "Apply to Apple Kubernetes Platform Engineer + similar roles", type: "CAREER", urgent: true },
      { task: "Resume: 5 K8s quantified achievements, 2 Go projects, CKA+CKS+LFCS listed", type: "CAREER", urgent: true },
      { task: "Portfolio: HeyNaNd0 GitHub has 3 public projects (Terraform, Operator, IDP)", type: "CAREER", urgent: true },
      { task: "Interview prep: Apple's system design questions favor large-scale distributed systems", type: "CAREER", urgent: false },
      { task: "Backup targets: Google, Meta, Microsoft (FAANG K8s platform roles)", type: "CAREER", urgent: false },
    ],
  },
];

// ─── CERT STACK ───────────────────────────────────────────────
const certs = [
  { name: "AZ-104", status: "NEXT", q: "Q2 2026", color: "#00aaff", relevance: "Your home turf. Close it fast — it's overdue and validates Azure cloud depth." },
  { name: "Terraform Associate", status: "Q2 2026", q: "Q2 2026", color: "#7b42bc", relevance: "Listed as required skill for the Apple role. $70 exam, high signal-to-noise." },
  { name: "LFCS", status: "Q3 2026", q: "Q3 2026", color: "#ff9500", relevance: "Linux Foundation Certified SysAdmin. Directly closes your biggest acknowledged gap." },
  { name: "CKA", status: "Q3 2026", q: "Q3 2026", color: "#326ce5", relevance: "Most important cert for this role. Apple specifically wants K8s admin depth." },
  { name: "CKAD", status: "Q4 2026", q: "Q4 2026", color: "#00e5ff", relevance: "Validates K8s application patterns + Go integration. Step toward Kubestronaut." },
  { name: "PE.org Practitioner", status: "Q4 2026", q: "Q4 2026", color: "#39ff14", relevance: "Platform engineering formal credential. Prereq for Architect." },
  { name: "CKS", status: "Q1 2027", q: "Q1 2027", color: "#ff3366", relevance: "Security specialist cert. Apple Silicon infra = highest security bar imaginable." },
  { name: "PE.org Architect", status: "Q1 2027", q: "Q1 2027", color: "#bf5fff", relevance: "Advanced platform cert with IDP capstone. Differentiates from pure K8s admins." },
];

// ─── PORTFOLIO PROJECTS ──────────────────────────────────────
const projects = [
  {
    name: "Terraform AKS Cluster",
    priority: 1,
    by: "Q2 2026",
    color: "#7b42bc",
    desc: "Full AKS cluster provisioned declaratively: node pools, networking, RBAC, storage — zero portal clicks.",
    skills: ["Terraform", "Azure", "AKS", "IaC"],
    repo: "HeyNaNd0/terraform-aks-cluster",
  },
  {
    name: "Bare-Metal K8s Lab",
    priority: 2,
    by: "Q2 2026",
    color: "#ff6b35",
    desc: "kubeadm cluster on 3 VMs/RPis. etcd backup/restore. Manually upgrade the cluster. This is what Apple runs.",
    skills: ["kubeadm", "etcd", "Linux", "Ansible"],
    repo: "HeyNaNd0/bare-metal-k8s-lab",
  },
  {
    name: "Namespace Operator (Go)",
    priority: 3,
    by: "Q4 2026",
    color: "#ffd700",
    desc: "Custom Kubebuilder operator that auto-creates RBAC + NetworkPolicy + ResourceQuota when a namespace is created.",
    skills: ["Go", "Kubebuilder", "CRD", "controller-runtime"],
    repo: "HeyNaNd0/namespace-operator",
  },
  {
    name: "Minimal IDP",
    priority: 4,
    by: "Q1 2027",
    color: "#00e5ff",
    desc: "ArgoCD + Backstage + Gatekeeper + External Secrets + Prometheus. The PE.org Architect capstone made public.",
    skills: ["Backstage", "ArgoCD", "OPA/Gatekeeper", "Prometheus"],
    repo: "HeyNaNd0/minimal-idp",
  },
];

// ─── COMPONENT ───────────────────────────────────────────────
const typeColors = { CERT: "#326ce5", SKILL: "#39ff14", PROJECT: "#ffd700", CAREER: "#ff9500" };

export default function AppleJobReadiness() {
  const [activeTab, setActiveTab] = useState("gap");
  const [selectedGap, setSelectedGap] = useState(null);
  const [completedMilestones, setCompletedMilestones] = useState(() => {
    try { return JSON.parse(localStorage.getItem("pe_milestones")) || {}; }
    catch { return {}; }
  });
  const [completedCerts, setCompletedCerts] = useState(() => {
    try { return JSON.parse(localStorage.getItem("pe_certs")) || {}; }
    catch { return {}; }
  });

  const totalMs = plan.reduce((a, p) => a + p.milestones.length, 0);
  const doneMs = Object.values(completedMilestones).filter(Boolean).length;
  const overallGap = Math.round(gaps.reduce((a, g) => a + g.gap, 0) / gaps.length);
  const readiness = 100 - overallGap;

  const toggleMs = (key) => setCompletedMilestones(p => {
    const next = { ...p, [key]: !p[key] };
    localStorage.setItem("pe_milestones", JSON.stringify(next));
    return next;
  });
  const resetAll = () => {
    if (window.confirm("Reset all progress?")) {
      localStorage.removeItem("pe_milestones");
      localStorage.removeItem("pe_certs");
      setCompletedMilestones({});
      setCompletedCerts({});
    }
  };

  const toggleCert = (name) => setCompletedCerts(p => {
    const next = { ...p, [name]: !p[name] };
    localStorage.setItem("pe_certs", JSON.stringify(next));
    return next;
  });

  const tabs = ["gap", "plan", "certs", "portfolio"];

  return (
    <div style={{ minHeight: "100vh", background: "#070a0e", color: "#c8d8e8", fontFamily: "'Courier New', monospace" }}>

      {/* Blueprint bg */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: "linear-gradient(rgba(0,180,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,180,255,0.02) 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none", zIndex: 0 }} />

      {/* HEADER */}
      <div style={{ position: "relative", zIndex: 1, background: "#09111a", borderBottom: "1px solid #0e2030", padding: "22px 28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 14 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              {/* Apple logo approximation */}
              <div style={{ width: 28, height: 34, background: "linear-gradient(135deg, #e8e8e8, #aaa)", borderRadius: "50% 50% 45% 45% / 60% 60% 40% 40%", position: "relative", flexShrink: 0 }}>
                <div style={{ position: "absolute", top: -6, right: 6, width: 7, height: 8, background: "#e8e8e8", borderRadius: "50% 50% 0 0" }} />
              </div>
              <div>
                <div style={{ fontSize: 9, letterSpacing: "0.3em", color: "#1a4060" }}>CAREER READINESS DASHBOARD // 2027</div>
                <div style={{ fontSize: "clamp(16px, 3vw, 26px)", fontWeight: 900, color: "#e8f4ff", letterSpacing: "-0.01em" }}>
                  Platform Engineering Job Readiness Dashboard
                </div>
                <div style={{ fontSize: 10, color: "#2a5070", marginTop: 2 }}>{JOB.team} · {JOB.location}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <div style={{ fontSize: 9, color: "#39ff14", border: "1px solid #1a3a1a", padding: "2px 8px" }}>{JOB.req}</div>
              <div style={{ fontSize: 9, color: "#ffd700", border: "1px solid #2a2a00", padding: "2px 8px" }}>{JOB.salary}</div>
              <div style={{ fontSize: 9, color: "#00e5ff", border: "1px solid #003040", padding: "2px 8px" }}>HIRING SEASON: 2027</div>
            </div>
          </div>

          {/* READINESS GAUGE */}
          <div style={{ background: "#0a1520", border: "1px solid #0e2030", padding: "14px 20px", textAlign: "center", minWidth: 160 }}>
            <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#1a4060", marginBottom: 4 }}>JOB READINESS</div>
            <div style={{ fontSize: 38, fontWeight: 900, color: readiness >= 70 ? "#39ff14" : readiness >= 50 ? "#ffd700" : "#ff3366", lineHeight: 1 }}>{readiness}%</div>
            <div style={{ height: 3, background: "#0e2030", marginTop: 8, borderRadius: 2, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${readiness}%`, background: `linear-gradient(90deg, #ff3366, #ffd700, #39ff14)`, transition: "width 0.5s" }} />
            </div>
            <div style={{ fontSize: 8, color: "#1a4060", marginTop: 5 }}>NOW → TARGET: {100}% by Q2 2027</div>
          </div>
        </div>

        {/* Job context callout */}
        <div style={{ marginTop: 14, padding: "9px 14px", background: "#060e18", border: "1px solid #0e2030", borderLeft: "3px solid #ffd700", fontSize: 10, color: "#4a7a5a", lineHeight: 1.65 }}>
          <span style={{ fontSize: 8, color: "#ffd700", letterSpacing: "0.15em", marginRight: 8 }}>◈ CRITICAL CONTEXT</span>
          {JOB.context}
        </div>

        {/* TABS */}
        <div style={{ display: "flex", gap: 4, marginTop: 14, flexWrap: "wrap" }}>
          {[
            { id: "gap", label: "GAP ANALYSIS" },
            { id: "plan", label: "18-MONTH PLAN" },
            { id: "certs", label: "CERT STACK" },
            { id: "portfolio", label: "PORTFOLIO" },
          ].map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              style={{ background: activeTab === t.id ? "#00e5ff" : "transparent", color: activeTab === t.id ? "#000" : "#1a4060", border: `1px solid ${activeTab === t.id ? "#00e5ff" : "#0e2030"}`, padding: "4px 14px", fontSize: 9, letterSpacing: "0.15em", cursor: "pointer", fontFamily: "inherit", fontWeight: 700 }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 1, padding: "20px 28px" }}>

        {/* ─── GAP ANALYSIS ──────────────────────────── */}
        {activeTab === "gap" && (
          <div style={{ display: "grid", gridTemplateColumns: selectedGap ? "1fr 1fr" : "1fr", gap: 0 }}>
            <div>
              <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#1a4060", marginBottom: 12 }}>
                SKILL-BY-SKILL FIT ANALYSIS — APPLE JOB #{JOB.id}
              </div>
              <div style={{ display: "grid", gap: 5 }}>
                {gaps.map(g => {
                  const isSelected = selectedGap?.skill === g.skill;
                  const barW = 100 - g.gap;
                  return (
                    <div key={g.skill} onClick={() => setSelectedGap(isSelected ? null : g)}
                      style={{ padding: "10px 14px", background: isSelected ? "#0e1a28" : "#090f18", border: `1px solid ${isSelected ? "#00e5ff66" : "#0c1a26"}`, cursor: "pointer", transition: "all 0.15s" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 12, fontWeight: 700, color: "#b0d0e8", flex: 1 }}>{g.skill}</span>
                        <span style={{ fontSize: 8, color: "#1a4060", border: "1px solid #0e2030", padding: "1px 5px", letterSpacing: "0.1em" }}>{g.jobWeight}</span>
                        <span style={{ fontSize: 8, color: g.statusColor, border: `1px solid ${g.statusColor}44`, padding: "1px 5px", letterSpacing: "0.1em" }}>{g.yourStatus}</span>
                      </div>
                      <div style={{ height: 4, background: "#0e2030", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${barW}%`, background: g.statusColor, opacity: 0.7, transition: "width 0.5s" }} />
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
                        <span style={{ fontSize: 8, color: "#1a4060" }}>Current fit</span>
                        <span style={{ fontSize: 8, color: g.statusColor }}>{barW}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected gap detail */}
            {selectedGap && (
              <div style={{ borderLeft: "1px solid #0e2030", paddingLeft: 24, paddingTop: 28 }}>
                <div style={{ fontSize: 8, color: "#00e5ff", letterSpacing: "0.2em", marginBottom: 6 }}>◈ SKILL DETAIL</div>
                <h3 style={{ fontSize: 18, fontWeight: 900, color: "#d8f0ff", margin: "0 0 8px" }}>{selectedGap.skill}</h3>
                <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
                  <span style={{ fontSize: 9, color: "#1a4060", border: "1px solid #0e2030", padding: "2px 7px" }}>APPLE WEIGHT: {selectedGap.jobWeight}</span>
                  <span style={{ fontSize: 9, color: selectedGap.statusColor, border: `1px solid ${selectedGap.statusColor}55`, padding: "2px 7px" }}>YOUR STATUS: {selectedGap.yourStatus}</span>
                </div>
                <div style={{ background: "#060e18", borderLeft: "3px solid #00e5ff", padding: "10px 12px", marginBottom: 12 }}>
                  <div style={{ fontSize: 8, color: "#00e5ff", letterSpacing: "0.15em", marginBottom: 5 }}>ASSESSMENT</div>
                  <p style={{ fontSize: 11, color: "#3a6a80", margin: 0, lineHeight: 1.65 }}>{selectedGap.detail}</p>
                </div>
                <div style={{ background: "#060e18", borderLeft: `3px solid ${selectedGap.statusColor}`, padding: "10px 12px" }}>
                  <div style={{ fontSize: 8, color: selectedGap.statusColor, letterSpacing: "0.15em", marginBottom: 5 }}>ACTION TO CLOSE</div>
                  <p style={{ fontSize: 11, color: "#3a5a30", margin: 0, lineHeight: 1.65 }}>{selectedGap.action}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ─── 18-MONTH PLAN ─────────────────────────── */}
        {activeTab === "plan" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
              <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#1a4060" }}>18-MONTH PLAN: MAR 2026 → HIRING SEASON Q2 2027</div>
              <div style={{ fontSize: 10, color: "#00e5ff" }}>{doneMs}/{totalMs} milestones complete</div>
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              {plan.map((phase, pi) => (
                <div key={pi} style={{ background: "#090f18", border: `1px solid ${phase.color}33`, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: 3, background: phase.color }} />
                  <div style={{ padding: "12px 16px 4px 20px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                    <div>
                      <div style={{ fontSize: 9, color: phase.color, letterSpacing: "0.15em" }}>{phase.label} · {phase.period}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#d0e8f8", marginTop: 2 }}>{phase.focus}</div>
                    </div>
                    <div style={{ fontSize: 9, color: "#1a4060" }}>
                      {phase.milestones.filter((_, mi) => completedMilestones[`${pi}-${mi}`]).length}/{phase.milestones.length} done
                    </div>
                  </div>
                  <div style={{ padding: "6px 16px 12px 20px", display: "grid", gap: 4 }}>
                    {phase.milestones.map((m, mi) => {
                      const key = `${pi}-${mi}`;
                      const done = completedMilestones[key];
                      return (
                        <div key={mi} onClick={() => toggleMs(key)}
                          style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "7px 10px", background: done ? "#060e10" : "#0a1620", border: `1px solid ${done ? "#183020" : m.urgent ? phase.color + "44" : "#0e2030"}`, cursor: "pointer", opacity: done ? 0.5 : 1, transition: "all 0.15s" }}>
                          <div style={{ width: 12, height: 12, border: `1px solid ${done ? "#39ff14" : "#1a3a50"}`, background: done ? "#39ff14" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: "#000", flexShrink: 0, marginTop: 1 }}>{done ? "✓" : ""}</div>
                          <div style={{ flex: 1 }}>
                            <span style={{ fontSize: 11, color: done ? "#1a4060" : "#8ab8d0", textDecoration: done ? "line-through" : "none" }}>{m.task}</span>
                          </div>
                          <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                            {m.urgent && !done && <span style={{ fontSize: 7, color: phase.color, border: `1px solid ${phase.color}55`, padding: "1px 4px", letterSpacing: "0.1em" }}>URGENT</span>}
                            <span style={{ fontSize: 7, color: typeColors[m.type], border: `1px solid ${typeColors[m.type]}55`, padding: "1px 4px", letterSpacing: "0.1em" }}>{m.type}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── CERT STACK ─────────────────────────────── */}
        {activeTab === "certs" && (
          <div>
            <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#1a4060", marginBottom: 14 }}>CERTIFICATION STACK — ORDERED BY PRIORITY FOR THIS APPLE ROLE</div>
            <div style={{ display: "grid", gap: 6 }}>
              {certs.map((c, i) => {
                const done = completedCerts[c.name];
                return (
                  <div key={c.name} onClick={() => toggleCert(c.name)}
                    style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: done ? "#060e10" : "#0a1520", border: `1px solid ${done ? "#183020" : c.color + "44"}`, cursor: "pointer", opacity: done ? 0.6 : 1, transition: "all 0.15s" }}>
                    <div style={{ width: 24, height: 24, border: `1px solid ${done ? "#39ff14" : "#1a3a50"}`, background: done ? "#39ff14" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#000", flexShrink: 0 }}>{done ? "✓" : i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 14, fontWeight: 700, color: done ? "#1a4060" : "#d0e8f8", textDecoration: done ? "line-through" : "none" }}>{c.name}</span>
                        <span style={{ fontSize: 9, color: c.color, border: `1px solid ${c.color}55`, padding: "1px 6px", letterSpacing: "0.1em" }}>{c.q}</span>
                        {c.status === "NEXT" && <span style={{ fontSize: 9, color: "#ff9500", border: "1px solid #ff950055", padding: "1px 6px" }}>▶ DO THIS NEXT</span>}
                      </div>
                      <div style={{ fontSize: 10, color: "#2a5070", marginTop: 3, lineHeight: 1.5 }}>{c.relevance}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 16, padding: "12px 16px", background: "#060e18", border: "1px solid #1a3a20", borderLeft: "3px solid #39ff14" }}>
              <div style={{ fontSize: 8, color: "#39ff14", letterSpacing: "0.15em", marginBottom: 6 }}>KUBESTRONAUT TRACK NOTE</div>
              <div style={{ fontSize: 11, color: "#3a6050", lineHeight: 1.65 }}>
                CKA + CKAD + CKS + KCNA + KCSA = Kubestronaut status. By Q1 2027 you'll have CKA + CKAD + CKS.
                Add KCNA (easy, ~$250) and KCSA in parallel to hit Kubestronaut before applying to Apple.
                It's a meaningful signal — fewer than 1,000 people globally hold it.
              </div>
            </div>
          </div>
        )}

        {/* ─── PORTFOLIO ──────────────────────────────── */}
        {activeTab === "portfolio" && (
          <div>
            <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#1a4060", marginBottom: 14 }}>4 PORTFOLIO PROJECTS — GITHUB: HeyNaNd0</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
              {projects.map((p, i) => (
                <div key={i} style={{ background: "#090f18", border: `1px solid ${p.color}33`, padding: "14px 16px", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: p.color }} />
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 8, gap: 8 }}>
                    <div>
                      <div style={{ fontSize: 8, color: p.color, letterSpacing: "0.15em", marginBottom: 3 }}>PROJECT {p.priority} · DUE {p.by}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#d0e8f8" }}>{p.name}</div>
                    </div>
                  </div>
                  <p style={{ fontSize: 11, color: "#2a5070", lineHeight: 1.6, margin: "0 0 10px" }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 10 }}>
                    {p.skills.map(s => (
                      <span key={s} style={{ fontSize: 8, color: p.color, border: `1px solid ${p.color}44`, padding: "1px 6px", letterSpacing: "0.08em" }}>{s}</span>
                    ))}
                  </div>
                  <div style={{ fontSize: 9, color: "#1a4060", fontFamily: "monospace", background: "#060e18", padding: "4px 8px", border: "1px solid #0e2030" }}>
                    github.com/{p.repo}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, padding: "12px 16px", background: "#060e18", border: "1px solid #2a1a00", borderLeft: "3px solid #ff9500" }}>
              <div style={{ fontSize: 8, color: "#ff9500", letterSpacing: "0.15em", marginBottom: 6 }}>APPLE RESUME TIP</div>
              <div style={{ fontSize: 11, color: "#5a4a20", lineHeight: 1.65 }}>
                Apple's ATS and recruiters care about three things for this role: (1) quantified K8s scale — "managed X clusters serving Y engineers,"
                (2) demonstrated Go experience — link your GitHub, (3) CKA cert in the certifications section. Your Microsoft AKS escalation
                experience is genuinely strong for this role. The framing work is to translate "escalation support" into "production platform reliability
                and cluster operations at scale." Same work, different language.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div style={{ position: "relative", zIndex: 1, borderTop: "1px solid #0e2030", padding: "9px 28px", display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", background: "#060c14" }}>
        {Object.entries(typeColors).map(([t, c]) => <span key={t} style={{ fontSize: 8, color: c, letterSpacing: "0.08em" }}>■ {t}</span>)}
        <button onClick={resetAll} style={{ fontSize: 8, color: "#ff3366", background: "transparent", border: "1px solid #ff336633", padding: "2px 8px", cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.1em", marginLeft: "auto" }}>RESET ALL PROGRESS</button>
      </div>
    </div>
  );
}
