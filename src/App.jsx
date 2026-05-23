import { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, CartesianGrid, RadarChart,
  PolarGrid, PolarAngleAxis, Radar, Legend
} from "recharts";
import {
  PROSPECTS, TRIGGER_FEED, INDUSTRIES, REVENUE_RANGES, OWNERSHIP_TYPES,
  TECH_MATURITY, EMPLOYEE_COUNTS, MULTI_OFFICE, BUYER_ACCESS, TRIGGER_TYPES,
  TRIGGER_ICONS, TRIGGER_LABELS, URGENCY_COLORS, STATUS_COLORS, STATUS_ORDER,
  WEEKLY_TASKS, OUTREACH_TEMPLATES
} from "./data/mockData";
import { getCRS, getClassification, getIcpTier, getTriggerHeat, formatCurrency } from "./data/utils";

/* ═══════════════════════════════════════════
   SMALL COMPONENTS
   ═══════════════════════════════════════════ */

function MetricCard({ label, value, sub, accent, icon }) {
  return (
    <div className="animate-in" style={{
      background: "var(--bg-card)", border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-lg)", padding: "20px 18px", flex: 1, minWidth: 160,
      transition: "border-color 0.2s, background 0.2s"
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = accent || "var(--border-medium)"; e.currentTarget.style.background = "var(--bg-card-hover)"; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border-subtle)"; e.currentTarget.style.background = "var(--bg-card)"; }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
        {icon && <span style={{ fontSize: 18, opacity: 0.5 }}>{icon}</span>}
      </div>
      <div style={{ fontSize: 34, fontWeight: 800, color: accent || "var(--text-primary)", lineHeight: 1.1, marginTop: 8, fontFamily: "var(--font-display)" }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 6 }}>{sub}</div>}
    </div>
  );
}

function SelectGroup({ label, options, value, onChange }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>{label}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {options.map((opt, i) => {
          const sel = value === i;
          return (
            <button key={i} onClick={() => onChange(sel ? null : i)} style={{
              padding: "8px 14px", borderRadius: "var(--radius-sm)", border: "1px solid",
              borderColor: sel ? "var(--accent-blue)" : "var(--border-subtle)",
              background: sel ? "rgba(59,130,246,0.12)" : "transparent",
              color: sel ? "#93c5fd" : "var(--text-secondary)", fontSize: 13,
              cursor: "pointer", transition: "all 0.15s", fontFamily: "var(--font-body)",
              lineHeight: 1.4
            }}>
              {opt.label || opt.name} <span style={{ opacity: 0.4, fontSize: 11 }}>+{opt.points}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PIPELINE TAB
   ═══════════════════════════════════════════ */

function PipelineTab() {
  const [selected, setSelected] = useState(null);
  const [sortBy, setSortBy] = useState("crs");
  const sorted = useMemo(() => {
    const s = [...PROSPECTS];
    if (sortBy === "crs") s.sort((a, b) => getCRS(b) - getCRS(a));
    else if (sortBy === "icp") s.sort((a, b) => b.icpScore - a.icpScore);
    else if (sortBy === "trigger") s.sort((a, b) => b.triggerScore - a.triggerScore);
    else if (sortBy === "status") s.sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);
    return s;
  }, [sortBy]);

  return (
    <div>
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {[["crs", "Sort by CRS"], ["icp", "ICP Score"], ["trigger", "Trigger Score"], ["status", "Status"]].map(([id, lbl]) => (
          <button key={id} onClick={() => setSortBy(id)} style={{
            padding: "5px 12px", borderRadius: 20, border: "1px solid",
            borderColor: sortBy === id ? "var(--accent-blue)" : "var(--border-subtle)",
            background: sortBy === id ? "rgba(59,130,246,0.1)" : "transparent",
            color: sortBy === id ? "#93c5fd" : "var(--text-muted)",
            fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)"
          }}>{lbl}</button>
        ))}
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
              {["#", "Company", "Industry", "CRS", "ICP", "Trigger", "Status", "Next Action"].map(h => (
                <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontSize: 10, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((p, i) => {
              const crs = getCRS(p);
              const cl = getClassification(crs);
              const isSel = selected?.id === p.id;
              return (
                <tr key={p.id} onClick={() => setSelected(isSel ? null : p)}
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.03)", cursor: "pointer", background: isSel ? "rgba(59,130,246,0.06)" : "transparent", transition: "background 0.15s" }}
                  onMouseEnter={e => { if (!isSel) e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
                  onMouseLeave={e => { if (!isSel) e.currentTarget.style.background = "transparent"; }}>
                  <td style={{ padding: "12px", color: "var(--text-muted)", fontWeight: 700, fontFamily: "var(--font-display)" }}>{i + 1}</td>
                  <td style={{ padding: "12px" }}>
                    <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{p.location} · {p.revenue} · {p.employees} emp</div>
                  </td>
                  <td style={{ padding: "12px" }}>
                    <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 4, background: p.tier === 1 ? "rgba(59,130,246,0.12)" : p.tier === 2 ? "rgba(168,85,247,0.1)" : "rgba(255,255,255,0.05)", color: p.tier === 1 ? "#60a5fa" : p.tier === 2 ? "#c084fc" : "#9ca3af", fontWeight: 700 }}>T{p.tier}</span>
                    <span style={{ marginLeft: 6, color: "var(--text-secondary)", fontSize: 12 }}>{p.industry}</span>
                  </td>
                  <td style={{ padding: "12px" }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: "var(--radius-sm)", background: cl.bg }}>
                      <span style={{ width: 7, height: 7, borderRadius: "50%", background: cl.color, boxShadow: `0 0 6px ${cl.color}` }} />
                      <span style={{ fontWeight: 800, color: cl.color, fontFamily: "var(--font-display)", fontSize: 15 }}>{crs}</span>
                    </div>
                  </td>
                  <td style={{ padding: "12px", color: "var(--text-secondary)", fontFamily: "var(--font-display)", fontWeight: 600 }}>{p.icpScore}</td>
                  <td style={{ padding: "12px", color: "var(--text-secondary)", fontFamily: "var(--font-display)", fontWeight: 600 }}>{p.triggerScore}</td>
                  <td style={{ padding: "12px" }}>
                    <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, border: `1px solid ${STATUS_COLORS[p.status]}40`, color: STATUS_COLORS[p.status], fontWeight: 600 }}>{p.status}</span>
                  </td>
                  <td style={{ padding: "12px", color: "var(--text-muted)", fontSize: 12, maxWidth: 200 }}>{p.nextAction}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="animate-in" style={{ background: "var(--bg-card)", border: "1px solid var(--border-medium)", borderRadius: "var(--radius-lg)", padding: 24, marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>{selected.name}</h3>
              <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>{selected.industry} · {selected.revenue} · {selected.employees} employees · {selected.location}</div>
            </div>
            <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: 20, padding: 4 }}>✕</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
            {(() => { const crs = getCRS(selected); const cl = getClassification(crs); return (
              <div style={{ background: cl.bg, borderRadius: "var(--radius-md)", padding: 14, textAlign: "center" }}>
                <div style={{ fontSize: 10, color: cl.color, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>CRS</div>
                <div style={{ fontSize: 30, fontWeight: 800, color: cl.color, fontFamily: "var(--font-display)" }}>{crs}</div>
                <div style={{ fontSize: 11, color: cl.color, fontWeight: 600 }}>{cl.label}</div>
              </div>
            );})()}
            <div style={{ background: "var(--bg-card)", borderRadius: "var(--radius-md)", padding: 14, textAlign: "center" }}>
              <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>ICP Fit</div>
              <div style={{ fontSize: 30, fontWeight: 800, color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>{selected.icpScore}<span style={{ fontSize: 14, color: "var(--text-muted)" }}>/50</span></div>
              <div style={{ fontSize: 11, color: getIcpTier(selected.icpScore).color, fontWeight: 600 }}>{getIcpTier(selected.icpScore).label}</div>
            </div>
            <div style={{ background: "var(--bg-card)", borderRadius: "var(--radius-md)", padding: 14, textAlign: "center" }}>
              <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>Trigger</div>
              <div style={{ fontSize: 30, fontWeight: 800, color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>{selected.triggerScore}<span style={{ fontSize: 14, color: "var(--text-muted)" }}>/50</span></div>
              <div style={{ fontSize: 11, color: getTriggerHeat(selected.triggerScore).color, fontWeight: 600 }}>{getTriggerHeat(selected.triggerScore).label}</div>
            </div>
            <div style={{ background: "var(--bg-card)", borderRadius: "var(--radius-md)", padding: 14, textAlign: "center" }}>
              <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>Days in Stage</div>
              <div style={{ fontSize: 30, fontWeight: 800, color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>{selected.daysInStage}</div>
              <div style={{ fontSize: 11, color: STATUS_COLORS[selected.status], fontWeight: 600 }}>{selected.status}</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 8 }}>Active Triggers</div>
              {selected.triggers.map((t, i) => (
                <div key={i} style={{ padding: "8px 12px", background: "rgba(239,68,68,0.05)", borderRadius: "var(--radius-sm)", marginBottom: 4, fontSize: 12, color: "#f87171", borderLeft: "2px solid #ef4444" }}>{t}</div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 8 }}>Engagement</div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 2 }}>
                <div><span style={{ color: "var(--text-muted)" }}>Buyer:</span> {selected.buyer}</div>
                <div><span style={{ color: "var(--text-muted)" }}>Ownership:</span> {selected.ownership}</div>
                <div><span style={{ color: "var(--text-muted)" }}>Action:</span> <span style={{ color: "#60a5fa" }}>{selected.nextAction}</span></div>
                <div><span style={{ color: "var(--text-muted)" }}>Conversion:</span> <span style={{ color: "var(--accent-green)" }}>{getClassification(getCRS(selected)).conversion}</span></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════
   TRIGGER FEED TAB
   ═══════════════════════════════════════════ */

function TriggerFeedTab() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? TRIGGER_FEED : TRIGGER_FEED.filter(t => t.urgency === filter);

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        <button onClick={() => setFilter("all")} style={{
          padding: "5px 14px", borderRadius: 20, border: `1px solid ${filter === "all" ? "var(--accent-blue)" : "var(--border-subtle)"}`,
          background: filter === "all" ? "rgba(59,130,246,0.1)" : "transparent",
          color: filter === "all" ? "#93c5fd" : "var(--text-muted)", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)"
        }}>All · {TRIGGER_FEED.length}</button>
        {Object.entries(URGENCY_COLORS).map(([k, c]) => {
          const count = TRIGGER_FEED.filter(t => t.urgency === k).length;
          return (
            <button key={k} onClick={() => setFilter(k)} style={{
              padding: "5px 14px", borderRadius: 20, border: `1px solid ${filter === k ? c : "var(--border-subtle)"}`,
              background: filter === k ? `${c}18` : "transparent",
              color: filter === k ? c : "var(--text-muted)", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)", textTransform: "capitalize"
            }}>{k} · {count}</button>
          );
        })}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {filtered.map((t, i) => (
          <div key={i} className="animate-in" style={{
            display: "flex", gap: 14, padding: "16px 18px",
            background: t.urgency === "hot" ? "rgba(239,68,68,0.03)" : "transparent",
            borderRadius: "var(--radius-md)", borderLeft: `3px solid ${URGENCY_COLORS[t.urgency]}`,
            transition: "background 0.2s", animationDelay: `${i * 0.05}s`
          }}
          onMouseEnter={e => e.currentTarget.style.background = "var(--bg-card-hover)"}
          onMouseLeave={e => e.currentTarget.style.background = t.urgency === "hot" ? "rgba(239,68,68,0.03)" : "transparent"}>
            <div style={{ fontSize: 24, flexShrink: 0, marginTop: 2 }}>{TRIGGER_ICONS[t.type]}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)" }}>{t.company}</span>
                <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 4, background: `${URGENCY_COLORS[t.urgency]}15`, color: URGENCY_COLORS[t.urgency], fontWeight: 700, textTransform: "uppercase" }}>{t.urgency}</span>
                <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 4, background: "rgba(255,255,255,0.04)", color: "var(--text-muted)", fontWeight: 600 }}>{TRIGGER_LABELS[t.type]}</span>
              </div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>{t.detail}</div>
              <div style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 6 }}>{t.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ROI CALCULATOR TAB
   ═══════════════════════════════════════════ */

function ROICalculatorTab() {
  const [headcount, setHeadcount] = useState(50);
  const [avgRate, setAvgRate] = useState(200);
  const [manualPct, setManualPct] = useState(40);
  const [aiRecovery, setAiRecovery] = useState(60);
  const [investmentCost, setInvestmentCost] = useState(250000);

  const totalHours = headcount * 2080;
  const manualHours = totalHours * (manualPct / 100);
  const recoveredHours = manualHours * (aiRecovery / 100);
  const annualSavings = recoveredHours * avgRate;
  const monthlyRun = annualSavings / 12;
  const fteEquivalent = (recoveredHours / 2080).toFixed(1);
  const paybackMonths = Math.ceil(investmentCost / monthlyRun) || 0;
  const threeYearROI = ((annualSavings * 3 - investmentCost) / investmentCost * 100).toFixed(0);

  const projData = Array.from({ length: 12 }, (_, i) => {
    const ramp = i < 2 ? 0 : i < 6 ? 0.15 + (i - 2) * 0.15 : i < 9 ? 0.75 + (i - 6) * 0.05 : 1;
    const monthly = monthlyRun * ramp;
    return { month: `M${i + 1}`, savings: Math.round(monthly), cumulative: 0 };
  });
  projData.forEach((d, i) => { d.cumulative = Math.round((i === 0 ? 0 : projData[i - 1].cumulative) + d.savings); });

  const sliders = [
    { label: "Professional Headcount", value: headcount, set: setHeadcount, min: 10, max: 500, display: `${headcount} people` },
    { label: "Avg Billing / Cost Rate ($/hr)", value: avgRate, set: setAvgRate, min: 50, max: 500, display: `$${avgRate}/hr` },
    { label: "Time on Manual/Repetitive Work", value: manualPct, set: setManualPct, min: 10, max: 80, display: `${manualPct}%` },
    { label: "AI Recovery Potential", value: aiRecovery, set: setAiRecovery, min: 20, max: 80, display: `${aiRecovery}%` },
    { label: "Estimated Transformation Investment", value: investmentCost, set: setInvestmentCost, min: 50000, max: 1000000, display: formatCurrency(investmentCost) },
  ];

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, marginBottom: 28 }}>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 20px", fontFamily: "var(--font-display)" }}>Client Parameters</h3>
          {sliders.map((s, i) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{s.label}</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#60a5fa", fontFamily: "var(--font-display)" }}>{s.display}</span>
              </div>
              <input type="range" min={s.min} max={s.max} value={s.value} onChange={e => s.set(parseInt(e.target.value))} style={{ width: "100%" }} />
            </div>
          ))}
        </div>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 20px", fontFamily: "var(--font-display)" }}>Projected Impact</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "Annual Value", value: formatCurrency(annualSavings), color: "var(--accent-green)", icon: "💰" },
              { label: "Monthly (at scale)", value: formatCurrency(monthlyRun), color: "var(--accent-blue)", icon: "📈" },
              { label: "Hours Recovered/Yr", value: recoveredHours.toLocaleString(), color: "var(--accent-amber)", icon: "⏱" },
              { label: "FTE Equivalent", value: fteEquivalent, color: "var(--accent-purple)", icon: "👥" },
              { label: "Payback Period", value: `${paybackMonths} months`, color: "var(--accent-cyan)", icon: "🔄" },
              { label: "3-Year ROI", value: `${threeYearROI}%`, color: parseInt(threeYearROI) > 200 ? "var(--accent-green)" : "var(--accent-amber)", icon: "🎯" },
            ].map((m, i) => (
              <div key={i} style={{ background: "var(--bg-card)", borderRadius: "var(--radius-md)", padding: 16, border: "1px solid var(--border-subtle)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>{m.label}</div>
                  <span style={{ fontSize: 14 }}>{m.icon}</span>
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: m.color, fontFamily: "var(--font-display)", marginTop: 6 }}>{m.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ background: "var(--bg-card)", borderRadius: "var(--radius-lg)", padding: 24, border: "1px solid var(--border-subtle)" }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 16px", fontFamily: "var(--font-display)" }}>12-Month Value Ramp</h3>
        <div style={{ height: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={projData}>
              <defs>
                <linearGradient id="savGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="cumGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#475569" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#475569" }} axisLine={false} tickLine={false} tickFormatter={v => v >= 1e6 ? `${(v/1e6).toFixed(1)}M` : v >= 1e3 ? `${(v/1e3).toFixed(0)}K` : v} />
              <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 12, color: "#e2e8f0" }} formatter={v => [`$${v.toLocaleString()}`, ""]} />
              <Area type="monotone" dataKey="cumulative" stroke="#3b82f6" fill="url(#cumGrad)" strokeWidth={2} name="Cumulative" />
              <Area type="monotone" dataKey="savings" stroke="#22c55e" fill="url(#savGrad)" strokeWidth={2} name="Monthly" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 10 }}>
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}><span style={{ display: "inline-block", width: 10, height: 3, background: "#3b82f6", marginRight: 6, verticalAlign: "middle", borderRadius: 2 }} />Cumulative savings</span>
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}><span style={{ display: "inline-block", width: 10, height: 3, background: "#22c55e", marginRight: 6, verticalAlign: "middle", borderRadius: 2 }} />Monthly savings</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SCORING MODEL TAB
   ═══════════════════════════════════════════ */

function ScoringModelTab() {
  const [industry, setIndustry] = useState(null);
  const [revenue, setRevenue] = useState(null);
  const [ownership, setOwnership] = useState(null);
  const [tech, setTech] = useState(null);
  const [employees, setEmployees] = useState(null);
  const [multiOffice, setMultiOffice] = useState(null);
  const [buyerAccess, setBuyerAccess] = useState(null);
  const [activeTriggers, setActiveTriggers] = useState({});

  const icpScore = useMemo(() => {
    let s = 0;
    if (industry !== null) s += INDUSTRIES[industry].points;
    if (revenue !== null) s += REVENUE_RANGES[revenue].points;
    if (ownership !== null) s += OWNERSHIP_TYPES[ownership].points;
    if (tech !== null) s += TECH_MATURITY[tech].points;
    if (employees !== null) s += EMPLOYEE_COUNTS[employees].points;
    if (multiOffice !== null) s += MULTI_OFFICE[multiOffice].points;
    if (buyerAccess !== null) s += BUYER_ACCESS[buyerAccess].points;
    return s;
  }, [industry, revenue, ownership, tech, employees, multiOffice, buyerAccess]);

  const triggerScore = useMemo(() => {
    let s = 0;
    Object.entries(activeTriggers).forEach(([id, months]) => {
      const trigger = TRIGGER_TYPES.find(t => t.id === id);
      if (trigger) s += trigger.basePoints * Math.pow(0.5, months / trigger.halfLife);
    });
    return Math.min(50, Math.round(s * 10) / 10);
  }, [activeTriggers]);

  const crs = Math.round((icpScore * triggerScore) / 25 * 10) / 10;
  const cl = getClassification(crs);

  const toggleTrigger = (id) => {
    setActiveTriggers(prev => {
      if (id in prev) { const n = { ...prev }; delete n[id]; return n; }
      return { ...prev, [id]: 0 };
    });
  };

  const resetAll = () => {
    setIndustry(null); setRevenue(null); setOwnership(null); setTech(null);
    setEmployees(null); setMultiOffice(null); setBuyerAccess(null); setActiveTriggers({});
  };

  return (
    <div>
      {/* Score display */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
        <div style={{ background: "var(--bg-card)", borderRadius: "var(--radius-md)", padding: "18px 16px", border: "1px solid var(--border-subtle)", textAlign: "center" }}>
          <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>ICP Fit</div>
          <div style={{ fontSize: 36, fontWeight: 800, color: getIcpTier(icpScore).color, fontFamily: "var(--font-display)", lineHeight: 1.1, marginTop: 6 }}>{icpScore}</div>
          <div style={{ fontSize: 11, color: getIcpTier(icpScore).color, fontWeight: 600 }}>{getIcpTier(icpScore).label}</div>
        </div>
        <div style={{ background: "var(--bg-card)", borderRadius: "var(--radius-md)", padding: "18px 16px", border: "1px solid var(--border-subtle)", textAlign: "center" }}>
          <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>Trigger Intensity</div>
          <div style={{ fontSize: 36, fontWeight: 800, color: getTriggerHeat(triggerScore).color, fontFamily: "var(--font-display)", lineHeight: 1.1, marginTop: 6 }}>{triggerScore}</div>
          <div style={{ fontSize: 11, color: getTriggerHeat(triggerScore).color, fontWeight: 600 }}>{getTriggerHeat(triggerScore).label}</div>
        </div>
        <div style={{ background: cl.bg, borderRadius: "var(--radius-md)", padding: "18px 16px", border: `2px solid ${cl.color}`, textAlign: "center" }}>
          <div style={{ fontSize: 10, color: cl.color, fontWeight: 700, textTransform: "uppercase" }}>CRS</div>
          <div style={{ fontSize: 36, fontWeight: 800, color: cl.color, fontFamily: "var(--font-display)", lineHeight: 1.1, marginTop: 6 }}>{crs}</div>
          <div style={{ fontSize: 11, color: cl.color, fontWeight: 600 }}>{cl.label} · {cl.conversion}</div>
        </div>
      </div>

      {crs > 0 && (
        <div className="animate-in" style={{ background: "var(--bg-card)", borderRadius: "var(--radius-sm)", padding: "12px 16px", marginBottom: 24, borderLeft: `3px solid ${cl.color}`, fontSize: 13, color: "var(--text-secondary)" }}>
          <strong style={{ color: cl.color }}>Recommended Action:</strong> {cl.action}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
        <div>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 16px", fontFamily: "var(--font-display)" }}>ICP Fit Scoring</h3>
          <SelectGroup label="Industry" options={INDUSTRIES} value={industry} onChange={setIndustry} />
          <SelectGroup label="Revenue" options={REVENUE_RANGES} value={revenue} onChange={setRevenue} />
          <SelectGroup label="Ownership" options={OWNERSHIP_TYPES} value={ownership} onChange={setOwnership} />
          <SelectGroup label="Tech Maturity" options={TECH_MATURITY} value={tech} onChange={setTech} />
          <SelectGroup label="Employees" options={EMPLOYEE_COUNTS} value={employees} onChange={setEmployees} />
          <SelectGroup label="Office Footprint" options={MULTI_OFFICE} value={multiOffice} onChange={setMultiOffice} />
          <SelectGroup label="Buyer Access" options={BUYER_ACCESS} value={buyerAccess} onChange={setBuyerAccess} />
        </div>
        <div>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 16px", fontFamily: "var(--font-display)" }}>Trigger Events</h3>
          <p style={{ fontSize: 12, color: "var(--text-muted)", margin: "0 0 14px" }}>Toggle triggers and adjust months since event. Points decay over time.</p>
          {TRIGGER_TYPES.map(trigger => {
            const isActive = trigger.id in activeTriggers;
            const months = activeTriggers[trigger.id] ?? 0;
            const decayed = isActive ? Math.round(trigger.basePoints * Math.pow(0.5, months / trigger.halfLife) * 10) / 10 : 0;
            return (
              <div key={trigger.id} style={{ background: isActive ? "var(--bg-card)" : "transparent", border: `1px solid ${isActive ? "var(--border-medium)" : "var(--border-subtle)"}`, borderRadius: "var(--radius-sm)", padding: "10px 14px", marginBottom: 6, transition: "all 0.15s" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }} onClick={() => toggleTrigger(trigger.id)}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 18, height: 18, borderRadius: 4, border: `2px solid ${isActive ? "var(--accent-blue)" : "var(--text-muted)"}`, background: isActive ? "var(--accent-blue)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "white", flexShrink: 0 }}>{isActive ? "✓" : ""}</div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: isActive ? "var(--text-primary)" : "var(--text-secondary)" }}>{trigger.name}</div>
                      <div style={{ fontSize: 10, color: "var(--text-dim)" }}>Base: {trigger.basePoints}pt · Half-life: {trigger.halfLife}mo</div>
                    </div>
                  </div>
                  {isActive && <div style={{ fontSize: 18, fontWeight: 800, color: decayed >= trigger.basePoints * 0.5 ? "var(--accent-green)" : decayed >= trigger.basePoints * 0.25 ? "var(--accent-amber)" : "var(--accent-red)", fontFamily: "var(--font-display)" }}>{decayed}</div>}
                </div>
                {isActive && (
                  <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 10 }} onClick={e => e.stopPropagation()}>
                    <span style={{ fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap" }}>Months ago:</span>
                    <input type="range" min={0} max={24} value={months} onChange={e => setActiveTriggers(p => ({ ...p, [trigger.id]: parseInt(e.target.value) }))} style={{ flex: 1 }} />
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#93c5fd", minWidth: 24, textAlign: "right", fontFamily: "var(--font-display)" }}>{months}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <button onClick={resetAll} style={{ marginTop: 20, width: "100%", padding: 12, borderRadius: "var(--radius-sm)", border: "1px solid var(--border-subtle)", background: "var(--bg-card)", color: "var(--text-secondary)", fontSize: 13, cursor: "pointer", fontFamily: "var(--font-body)" }}>Reset All Scores</button>
    </div>
  );
}

/* ═══════════════════════════════════════════
   OUTREACH TAB
   ═══════════════════════════════════════════ */

function OutreachTab() {
  const [expanded, setExpanded] = useState(0);
  return (
    <div>
      <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: "0 0 20px", lineHeight: 1.6 }}>
        Every outreach follows the same structure: <strong style={{ color: "var(--text-primary)" }}>Trigger acknowledgment → Relevance bridge → Credibility proof → Low-friction ask</strong>
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {OUTREACH_TEMPLATES.map((t, i) => (
          <div key={i} style={{ background: "var(--bg-card)", border: `1px solid ${expanded === i ? "var(--border-medium)" : "var(--border-subtle)"}`, borderRadius: "var(--radius-md)", overflow: "hidden", transition: "border-color 0.2s" }}>
            <div style={{ padding: "16px 20px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between" }}
              onClick={() => setExpanded(expanded === i ? -1 : i)}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 22 }}>{t.icon}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>{t.trigger}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Subject: {t.subject}</div>
                </div>
              </div>
              <span style={{ color: "var(--text-muted)", fontSize: 18, transform: expanded === i ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▾</span>
            </div>
            {expanded === i && (
              <div className="animate-in" style={{ padding: "0 20px 20px", borderTop: "1px solid var(--border-subtle)" }}>
                <div style={{ background: "var(--bg-secondary)", borderRadius: "var(--radius-sm)", padding: 16, marginTop: 16, fontFamily: "var(--font-body)", fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7, whiteSpace: "pre-line" }}>
                  {t.body}
                </div>
                <div style={{ marginTop: 12, padding: "10px 14px", background: "rgba(59,130,246,0.06)", borderRadius: "var(--radius-sm)", fontSize: 12, color: "#60a5fa", borderLeft: "2px solid var(--accent-blue)" }}>
                  <strong>Timing note:</strong> {t.notes}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   WEEKLY PLANNER TAB
   ═══════════════════════════════════════════ */

function WeeklyPlannerTab() {
  const TASK_COLORS = {
    analysis: { bg: "rgba(59,130,246,0.08)", color: "#60a5fa", label: "Analysis" },
    scoring: { bg: "rgba(168,85,247,0.08)", color: "#c084fc", label: "Scoring" },
    planning: { bg: "rgba(34,197,94,0.08)", color: "#4ade80", label: "Planning" },
    outreach: { bg: "rgba(239,68,68,0.08)", color: "#f87171", label: "Outreach" },
    monitoring: { bg: "rgba(245,158,11,0.08)", color: "#fbbf24", label: "Monitoring" },
  };

  const totalMinutes = WEEKLY_TASKS.reduce((s, d) => s + d.tasks.reduce((ts, t) => ts + parseInt(t.duration), 0), 0);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>Weekly Operating Rhythm</h3>
          <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--text-muted)" }}>Total weekly commitment: {Math.round(totalMinutes / 60 * 10) / 10} hours across 50 accounts</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.entries(TASK_COLORS).map(([k, v]) => (
            <span key={k} style={{ fontSize: 10, padding: "3px 8px", borderRadius: 4, background: v.bg, color: v.color, fontWeight: 600 }}>{v.label}</span>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
        {WEEKLY_TASKS.map((day, di) => (
          <div key={di} style={{ background: "var(--bg-card)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)", overflow: "hidden" }}>
            <div style={{ padding: "12px 14px", borderBottom: "1px solid var(--border-subtle)", background: "rgba(255,255,255,0.02)" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>{day.day}</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{day.tasks.reduce((s, t) => s + parseInt(t.duration), 0)} min</div>
            </div>
            <div style={{ padding: 8 }}>
              {day.tasks.map((task, ti) => {
                const tc = TASK_COLORS[task.type];
                return (
                  <div key={ti} style={{ padding: "8px 10px", marginBottom: 4, borderRadius: "var(--radius-sm)", background: tc.bg, borderLeft: `2px solid ${tc.color}` }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.4 }}>{task.task}</div>
                    <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 4 }}>{task.time} · {task.duration}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ANALYTICS TAB
   ═══════════════════════════════════════════ */

function AnalyticsTab() {
  const industryData = useMemo(() => {
    const map = {};
    PROSPECTS.forEach(p => { map[p.industry] = (map[p.industry] || 0) + 1; });
    return Object.entries(map).map(([name, count]) => ({ name: name.length > 20 ? name.slice(0, 20) + "…" : name, count })).sort((a, b) => b.count - a.count);
  }, []);

  const statusData = useMemo(() => {
    const map = {};
    PROSPECTS.forEach(p => { map[p.status] = (map[p.status] || 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value })).sort((a, b) => STATUS_ORDER[a.name] - STATUS_ORDER[b.name]);
  }, []);

  const crsData = useMemo(() => {
    const b = [{ range: "80+", count: 0, color: "#ef4444" }, { range: "60–79", count: 0, color: "#f97316" }, { range: "40–59", count: 0, color: "#eab308" }, { range: "20–39", count: 0, color: "#3b82f6" }, { range: "<20", count: 0, color: "#6b7280" }];
    PROSPECTS.forEach(p => { const c = getCRS(p); if (c >= 80) b[0].count++; else if (c >= 60) b[1].count++; else if (c >= 40) b[2].count++; else if (c >= 20) b[3].count++; else b[4].count++; });
    return b;
  }, []);

  const tierData = useMemo(() => {
    const tiers = { 1: { hot: 0, warm: 0, cold: 0 }, 2: { hot: 0, warm: 0, cold: 0 }, 3: { hot: 0, warm: 0, cold: 0 } };
    PROSPECTS.forEach(p => {
      const c = getCRS(p);
      if (c >= 60) tiers[p.tier].hot++; else if (c >= 40) tiers[p.tier].warm++; else tiers[p.tier].cold++;
    });
    return Object.entries(tiers).map(([tier, data]) => ({ name: `Tier ${tier}`, ...data }));
  }, []);

  const PIE_COLORS = ["#22c55e", "#3b82f6", "#a855f7", "#f59e0b", "#6b7280"];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <div style={{ background: "var(--bg-card)", borderRadius: "var(--radius-lg)", padding: 22, border: "1px solid var(--border-subtle)" }}>
        <h3 style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", margin: "0 0 16px", textTransform: "uppercase", letterSpacing: "0.06em" }}>CRS Distribution</h3>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={crsData}>
              <XAxis dataKey="range" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 12, color: "#e2e8f0" }} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>{crsData.map((d, i) => <Cell key={i} fill={d.color} />)}</Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ background: "var(--bg-card)", borderRadius: "var(--radius-lg)", padding: 22, border: "1px solid var(--border-subtle)" }}>
        <h3 style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", margin: "0 0 16px", textTransform: "uppercase", letterSpacing: "0.06em" }}>Pipeline by Status</h3>
        <div style={{ height: 200, display: "flex", alignItems: "center" }}>
          <ResponsiveContainer width="55%" height="100%">
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={40} outerRadius={72} paddingAngle={3} dataKey="value">
                {statusData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 12, color: "#e2e8f0" }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ flex: 1 }}>
            {statusData.map((s, i) => (
              <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: PIE_COLORS[i], flexShrink: 0 }} />
                <span style={{ fontSize: 11, color: "var(--text-secondary)", flex: 1 }}>{s.name}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: "var(--bg-card)", borderRadius: "var(--radius-lg)", padding: 22, border: "1px solid var(--border-subtle)" }}>
        <h3 style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", margin: "0 0 16px", textTransform: "uppercase", letterSpacing: "0.06em" }}>By Industry</h3>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={industryData} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={150} />
              <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 12, color: "#e2e8f0" }} />
              <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ background: "var(--bg-card)", borderRadius: "var(--radius-lg)", padding: 22, border: "1px solid var(--border-subtle)" }}>
        <h3 style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", margin: "0 0 16px", textTransform: "uppercase", letterSpacing: "0.06em" }}>Tier × Temperature</h3>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={tierData}>
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 12, color: "#e2e8f0" }} />
              <Legend wrapperStyle={{ fontSize: 11, color: "#94a3b8" }} />
              <Bar dataKey="hot" stackId="a" fill="#ef4444" radius={[0, 0, 0, 0]} />
              <Bar dataKey="warm" stackId="a" fill="#f59e0b" />
              <Bar dataKey="cold" stackId="a" fill="#6b7280" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════ */

export default function App() {
  const [tab, setTab] = useState("pipeline");

  const hotCount = PROSPECTS.filter(p => getCRS(p) >= 60).length;
  const meetingsBooked = PROSPECTS.filter(p => p.status === "Meeting Booked").length;
  const avgCrs = Math.round(PROSPECTS.reduce((s, p) => s + getCRS(p), 0) / PROSPECTS.length * 10) / 10;

  const tabs = [
    { id: "pipeline", label: "Pipeline", icon: "◉" },
    { id: "triggers", label: "Trigger Feed", icon: "⚡" },
    { id: "roi", label: "ROI Calculator", icon: "◈" },
    { id: "scoring", label: "Scoring Model", icon: "⊕" },
    { id: "outreach", label: "Outreach", icon: "✉" },
    { id: "planner", label: "Weekly Plan", icon: "◫" },
    { id: "analytics", label: "Analytics", icon: "◐" },
  ];

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* ─── Header ─── */}
      <header style={{ padding: "18px 28px", borderBottom: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--bg-secondary)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, fontWeight: 900, color: "white", fontFamily: "var(--font-display)" }}>x</div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>xsparks.ai</div>
            <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em" }}>Agentic Sales Intelligence Platform</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="pulse" style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent-green)", boxShadow: "0 0 8px var(--accent-green)" }} />
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Live · {PROSPECTS.length} prospects · {TRIGGER_FEED.length} triggers detected</span>
        </div>
      </header>

      <div style={{ padding: "24px 28px" }}>
        {/* ─── Metrics ─── */}
        <div style={{ display: "flex", gap: 14, marginBottom: 24, flexWrap: "wrap" }}>
          <MetricCard label="Total Prospects" value={PROSPECTS.length} sub="Across 8 industries" icon="📊" />
          <MetricCard label="Hot Leads" value={hotCount} sub="CRS 60+ ready for outreach" accent="var(--accent-red)" icon="🔥" />
          <MetricCard label="Meetings Booked" value={meetingsBooked} sub="This week" accent="var(--accent-green)" icon="📅" />
          <MetricCard label="Avg Pipeline CRS" value={avgCrs} sub="Pipeline health score" accent="var(--accent-blue)" icon="📈" />
          <MetricCard label="Active Triggers" value={TRIGGER_FEED.length} sub="Detected last 7 days" accent="var(--accent-amber)" icon="⚡" />
        </div>

        {/* ─── Tabs ─── */}
        <nav style={{ display: "flex", gap: 2, marginBottom: 24, borderBottom: "1px solid var(--border-subtle)", overflowX: "auto" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "11px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", border: "none",
              background: "transparent", color: tab === t.id ? "var(--text-primary)" : "var(--text-muted)",
              borderBottom: tab === t.id ? "2px solid var(--accent-blue)" : "2px solid transparent",
              fontFamily: "var(--font-body)", transition: "all 0.15s", marginBottom: -1, whiteSpace: "nowrap",
              flexShrink: 0
            }}>
              <span style={{ marginRight: 6, opacity: 0.7 }}>{t.icon}</span>{t.label}
            </button>
          ))}
        </nav>

        {/* ─── Content ─── */}
        <div className="animate-in" key={tab}>
          {tab === "pipeline" && <PipelineTab />}
          {tab === "triggers" && <TriggerFeedTab />}
          {tab === "roi" && <ROICalculatorTab />}
          {tab === "scoring" && <ScoringModelTab />}
          {tab === "outreach" && <OutreachTab />}
          {tab === "planner" && <WeeklyPlannerTab />}
          {tab === "analytics" && <AnalyticsTab />}
        </div>
      </div>

      {/* ─── Footer ─── */}
      <footer style={{ padding: "20px 28px", borderTop: "1px solid var(--border-subtle)", marginTop: 40, textAlign: "center" }}>
        <div style={{ fontSize: 11, color: "var(--text-dim)" }}>xsparks.ai — Agentic Sales Intelligence Platform · Demo Build · May 2026</div>
      </footer>
    </div>
  );
}
