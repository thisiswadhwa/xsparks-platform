// ════════════════════════════════════════
//  PROSPECT DATA
// ════════════════════════════════════════

export const PROSPECTS = [
  { id: 1, name: "Archer & Bloom LLP", industry: "Accounting & Audit", tier: 1, revenue: "$82M", employees: 420, ownership: "PE-backed (Summit Partners)", icpScore: 46, triggerScore: 37, triggers: ["PE Acquisition (2 mo ago)", "New COO hired (1 mo ago)"], status: "Meeting Booked", location: "Chicago, IL", buyer: "Sarah Chen, COO", nextAction: "Discovery call May 22", daysInStage: 4 },
  { id: 2, name: "Whitfield Legal Group", industry: "Legal Services", tier: 1, revenue: "$145M", employees: 680, ownership: "PE-backed (Lightyear)", icpScore: 48, triggerScore: 32, triggers: ["Competitor AI announcement (1 mo ago)", "Hiring freeze detected"], status: "Outreach Sent", location: "New York, NY", buyer: "David Park, Managing Partner", nextAction: "Follow-up email May 23", daysInStage: 7 },
  { id: 3, name: "Meridian Consulting", industry: "Management Consulting", tier: 2, revenue: "$67M", employees: 310, ownership: "Founder-led", icpScore: 38, triggerScore: 27, triggers: ["Failed RPA initiative (4 mo ago)", "Revenue decline Q1"], status: "Qualified", location: "Boston, MA", buyer: "James Liu, Head of Operations", nextAction: "Send diagnostic proposal", daysInStage: 12 },
  { id: 4, name: "TalentBridge Staffing", industry: "Staffing & Recruitment", tier: 2, revenue: "$195M", employees: 890, ownership: "PE-backed (Audax)", icpScore: 42, triggerScore: 30, triggers: ["PE Acquisition (3 mo ago)", "Attrition spike — 5 senior departures"], status: "Meeting Booked", location: "Atlanta, GA", buyer: "Rachel Torres, VP Operations", nextAction: "On-site workshop May 28", daysInStage: 3 },
  { id: 5, name: "Pennington & Associates", industry: "Accounting & Audit", tier: 1, revenue: "$54M", employees: 280, ownership: "Founder-led", icpScore: 39, triggerScore: 22, triggers: ["New PCAOB standards deadline", "Board pressure for AI strategy"], status: "Nurture", location: "Dallas, TX", buyer: "Michael Dunn, Managing Partner", nextAction: "Send industry report", daysInStage: 21 },
  { id: 6, name: "Forge & Foundry Creative", industry: "Marketing & Advertising", tier: 2, revenue: "$38M", employees: 195, ownership: "Founder-led", icpScore: 33, triggerScore: 25, triggers: ["Lost major client (Unilever)", "Competitor announced AI tools"], status: "Outreach Sent", location: "Los Angeles, CA", buyer: "Nina Chowdhury, CEO", nextAction: "LinkedIn follow-up", daysInStage: 9 },
  { id: 7, name: "Vanguard Wealth Advisors", industry: "Financial Advisory", tier: 3, revenue: "$120M", employees: 340, ownership: "PE-backed (Alpine)", icpScore: 41, triggerScore: 15, triggers: ["New SEC fiduciary rule deadline"], status: "Nurture", location: "Denver, CO", buyer: "Tom Bradley, COO", nextAction: "Automated nurture — monthly insights", daysInStage: 35 },
  { id: 8, name: "Redline Insurance Group", industry: "Insurance", tier: 3, revenue: "$210M", employees: 1100, ownership: "Corporate subsidiary", icpScore: 30, triggerScore: 18, triggers: ["Hiring freeze (1 mo ago)", "Revenue flat YoY"], status: "Monitor", location: "Hartford, CT", buyer: "Unknown — researching", nextAction: "Identify buyer contact", daysInStage: 14 },
  { id: 9, name: "Nexus IT Solutions", industry: "IT Services / MSPs", tier: 3, revenue: "$48M", employees: 260, ownership: "Founder-led", icpScore: 35, triggerScore: 20, triggers: ["Failed ServiceNow implementation", "New CTO hired (2 mo ago)"], status: "Qualified", location: "Austin, TX", buyer: "Priya Sharma, CTO", nextAction: "Technical discovery call", daysInStage: 8 },
  { id: 10, name: "Clarke & Hartwell LLP", industry: "Legal Services", tier: 1, revenue: "$92M", employees: 410, ownership: "PE-backed (Riverside)", icpScore: 47, triggerScore: 35, triggers: ["PE Acquisition (1 mo ago)", "Major competitor launched AI review tool", "3 senior associates departed"], status: "Meeting Booked", location: "Washington, DC", buyer: "Elena Vasquez, COO", nextAction: "Diagnostic proposal presentation May 24", daysInStage: 2 },
  { id: 11, name: "Apex Talent Group", industry: "Staffing & Recruitment", tier: 2, revenue: "$76M", employees: 380, ownership: "PE-backed (Genstar)", icpScore: 43, triggerScore: 12, triggers: ["Board AI pressure"], status: "Nurture", location: "Phoenix, AZ", buyer: "Derek Huang, VP Strategy", nextAction: "Quarterly check-in", daysInStage: 42 },
  { id: 12, name: "Hartley & Monroe CPAs", industry: "Accounting & Audit", tier: 1, revenue: "$31M", employees: 165, ownership: "Founder-led", icpScore: 34, triggerScore: 28, triggers: ["New managing partner (1 mo ago)", "Competitor merged with AI-first firm"], status: "Outreach Sent", location: "Minneapolis, MN", buyer: "Karen Osei, Managing Partner", nextAction: "Warm intro via referral partner", daysInStage: 5 },
];

// ════════════════════════════════════════
//  TRIGGER FEED
// ════════════════════════════════════════

export const TRIGGER_FEED = [
  { time: "2 hours ago", type: "pe", company: "Clarke & Hartwell LLP", detail: "Riverside Partners completed acquisition — $92M deal. 100-day value creation window opens now.", urgency: "hot" },
  { time: "5 hours ago", type: "leadership", company: "Hartley & Monroe CPAs", detail: "Karen Osei appointed Managing Partner, replacing retiring founder. First external leader in firm history.", urgency: "hot" },
  { time: "1 day ago", type: "competitor", company: "Whitfield Legal Group", detail: "Direct competitor Morrison & Foerster announced partnership with AI legal tech startup. Press coverage in Am Law.", urgency: "warm" },
  { time: "1 day ago", type: "attrition", company: "TalentBridge Staffing", detail: "5th senior recruiter departure in 90 days detected via LinkedIn. VP Talent Acquisition role reposted for 3rd time.", urgency: "warm" },
  { time: "2 days ago", type: "hiring", company: "Redline Insurance Group", detail: "Active job postings dropped from 34 to 8 in 30 days. Hiring freeze likely in effect. Budget reallocation signal.", urgency: "developing" },
  { time: "3 days ago", type: "regulatory", company: "Pennington & Associates", detail: "PCAOB AS 1000 effective date approaching — 8 months out. Compliance workload spike expected for mid-market firms.", urgency: "developing" },
  { time: "3 days ago", type: "client_loss", company: "Forge & Foundry Creative", detail: "Unilever account ($4.2M annual) moved to WPP agency. Revenue impacted ~11%. Cost pressure building.", urgency: "warm" },
  { time: "4 days ago", type: "failed_tech", company: "Nexus IT Solutions", detail: "ServiceNow implementation abandoned after 8 months. ~$380K sunk cost. New CTO Priya Sharma reviewing automation strategy.", urgency: "warm" },
  { time: "5 days ago", type: "revenue", company: "Meridian Consulting", detail: "Q1 revenue down 8% YoY per industry ranking. Dropped from #47 to #62 in Consulting Magazine Top 100.", urgency: "developing" },
  { time: "1 week ago", type: "pe", company: "Archer & Bloom LLP", detail: "Summit Partners acquisition completed 2 months ago. New COO Sarah Chen started building value creation plan.", urgency: "hot" },
];

// ════════════════════════════════════════
//  SCORING MODEL DATA
// ════════════════════════════════════════

export const INDUSTRIES = [
  { name: "Accounting & Audit", tier: 1, points: 10 },
  { name: "Legal Services", tier: 1, points: 10 },
  { name: "Management Consulting", tier: 2, points: 7 },
  { name: "Staffing & Recruitment", tier: 2, points: 7 },
  { name: "Marketing & Advertising", tier: 2, points: 7 },
  { name: "Financial Advisory", tier: 3, points: 5 },
  { name: "Insurance", tier: 3, points: 5 },
  { name: "IT Services / MSPs", tier: 3, points: 5 },
];

export const REVENUE_RANGES = [
  { label: "$50M – $300M (sweet spot)", points: 8 },
  { label: "$20M – $50M", points: 5 },
  { label: "$300M – $500M", points: 4 },
  { label: "Outside range", points: 0 },
];

export const OWNERSHIP_TYPES = [
  { label: "PE/VC-backed (active mandate)", points: 8 },
  { label: "Founder-led, growth-minded", points: 5 },
  { label: "Corporate / passive ownership", points: 2 },
];

export const TECH_MATURITY = [
  { label: "Cloud-adopted, no AI team", points: 8 },
  { label: "Some automation, exploring AI", points: 5 },
  { label: "On-premise / paper-heavy", points: 1 },
];

export const EMPLOYEE_COUNTS = [
  { label: "200 – 2,000", points: 5 },
  { label: "50 – 200 or 2,000 – 5,000", points: 3 },
  { label: "Outside range", points: 0 },
];

export const MULTI_OFFICE = [
  { label: "3+ US locations", points: 4 },
  { label: "1 – 2 locations", points: 2 },
];

export const BUYER_ACCESS = [
  { label: "Direct to COO / Managing Partner", points: 7 },
  { label: "Mid-level introduction", points: 4 },
  { label: "Cold outreach only", points: 2 },
];

export const TRIGGER_TYPES = [
  { id: "pe", name: "PE/VC Acquisition", basePoints: 15, halfLife: 6, peakWindow: "60–120 days post-close" },
  { id: "coo", name: "New COO / Ops Leader", basePoints: 12, halfLife: 4, peakWindow: "30–90 days after start" },
  { id: "failed", name: "Failed Tech Initiative", basePoints: 12, halfLife: 8, peakWindow: "3–6 months post-failure" },
  { id: "competitor", name: "Competitor AI Announcement", basePoints: 10, halfLife: 2, peakWindow: "0–30 days" },
  { id: "regulatory", name: "Regulatory / Compliance Change", basePoints: 10, halfLife: 12, peakWindow: "6–12 mo before deadline" },
  { id: "freeze", name: "Hiring Freeze Signal", basePoints: 8, halfLife: 3, peakWindow: "0–60 days" },
  { id: "clientloss", name: "Major Client Loss", basePoints: 8, halfLife: 4, peakWindow: "30–90 days" },
  { id: "attrition", name: "Visible Attrition Spike", basePoints: 7, halfLife: 3, peakWindow: "3+ departures in 90 days" },
  { id: "board", name: "Board / Investor AI Pressure", basePoints: 7, halfLife: 12, peakWindow: "Ongoing" },
  { id: "revenue", name: "Revenue Decline / Ranking Drop", basePoints: 6, halfLife: 4, peakWindow: "30–90 days" },
];

// ════════════════════════════════════════
//  WEEKLY PLANNER DATA
// ════════════════════════════════════════

export const WEEKLY_TASKS = [
  { day: "Monday", tasks: [
    { time: "9:00 AM", task: "Review trigger alerts from past week", duration: "20 min", type: "analysis" },
    { time: "9:20 AM", task: "Update CRS scores for all active prospects", duration: "15 min", type: "scoring" },
    { time: "9:35 AM", task: "Identify top 5 outreach targets for the week", duration: "10 min", type: "planning" },
  ]},
  { day: "Tuesday", tasks: [
    { time: "9:00 AM", task: "Craft trigger-specific outreach — Prospect #1–3", duration: "30 min", type: "outreach" },
    { time: "9:30 AM", task: "Craft trigger-specific outreach — Prospect #4–5", duration: "20 min", type: "outreach" },
    { time: "2:00 PM", task: "Follow up on outstanding meeting requests", duration: "15 min", type: "outreach" },
  ]},
  { day: "Wednesday", tasks: [
    { time: "9:00 AM", task: "Monitor trade publications & regulatory updates", duration: "20 min", type: "monitoring" },
    { time: "10:00 AM", task: "Update prospect tracker with new intel", duration: "10 min", type: "analysis" },
  ]},
  { day: "Thursday", tasks: [
    { time: "9:00 AM", task: "LinkedIn scan — leadership changes & hiring signals", duration: "20 min", type: "monitoring" },
    { time: "2:00 PM", task: "Prep materials for any scheduled discovery calls", duration: "30 min", type: "planning" },
  ]},
  { day: "Friday", tasks: [
    { time: "9:00 AM", task: "Referral partner check-in (2–3 partners)", duration: "30 min", type: "outreach" },
    { time: "9:30 AM", task: "Weekly pipeline review & CRS recalculation", duration: "15 min", type: "scoring" },
    { time: "10:00 AM", task: "Update tracker with referral network intel", duration: "10 min", type: "analysis" },
  ]},
];

export const OUTREACH_TEMPLATES = [
  {
    trigger: "PE/VC Acquisition",
    icon: "🏦",
    subject: "Congrats on the [PE firm] partnership",
    body: `Congrats on the [PE firm] partnership. The first 100 days are usually about identifying where the biggest operational leverage is.\n\nWe recently helped [similar firm] compress their [workflow] by [X%] within 90 days of their acquisition — happy to share what we learned if useful.\n\nWorth a 20-minute call?`,
    notes: "Send 60–90 days post-close. Reference the specific PE firm and their thesis if known."
  },
  {
    trigger: "New Leadership",
    icon: "👤",
    subject: "Welcome to [Company] — operational patterns in [industry]",
    body: `Saw you joined [Company] as [title] — exciting move. The first 90 days are usually when the biggest operational wins get identified.\n\nWe've worked with [X] firms in [industry] on exactly the kind of process transformation that tends to be on a new [title]'s radar.\n\nIf relevant, happy to share what patterns we've seen.`,
    notes: "Send 30–60 days after start date. Reference their specific role and industry."
  },
  {
    trigger: "Competitor Announcement",
    icon: "⚔️",
    subject: "Re: [Competitor]'s AI announcement — what's real vs. hype",
    body: `You may have seen [Competitor]'s announcement about their AI initiative last week.\n\nWe've been working with firms in [industry] on similar transformations and have a good read on what's working and what's hype.\n\nHappy to share a candid 15-minute perspective — no pitch, just intelligence.`,
    notes: "Send within 2 weeks of announcement. Frame as intelligence sharing, not selling."
  },
  {
    trigger: "Hiring Freeze / Attrition",
    icon: "❄️",
    subject: "Maintaining output quality without headcount growth",
    body: `I've been following [Company] — it looks like the team has been navigating some capacity challenges.\n\nWe've been helping similar [industry] firms find ways to maintain output quality without proportional headcount growth.\n\nIf that resonates, I'd value 20 minutes to share what's working.`,
    notes: "Be sensitive — don't directly reference layoffs or specific departures."
  },
  {
    trigger: "Regulatory Change",
    icon: "📋",
    subject: "[Regulation] compliance — what [industry] firms are automating",
    body: `With [specific regulation] taking effect in [timeframe], I imagine the compliance workload is starting to compound.\n\nWe recently helped [similar firm] automate [X%] of their [compliance workflow] — took their team from [before metric] to [after metric].\n\nWorth a quick conversation?`,
    notes: "Send 6–12 months before deadline. Reference specific regulation and quantified outcomes."
  },
];

// ════════════════════════════════════════
//  CONSTANTS
// ════════════════════════════════════════

export const TRIGGER_ICONS = {
  pe: "🏦", leadership: "👤", competitor: "⚔️", attrition: "🚪",
  hiring: "❄️", regulatory: "📋", client_loss: "📉", failed_tech: "⚠️", revenue: "💰"
};

export const TRIGGER_LABELS = {
  pe: "PE/M&A", leadership: "Leadership", competitor: "Competitive", attrition: "Attrition",
  hiring: "Hiring Freeze", regulatory: "Regulatory", client_loss: "Client Loss",
  failed_tech: "Failed Initiative", revenue: "Revenue"
};

export const URGENCY_COLORS = { hot: "#ef4444", warm: "#f59e0b", developing: "#3b82f6" };

export const STATUS_COLORS = {
  "Meeting Booked": "#22c55e", "Outreach Sent": "#3b82f6",
  "Qualified": "#a855f7", "Nurture": "#f59e0b", "Monitor": "#6b7280"
};

export const STATUS_ORDER = {
  "Meeting Booked": 0, "Outreach Sent": 1, "Qualified": 2, "Nurture": 3, "Monitor": 4
};
