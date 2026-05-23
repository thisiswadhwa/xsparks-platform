export function getCRS(p) {
  return Math.round((p.icpScore * p.triggerScore) / 25 * 10) / 10;
}

export function getClassification(crs) {
  if (crs >= 80) return { label: "RED HOT", color: "#ef4444", bg: "rgba(239,68,68,0.1)", action: "Founder-led outreach this week", conversion: "15–25%" };
  if (crs >= 60) return { label: "HOT", color: "#f97316", bg: "rgba(249,115,22,0.08)", action: "Senior outreach within 2 weeks", conversion: "8–15%" };
  if (crs >= 40) return { label: "WARM", color: "#eab308", bg: "rgba(234,179,8,0.08)", action: "Structured nurture sequence", conversion: "3–8%" };
  if (crs >= 20) return { label: "DEVELOPING", color: "#3b82f6", bg: "rgba(59,130,246,0.08)", action: "Automated nurture, monitor triggers", conversion: "1–3%" };
  return { label: "MONITOR", color: "#6b7280", bg: "rgba(107,114,128,0.06)", action: "Passive tracking only", conversion: "<1%" };
}

export function getIcpTier(score) {
  if (score >= 40) return { label: "Tier A", color: "#22c55e" };
  if (score >= 30) return { label: "Tier B", color: "#eab308" };
  if (score >= 20) return { label: "Tier C", color: "#f97316" };
  return { label: "Disqualify", color: "#ef4444" };
}

export function getTriggerHeat(score) {
  if (score >= 30) return { label: "Hot", color: "#ef4444" };
  if (score >= 20) return { label: "Warm", color: "#f97316" };
  if (score >= 10) return { label: "Developing", color: "#eab308" };
  return { label: "Cold", color: "#6b7280" };
}

export function formatCurrency(n) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
  return `$${n.toFixed(0)}`;
}
