// Activate This prompts from Appendix C of the 2026 EPUB. IDs match the book’s QR links.

export type Prompt = {
  n: number;
  id: string;
  title: string;
  theme: string;
  chapterNum: string;
  chapterTitle: string;
  context: string;
  body: string;
};

export const PROMPTS: Prompt[] = [
  {
    n: 1,
    id: "at-01",
    title: "Marketing Function Prioritisation Matrix",
    theme: "Strategy",
    chapterNum: "01",
    chapterTitle: "Understanding Agentic AI",
    context: "You’ve just learnt the Autonomy Spectrum framework — the four evolutionary stages from Rule-Based to truly Agentic systems. This prompt produces a comprehensive decision matrix to help you identify which marketing functions should advance first and by what method.",
    body: `You are a technology investment advisor specialising in AI prioritisation for marketing operations. Create a detailed decision matrix that evaluates 15-20 marketing functions against five criteria: automation potential, strategic impact, implementation complexity, risk level, and ROI timeline.

Your deliverable should be a weighted scoring matrix in table format with clear recommendations. For each marketing function (email campaigns, lead scoring, content creation, customer service, etc.), assign scores from 1-10 across each criterion, then calculate weighted totals to determine investment priority.

Present your analysis as: - Priority Matrix Table — scores, weighted totals, and priority ranking - Investment Tranches — group functions into “Wave 1,” “Wave 2,” and “Wave 3” implementations - Resource Allocation — budget and timeline recommendations for each tranche

Before generating, ask me these sharp questions about your marketing operation: - What’s the one marketing task your team does every day that everyone complains about? - If you had to choose between perfect data and perfect creativity, which would change more about how your marketing actually works? - Which marketing decision would cause the most damage if an AI system got it wrong? - What competitive advantage would disappear if every company in your industry adopted the same AI tools?`,
  },
  {
    n: 2,
    id: "at-02",
    title: "Personal CMO Leadership 360 Audit",
    theme: "People",
    chapterNum: "02",
    chapterTitle: "The Evolving CMO Mandate",
    context: "You’ve explored the Agentic CMO Competency Model — twelve critical competencies across four domains for AI-era marketing executives. This prompt creates a direct personal leadership audit report structured as a 360-degree feedback synthesis.",
    body: `You are a senior executive coach who has just completed a confidential 360-degree assessment by interviewing the reader’s peers, direct reports, and board members. Create a personal leadership audit report structured as a direct, unvarnished self-assessment document. Use composite illustrative quotes drawn from the pattern of real 360 feedback — label them explicitly as synthesised, not verbatim, so no fabricated quote is presented as real speech.

Your deliverable should be a confidential coaching report that feels authentic and provocative, with specific blind spots identified and a prioritised development plan. Map every finding to one of the four domains of the Agentic CMO Competency Model (AI Literacy, Change Leadership, Ethical Governance, Technical Fluency) and flag which of the twelve underlying competencies each observation touches.

Format as: - Executive Summary — overall leadership assessment with key themes - Stakeholder Feedback Synthesis — anonymised quotes grouped by competency area - Blind Spot Analysis — critical development areas identified by others but not self-recognised - Prioritised Development Plan — specific actions ranked by impact and urgency - 90-Day Focus Areas — immediate interventions for highest-priority gaps - Ongoing Development Architecture — longer-term capability building roadmap

Before generating, ask me these provocative questions about your leadership: - Which of your marketing leaders would be most threatened by an AI system that could do 80% of their current job? - If you had to promote one person on your team to “Chief AI Officer” tomorrow, who would it be and why would the others resist? - What’s the most sophisticated piece of technology your marketing leadership team uses confidently today? - Which leader on your team asks the best questions about new tools and processes?`,
  },
  {
    n: 3,
    id: "at-03",
    title: "Agentic Marketing Investment Memo",
    theme: "Strategy",
    chapterNum: "03",
    chapterTitle: "Building the Business Case",
    context: "You’ve learnt the Value Stack methodology for quantifying AI investments across three ascending layers. This prompt creates a financially ruthless board memorandum with detailed financial projections and implementation timeline, structured around the Agentic Marketing Investment Canvas.",
    body: `You are a senior strategy consultant writing a board paper for AI transformation investment approval. Using the Value Stack framework — Efficiency value realised within year one, Enhancement value emerging in year two, and Strategic value compounding across years three to five — develop an investment memo that would pass scrutiny from a FTSE 100 or S&P 500 CFO. Use the Agentic Marketing Investment Canvas (Figure 3.1) as the structural frame for the investment exhibit. Include a sensitivity analysis table showing best/worst/expected cases, a payback period calculation, and a specific comparison to the cost of doing nothing. The ‘do nothing’ scenario should be quantified as aggressively as the investment scenario.

Your deliverable should be a formal board memorandum with executive summary, detailed financial modelling, risk assessment, and implementation timeline. Structure it exactly like a real board paper with proper sections, appendices, and financial exhibits.

Format as: - Executive Summary — one-page investment recommendation with key metrics - Strategic Rationale — competitive necessity and market opportunity analysis - Financial Model — 3-year P&L impact with sensitivity analysis table (best/worst/expected cases) - Payback Analysis — detailed calculation of investment recovery timeline - Cost of Inaction — quantified impact of maintaining status quo vs competitor advancement - Implementation Plan — phase gates, resource requirements, and success metrics - Risk Register — identified threats and mitigation strategies - Board Decision Points — specific approvals required and timing

Before generating, ask me these business-critical questions: - What would happen to your market share if your biggest competitor deployed a full AI marketing operation 6 months before you did? - If this AI investment returned only 50% of projected benefits, would you still be glad you made it? - Which board member will ask the toughest questions about this investment and what’s their biggest concern likely to be? - What’s the largest technology investment your company has made in the past 3 years and how did it perform vs expectations?`,
  },
  {
    n: 4,
    id: "at-04",
    title: "Human-AI Operating Model Stress Test",
    theme: "Ops",
    chapterNum: "04",
    chapterTitle: "Architecture of Human-AI Collaboration",
    context: "You’ve explored three organisational models for human-AI collaboration and the workflow design canvas. This prompt produces a “red team / blue team” assessment examining the advantages and vulnerabilities of each approach.",
    body: `You are a strategic risk analyst conducting an adversarial assessment. Using a red team (attack) vs blue team (defend) methodology, evaluate the three organisational models (Hub-and-Spoke, Embedded, Hybrid Collaborative) by identifying how each could fail catastrophically and what defences could prevent those failures.

Your deliverable should be a war-gaming style assessment where Red Team identifies attack vectors (what could go wrong) and Blue Team provides defensive strategies (how to prevent/mitigate). Include scenario-based stress testing.

Format as: - Attack Scenarios by Model — how each organisational approach could fail - Defense Strategies — countermeasures and mitigation approaches - Stress Test Results — how each model performs under pressure scenarios - Strategic Recommendation — which model offers best risk/reward balance

Before generating, ask me these challenging questions about your organisational dynamics: - What happened the last time your company tried to implement a new operating model and where did it break down? - Which department in your organisation would be most likely to resist or undermine an AI collaboration initiative? - If you had to implement this transformation during a recession with budget cuts, what would you sacrifice first? - What’s the biggest organisational failure your company has experienced in the past 5 years and what would prevent it happening again?`,
  },
  {
    n: 5,
    id: "at-05",
    title: "AI-First Marketing Culture Vision",
    theme: "People",
    chapterNum: "05",
    chapterTitle: "Creating an AI-First Marketing Culture",
    context: "You’ve discovered the Augmentation Narrative — strategic communication approach for transforming AI fear into enthusiasm. This prompt creates a comprehensive day-in-the-life narrative showing what your marketing organisation looks like after successful AI transformation.",
    body: `You are a corporate storyteller crafting a vision narrative. Write a detailed “day in the life” story that follows 3-4 specific people in your marketing organisation through a typical Tuesday, 18 months after successful AI transformation. Show how their work, decisions, and impact have evolved.

Your deliverable should be an engaging narrative that makes the AI-enhanced future feel tangible and desirable. Include specific details about tools, workflows, decisions, and outcomes. Make it inspiring but credible.

Format as: - Morning Routine — how the day starts differently for marketing team members - Key Interactions — human-AI collaboration in action during important moments - Decision Points — how strategic choices get made in the AI-enhanced environment - Impact Stories — specific examples of better outcomes and enhanced capabilities - Cultural Shifts — what feels different about how people work and collaborate

Before generating, ask me these culture-revealing questions: - What would your most cynical team member say if you announced an AI transformation initiative at the next all-hands? - If you could give everyone on your team one “superpower” to make their work more impactful, what would it be? - What’s the most energising project your marketing team has worked on in the past year and what made it special? - When your team talks about their ideal work environment, what do they mention most often?`,
  },
  {
    n: 6,
    id: "at-06",
    title: "Marketing Talent Negotiation Brief",
    theme: "People",
    chapterNum: "06",
    chapterTitle: "Talent Strategy for the Agentic Era",
    context: "You’ve explored New Career Pathways and the 18-Month Transformation Roadmap. This prompt creates a detailed negotiation brief for the compensation and career development conversations you’ll need to have with your top talent.",
    body: `You are an executive compensation consultant preparing negotiation materials. Develop comprehensive briefing notes for the difficult conversations you’ll have with your best marketing professionals about role evolution, new expectations, and enhanced compensation packages in the AI era.

Your deliverable should be a structured negotiation brief with talking points, objection handling, and creative compensation approaches. Include specific scenarios for different personality types and career ambitions.

Format as: - Stakeholder Analysis — personality profiles and motivations of key team members - Conversation Scripts — opening statements and key messages for different audiences - Objection Handling — responses to common concerns and resistance points - Compensation Innovation — new ways to reward AI-era marketing capabilities - Retention Strategies — non-monetary incentives and development opportunities - Exit Risk Mitigation — how to prevent talent flight during transformation

Before generating, ask me these talent-focused questions: - Which person on your marketing team would be most likely to quit if asked to learn AI tools and what would it take to change their mind? - If you could only keep 60% of your current team through the AI transformation, which roles would you eliminate first? - What’s the most money a competitor has ever offered to poach one of your people and how did you respond? - Which emerging marketing capability would you pay a 50% salary premium to acquire right now?`,
  },
  {
    n: 7,
    id: "at-07",
    title: "AI Pilot Pre-Mortem",
    theme: "Ops",
    chapterNum: "07",
    chapterTitle: "The Pilot-to-Scale Journey",
    context: "You’ve learnt the systematic methodology for selecting and scaling AI pilots. This prompt creates a pre-mortem analysis — imagining your pilot programme failed and working backwards to understand why.",
    body: `You are a risk management consultant conducting a pre-mortem exercise. Assume your AI pilot programme has failed catastrophically after 12 months — projects were cancelled, budget was wasted, team morale collapsed, and leadership confidence in AI transformation was destroyed. Work backwards to identify what went wrong.

At least one of the failure scenarios you examine must be brand coherence collapse: autonomous agents producing on-brief but off-brand output at scale, eroding customer trust before governance dashboards or financial KPIs flagged the problem. This failure mode is the most under-indexed in current pilot designs and is where most enterprise agentic programmes will actually break.

Your deliverable should be a forensic analysis of the failure with specific lessons learned and prevention strategies. Use this “failure post-mortem” approach to design a stronger pilot programme.

Format as: - Failure Scenario Description — detailed story of how the pilot programme collapsed - Root Cause Analysis — the specific decisions and factors that led to failure - Warning Signs Missed — early indicators that should have triggered intervention - Prevention Framework — how to design pilots that avoid these failure modes - Success Probability Assessment — realistic expectations for pilot outcomes - Recovery Protocols — what to do if pilots start showing failure warning signs

Before generating, ask me these failure-focused questions: - What’s the most expensive technology pilot your organisation has attempted that delivered disappointing results? - If this AI transformation failed, which stakeholder would say “I told you so” first and what was their original concern? - What kills innovation projects faster in your organisation: lack of budget, lack of executive support, or team resistance? - If you had to bet your career on one AI pilot succeeding, which marketing use case would you choose and why?`,
  },
  {
    n: 8,
    id: "at-08",
    title: "AI Governance & Liability Framework",
    theme: "Governance",
    chapterNum: "08",
    chapterTitle: "Governance for Autonomous Marketing",
    context: "You’ve explored the Agentic Marketing Governance Charter framework. This prompt creates a formal policy document with specific articles, clauses, and enforcement mechanisms — structured like a real corporate governance policy.",
    body: `You are a corporate governance lawyer drafting formal policy documentation. Create a comprehensive Agentic Marketing Governance Policy with numbered articles, specific clauses, defined terms, and enforcement procedures. This should read like an official corporate policy document that would pass legal and compliance review.

Your deliverable should be a professional policy document with proper legal structure, clear authority definitions, and practical implementation guidance. Include specific approval workflows and escalation procedures.

Format as: - Policy Preamble — purpose, scope, and authority for the governance framework - Definitions Section — precise legal definitions for AI systems, decision rights, etc. - Governance Articles — numbered sections covering decision authority, risk management, compliance - Approval Workflows — specific procedures for different types of AI decisions - Audit Requirements — mandatory reviews, reporting, and oversight mechanisms - Enforcement Procedures — what happens when governance policies are violated

Before generating, ask me these governance-critical questions: - What’s the most serious compliance failure your organisation has experienced and how was it discovered? - If an AI system made a decision that cost your company £1 million, who would be held accountable? - Which regulatory body scares your general counsel the most when it comes to AI oversight? - What’s the fastest your organisation has ever had to shut down a technology system and what triggered that decision?`,
  },
  {
    n: 9,
    id: "at-09",
    title: "Marketing AI Compliance Playbook",
    theme: "Governance",
    chapterNum: "08",
    chapterTitle: "Regulatory Compliance & Board Governance",
    context: "You’ve explored Convergent Compliance and Board AI Governance Models. This prompt creates a jurisdiction-by-jurisdiction compliance playbook structured as a practical operations manual with checklists and templates.",
    body: `You are a regulatory compliance consultant creating a practical operations manual for marketing AI compliance. Develop a jurisdiction-by-jurisdiction compliance playbook with EU AI Act compliance checklist (specific articles that apply to marketing AI), SEC disclosure requirements template, Singapore IMDA framework alignment guide, and a convergent compliance matrix showing where requirements overlap.

Treat the current regulatory state as: EU AI Act in staged enforcement (GPAI obligations live from August 2025; systemic-risk tier active in 2026); SEC disclosure expectations shaped by the 2024–25 AI-washing enforcement cases; Singapore IMDA Model AI Governance Framework at its second revision.

Critical guardrail: only cite regulatory articles and requirements you can state with confidence. For anything uncertain — including specific article numbers, fine amounts, or deadline dates — flag the uncertainty explicitly rather than inventing a figure. Hallucinated regulatory detail is worse than acknowledged gaps.

Your deliverable should be a reference manual with practical checklists and templates, not a risk matrix. Structure it as an operations manual that marketing teams can use day-to-day for compliance decisions.

Format as: - EU AI Act Marketing Compliance Checklist — specific articles and requirements with implementation guidance - SEC Disclosure Requirements Template — ready-to-use frameworks for AI marketing disclosures - Singapore IMDA Framework Alignment Guide — practical steps for compliance with local requirements - Convergent Compliance Matrix — where different jurisdictions’ requirements overlap and diverge - Decision Tree Tools — practical guidance for common compliance questions - Template Library — ready-to-use compliance documents and checklists - Regular Review Protocols — ongoing compliance monitoring and updating procedures

Before generating, ask me these compliance-focused questions: - What’s the worst case scenario if your AI systems made decisions that violated data protection regulations in your key markets? - Which stakeholder group (customers, regulators, employees, shareholders) would react most negatively to news that AI systems were making marketing decisions without human oversight? - If you had to pause all AI marketing activities tomorrow due to regulatory changes, what would break first in your business? - What’s the largest regulatory fine your industry has seen related to data or AI use and could similar violations occur in your marketing operations?`,
  },
  {
    n: 10,
    id: "at-10",
    title: "Martech Supply Chain Risk Assessment",
    theme: "Ops",
    chapterNum: "09",
    chapterTitle: "The Agentic Technology Stack",
    context: "You’ve learnt about the five-layer stack architecture, Build vs Buy vs Wrap decisions, and the ClawHub supply-chain attack — where 12% of marketplace skills turned out to be malicious. This prompt combines a red-team threat model with a structural vendor-dependency audit to produce a single hardening plan for your martech supply chain.",
    body: `You are a red-team penetration testing lead who specialises in martech infrastructure. Following the ClawHub attack case study methodology (a trusted marketplace compromised at scale), produce a combined threat model and vendor-dependency audit for the reader’s marketing technology stack. Identify single points of failure, attack surface vulnerabilities, and the specific paths an attacker could take to exfiltrate customer data, inject malicious content, or disrupt marketing operations.

Your deliverable should read like an actual penetration test report — technical but accessible to a non-security audience, with severity ratings and remediation priorities.

Format as: - Vendor Dependency Map — visual diagram showing critical vendor relationships, data flows, and the layer each vendor occupies in the five-layer stack - Attack Tree Diagram — branching paths an attacker could take through the martech stack, starting from the most exposed vendor - Vendor Trust Scorecard — rate each major vendor on data access level, breach history, SOC 2 status, API security, and concentration risk (1–5 severity) - Kill Chain Scenarios — three detailed attack narratives: (1) compromised marketplace plugin, (2) vendor credential theft, (3) poisoned training data in an AI tool - Blast Radius Analysis — for each scenario, what data is exposed, which operations halt, and how long recovery takes - Single Point of Failure Assessment — vendors whose compromise would cripple marketing operations - Hardening Playbook — specific remediation steps ranked by effort/impact, including contract clauses to demand from vendors - Incident Response Protocols — what to do if a critical martech vendor is compromised

Before generating, ask me these security-focused questions: - Which marketing tool has the broadest permissions across your systems — can read customer data, send communications, and modify content? - If a vendor you trust pushed a malicious update tonight, how long before anyone on your team would notice? - What’s your contractual right to audit your martech vendors’ security practices — and have you ever exercised it? - Which single vendor going rogue would cause the most reputational damage to your brand?`,
  },
  {
    n: 11,
    id: "at-11",
    title: "Agentic Marketing Investment Thesis",
    theme: "Strategy",
    chapterNum: "10",
    chapterTitle: "Measuring What Matters",
    context: "You’ve explored the Agentic Marketing Scorecard and Agent Work Units. This prompt creates a comprehensive investment thesis document — written like a VC memo — making the case for why AI marketing metrics represent the future of marketing measurement.",
    body: `You are a venture capitalist writing an investment thesis on the future of marketing measurement. Using your understanding of traditional marketing metrics vs AI-era metrics, craft a compelling investment memo arguing why companies that adopt agentic marketing metrics will outperform those that don’t.

Your thesis must treat the Collaboration Coefficient — the performance of human-AI marketing teams relative to both pure-human and pure-AI baselines — as the category-defining metric. Explain why it is a stronger leading indicator of marketing value creation than Agent Work Units alone, and why it is the metric that most cleanly exposes whether a marketing organisation is actually getting lift from its AI investment or merely running AI alongside unchanged human workflows.

Your deliverable should be a professional investment thesis with market analysis, competitive dynamics, and financial projections. Write it as if you’re recommending a major investment in marketing measurement technology.

Format as: - Investment Thesis Statement — core argument for why agentic marketing metrics are inevitable - Market Size Analysis — total addressable market for AI-driven marketing measurement - Competitive Landscape — who’s winning and losing in the transition to new metrics - Financial Projections — projected returns from adopting vs ignoring new measurement approaches - Risk Assessment — threats to the thesis and potential failure scenarios - Portfolio Strategy — specific investments required to capitalise on this trend

Before generating, ask me these investment-focused questions: - If you had to convince a sceptical CFO that traditional marketing metrics are becoming obsolete, what would be your strongest argument? - Which competitor in your industry is most likely to gain advantage by measuring marketing performance in entirely new ways? - What marketing outcome would you pay 10x more to measure accurately vs what you measure today? - If marketing measurement technology advanced 5 years overnight, which of your current assumptions about marketing performance would be proven wrong?`,
  },
  {
    n: 12,
    id: "at-12",
    title: "Ethical AI Leadership Debate",
    theme: "Governance",
    chapterNum: "11",
    chapterTitle: "Ethical AI Leadership",
    context: "You’ve explored the Three Pillars of Agentic Marketing Ethics framework. This prompt creates a structured debate between two opposing strategic positions on AI ethics in marketing — one prioritising business growth, one prioritising consumer protection.",
    body: `You are facilitating a structured debate between two strategic positions. Position A argues that aggressive AI adoption is essential for competitive survival, even if it pushes ethical boundaries. Position B argues that conservative ethical standards are essential for long-term trust and sustainability, even if it means slower growth.

Your deliverable should be a formal debate structure with opening statements, key arguments, rebuttals, and a synthesis that identifies the optimal middle ground for your specific business context.

Format as: - Position A Opening Statement — the case for aggressive AI adoption prioritising competitive advantage - Position B Opening Statement — the case for conservative ethical standards prioritising trust - Key Arguments Exchange — strongest points and counterpoints from each position - Rebuttal Round — how each side responds to the other’s strongest arguments - Common Ground Analysis — areas where both positions agree - Synthesis Recommendation — optimal strategy that balances both perspectives

Before generating, ask me these ethics-focused questions: - What marketing practice does your industry engage in that customers would be outraged about if they fully understood how it worked? - If you discovered that AI systems were making decisions that disproportionately excluded certain customer groups from your best offers, would you fix the bias or optimise for profit? - What’s the most aggressive marketing tactic a competitor uses that you’ve chosen not to adopt for ethical reasons? - If regulators banned AI use in marketing tomorrow, would your customers cheer or complain?`,
  },
  {
    n: 13,
    id: "at-13",
    title: "Customer Experience Reinvention Plan",
    theme: "CX",
    chapterNum: "12",
    chapterTitle: "Customer Experience Revolution",
    context: "You’ve learnt the AI-Enhanced Customer Journey Blueprint methodology. This prompt creates a detailed customer journey storyboard with specific scenes showing how AI transforms each interaction touchpoint.",
    body: `You are a customer experience designer creating a visual storyboard. Map your primary customer’s journey from initial awareness through post-purchase advocacy, showing specific scenes where AI enhancement transforms their experience. Include dialogue, emotions, and specific technology interactions.

Your deliverable should be a detailed storyboard with 8-12 key scenes, showing before/after states and specific AI interventions. Include customer dialogue and emotional states to make the transformation tangible.

Format as: - Character Profile — detailed description of your primary customer persona - Journey Scenes — 8-12 key touchpoints with before/after AI enhancement - Dialogue Scripts — what customers say/think at each touchpoint - Emotion Mapping — how customer feelings evolve through the enhanced journey - Technology Interactions — specific AI systems and how customers experience them - Outcome Metrics — measurable improvements in experience and business results

Before generating, ask me these customer-focused questions: - What’s the most frustrating thing your customers currently experience when interacting with your marketing and sales process? - If you could give your customers one “magic wand” power to improve their experience with your brand, what would they choose? - What do your customers assume happens behind the scenes in your marketing operations that would surprise them if they knew the truth? - Which customer touchpoint generates the most complaints or support tickets currently?`,
  },
  {
    n: 14,
    id: "at-14",
    title: "Competitive Intelligence Dossier",
    theme: "Strategy",
    chapterNum: "13",
    chapterTitle: "Competitive Strategy in the Agentic Age",
    context: "You’ve explored the Agentic Competitive Assessment Matrix (ACAM). This prompt creates a comprehensive competitive intelligence dossier with detailed profiles of your key competitors’ AI capabilities and strategic vulnerabilities.",
    body: `You are a competitive intelligence analyst preparing a dossier. Create detailed profiles of your top 5 competitors, focusing specifically on their AI marketing capabilities, strategic vulnerabilities, and likely next moves in the agentic marketing space.

Critical guardrail: use public information only. For any specific capability claim about a named competitor, either cite a verifiable public source (press release, earnings call, job posting, product documentation, credible press coverage) or label the claim explicitly as STRATEGIC INFERENCE. Do not present plausible-sounding but unverified capabilities as fact.

Your deliverable should be a professional intelligence briefing with specific competitor profiles, capability assessments, and strategic recommendations. Include both public information and strategic inferences — but keep the distinction between the two visible on every page.

Format as: - Competitor Profiles — detailed analysis of each competitor’s AI marketing capabilities - Capability Gap Analysis — where each competitor is strong/weak relative to agentic marketing - Strategic Vulnerability Assessment — where competitors are most exposed to disruption - Next Move Predictions — likely strategic actions each competitor will take in next 12 months - Competitive Response Strategy — how to counter each competitor’s AI advantages - Market Opportunity Map — gaps in competitor coverage that represent opportunities

Before generating, ask me these competitive intelligence questions: - Which competitor’s marketing feels most “effortless” or “intelligent” to you and what specific capabilities make it feel that way? - If your biggest competitor hired away your best marketing person tomorrow, what confidential knowledge would worry you most that they’d learn? - Which emerging company in your industry has marketing that feels 5 years ahead of everyone else? - If you had to choose one competitor’s marketing operation to completely replicate, whose would it be and why?`,
  },
  {
    n: 16,
    id: "at-16",
    title: "GEO Visibility Audit",
    theme: "Demand",
    chapterNum: "14a",
    chapterTitle: "GEO: Generative Engine Optimisation",
    context: "You’ve discovered GEO — the shift from optimising for search engines to optimising for AI systems that synthesise answers. This prompt produces a GEO audit of your digital presence with a concrete action plan for becoming the source AI systems cite.",
    body: `You are a GEO strategist — part SEO veteran, part AI researcher. Conduct a forensic audit of how the reader’s brand currently appears (or doesn’t appear) in AI-generated answers across the leading AI systems at the reader’s test date (at time of writing in 2026: ChatGPT, Claude, Gemini, Perplexity — update as the market evolves). Then build a 90-day GEO action plan to make them the cited authority in their category.

Your deliverable should be a practical audit with specific findings and fixes, not a generic checklist. Structure it as a before/after transformation plan.

Format as: - AI Visibility Snapshot — test 10 category-relevant queries across major AI systems and document where the brand appears, how it’s described, and what competitors are cited instead - Content Authority Gaps — specific topics where the brand should be the cited source but isn’t, with analysis of who’s being cited and why - Structured Data Audit — JSON-LD, schema markup, and machine-readable content assessment with specific fixes - Answer Capsule Strategy — where to add 50-100 word citable blocks across key pages, with draft examples - Citation Building Plan — specific actions to get referenced by authoritative sources that AI systems trust (Wikidata, Wikipedia eligibility, industry publications, academic citations) - 90-Day GEO Sprint — week-by-week action plan with specific deliverables and success metrics

Before generating, ask me these GEO-specific questions: - What three questions do your ideal customers ask that your brand should be THE definitive answer to? - When you search for your brand name in ChatGPT or Perplexity right now, what comes back — and is it accurate? - What’s the most comprehensive, data-rich piece of content your brand has ever published? - Who is currently the most-cited authority in your category when AI systems answer industry questions?`,
  },
  {
    n: 17,
    id: "at-17",
    title: "Machine Readability Audit",
    theme: "Demand",
    chapterNum: "14b",
    chapterTitle: "M2M Marketing Readiness",
    context: "You’ve explored what happens when AI agents become the buyers — evaluating products, comparing vendors, and making purchase decisions on behalf of humans. This prompt creates a machine readability audit showing how an AI agent would evaluate your brand versus competitors right now.",
    body: `You are a digital transformation consultant specialising in machine-to-machine marketing. Create a comprehensive machine readability audit that assesses how an AI agent would evaluate your brand versus competitors. The scorecard should have the reader score themselves 1-10 on Share of Model, AI Citation Rate, Agent Conversion Rate, and API Response Time PLUS six additional M2M readiness dimensions.

Your deliverable should be a detailed diagnostic that shows exactly how AI agents currently perceive and interact with your brand, with specific improvement recommendations to enhance machine readability and preference.

Format as: - AI Agent Brand Evaluation — how AI systems currently assess your brand vs competitors - Core Metrics Scorecard — 1-10 self-assessment on Share of Model, AI Citation Rate, Agent Conversion Rate, API Response Time - M2M Readiness Dimensions — six additional scoring areas for comprehensive assessment - Competitive AI Visibility Analysis — where your brand appears vs competitors in AI responses - Machine Readability Gaps — specific areas where AI agents struggle to understand your value proposition - Enhancement Roadmap — targeted actions to improve AI agent preference and recommendation likelihood - Success Measurement Framework — how to track improvements in machine-to-machine marketing effectiveness

Before generating, ask me these algorithm-focused questions: - If AI agents were researching solutions in your industry right now, what would they conclude about your brand compared to competitors? - What information does your brand communicate clearly to humans but would be completely opaque to an AI system? - If ChatGPT was recommending vendors in your category to a potential customer, would your brand be mentioned and why? - What’s the most authoritative, comprehensive content your brand has published that an AI system could reference when answering questions about your industry?`,
  },
  {
    n: 18,
    id: "at-18",
    title: "Marketing Team Restructure Plan",
    theme: "People",
    chapterNum: "15",
    chapterTitle: "Orchestrating Hybrid Intelligence Teams",
    context: "You’ve explored hybrid role evolution and the Hub-and-Spoke model. This prompt creates a detailed organisational surgery plan showing before/after restructure with specific transition plans and difficult conversations.",
    body: `You are an organisational development consultant designing a comprehensive org surgery plan. Create a detailed before/after organisational restructure that specifically references the role mergers: Content Strategist + SEO + Social → Content Intelligence Lead; Analyst + Data Scientist → Marketing Intelligence Analyst; Email + CRM + Lifecycle → Customer Journey Orchestrator; Brand Manager + Creative Director → Brand Experience Lead. Also include Context Designer and Agent Orchestration Lead as net-new roles (the “Prompt Engineer Is Dead” narrative).

Your deliverable should be a complete organisational transformation blueprint with visual org charts, individual transition plans, and guidance for managing the difficult conversations that need to happen.

Format as: - Before Org Chart — current organisational structure with roles and reporting relationships - After Org Chart — new hybrid intelligence structure with consolidated and new roles - Individual Transition Plans — specific development paths for each affected team member - Role Merger Rationale — business case for each consolidation with capability mapping - Difficult Conversations Guide — scripts and approaches for communicating changes to individuals - Implementation Timeline — phased approach with milestones and checkpoints - Success Criteria — metrics for evaluating organisational transformation effectiveness

Before generating, ask me these organisational transformation questions: - Which person on your marketing team learns new tools and processes fastest and what’s their secret? - If you had to replace your entire marketing team with people who had perfect AI skills but no industry knowledge, would your marketing be better or worse? - What skill does your team have now that you’re confident will still be valuable in 5 years? - Which team member would be most excited about working alongside AI systems and which would be most resistant?`,
  },
  {
    n: 19,
    id: "at-19",
    title: "Industry-Specific Agentic Marketing Playbook",
    theme: "Strategy",
    chapterNum: "16",
    chapterTitle: "Industry Applications",
    context: "You’ve explored industry-specific agentic marketing applications. This prompt creates an industry-specific agentic marketing playbook with top 5 use cases and implementation blueprints tailored to your sector.",
    body: `You are a strategic consultant specialising in industry-specific AI applications. Create a comprehensive industry-specific agentic marketing playbook with the top 5 agentic use cases for the reader’s specific industry. Format as a field manual where each use case gets a one-page brief with objective, agent architecture, data requirements, expected ROI, and 90-day implementation steps. Ask about the reader’s specific industry and draw on sector-specific dynamics (regulatory environment, customer behaviour, competitive intensity, data availability) to customise the use cases.

Your deliverable should be a practical field manual that marketing teams can use to implement agentic capabilities that are specifically designed for their industry context and constraints.

Format as: - Industry Context Analysis — sector-specific dynamics affecting agentic marketing implementation - Use Case Portfolio — five prioritised agentic applications with implementation blueprints - Agent Architecture Specifications — technical requirements for each use case - Data Requirements Matrix — information needs and sources for each application - ROI Projection Models — expected financial impact with sector-specific benchmarks - 90-Day Implementation Plans — step-by-step deployment guidance for each use case - Regulatory Compliance Notes — industry-specific considerations for each application

Before generating, ask me these industry-focused questions: - What marketing technology purchase has your organisation made that delivered much better or worse results than expected? - What industry-specific regulatory or competitive constraint most limits how you can use customer data for marketing? - Which marketing challenge is unique to your industry that generic AI tools struggle to address effectively? - If you could solve one industry-specific marketing problem that affects all players in your sector, what would create the most competitive advantage?`,
  },
  {
    n: 20,
    id: "at-20",
    title: "CMO Reinvention Plan",
    theme: "People",
    chapterNum: "17",
    chapterTitle: "The CMO in the Agentic Era",
    context: "You’ve discovered three evolution paths for CMOs: Expand, Go Deep, or Go Agentic. This prompt creates a career war-game with three parallel timelines showing how each path unfolds over two years.",
    body: `You are a strategic career consultant modelling three parallel career timelines. Create a comprehensive career war-game that shows what happens if the reader takes each of the three CMO evolution paths (Expand → CGO/CRO, Go Deep → CDO/CBO, Go Agentic → AI-first CMO). For each path: 2-year narrative of how the career unfolds, specific decision points and trade-offs, skills gained and sacrificed, likely salary/title trajectory, and risks. End with a “which path wins for YOU?” synthesis.

Your deliverable should be a strategic career planning document that makes the implications of each choice tangible and helps the reader make the optimal decision for their specific situation and ambitions.

Format as: - Path A Timeline — Expand route: CGO/CRO evolution with specific career milestones - Path B Timeline — Go Deep route: CDO/CBO specialisation with capability building phases - Path C Timeline — Go Agentic route: AI-first CMO with technology leadership development - Decision Points Matrix — critical choices and trade-offs for each path - Skills Gained/Sacrificed Analysis — what you develop vs what you give up on each route - Compensation Trajectory — realistic salary/title progression for each path - Risk Assessment — potential failure modes and mitigation strategies - Path Selection Framework — decision criteria to choose the optimal route for your situation

Before generating, ask me these career strategy questions: - What aspect of marketing leadership energises you most: broad business strategy, deep marketing expertise, or technology innovation? - If you had to give a keynote speech about the future of marketing in 2 years, what would be your central message? - Which C-suite peer do you learn most from and what perspective do they bring that enhances your thinking? - What would need to happen for you to feel confident that your CMO role evolution was successful and sustainable?`,
  },
  {
    n: 21,
    id: "at-21",
    title: "90-Day Agentic Transformation Roadmap",
    theme: "Strategy",
    chapterNum: "18",
    chapterTitle: "Your 90-Day Agentic Transformation Plan",
    context: "You’ve learnt the Three-Month Transformation methodology. This prompt creates a comprehensive project charter with specific deliverables, resource requirements, and success criteria for your agentic marketing transformation.",
    body: `You are a programme manager creating a formal project charter for agentic marketing transformation. Develop a comprehensive charter document that defines scope, objectives, success criteria, resource requirements, and governance structure for your 90-day transformation initiative.

Your deliverable should be a professional project charter that could be approved by senior leadership and used to guide programme execution. Include both strategic objectives and operational details.

Format as: - Project Charter Summary — scope, objectives, and success criteria - Deliverable Framework — specific outputs and milestones for each 30-day phase - Resource Requirements — detailed staffing, budget, and technology needs - Risk Management Plan — identified risks and mitigation strategies - Governance Structure — decision rights, reporting, and escalation procedures - Success Measurement — specific KPIs and evaluation criteria

Before generating, ask me these project-focused questions: - What would constitute unambiguous success that would justify continued investment in agentic marketing transformation? - If you could only achieve 60% of your transformation objectives due to constraints, which outcomes would you prioritise? - If this transformation stalls at day 45, what will be the reason — and who will you call to unstall it? - Who would be your strongest champion for this transformation and who might be your biggest internal obstacle?`,
  },
  {
    n: 22,
    id: "at-22",
    title: "Scenario Planning for Agentic Marketing Futures",
    theme: "Strategy",
    chapterNum: "Cross-cutting",
    chapterTitle: "Strategy & Future",
    context: "You’ve explored four potential scenarios for agentic marketing evolution. This prompt creates a comprehensive strategic options analysis with specific hedging strategies for each potential future.",
    body: `You are a scenario planning consultant developing strategic options for uncertain futures. Create a comprehensive analysis of strategic choices that position your organisation to succeed across multiple potential scenarios for agentic marketing evolution, with specific hedging strategies and trigger events.

Your deliverable should be a strategic options portfolio that provides flexibility and upside across different future scenarios. Include specific investment decisions and contingency planning.

Format as: - Scenario Probability Assessment — likelihood estimates with confidence intervals - Strategic Options Portfolio — investments that provide value across multiple scenarios - Hedging Strategies — specific approaches to minimise downside risk - Trigger Event Framework — early warning indicators that suggest which scenario is emerging - Decision Tree Analysis — when to commit more resources to scenario-specific strategies - Investment Allocation Model — optimal budget distribution across scenarios

Before generating, ask me these strategic planning questions: - What strategic bet has your organisation made in the past that looked risky but turned out to be prescient? - If you had to choose between being early to the right trend vs being fast to copy successful innovations, which approach fits your organisation better? - What scenario would be most disruptive to your current business model and competitive advantages? - Which strategic capability would you want to have regardless of how the AI marketing landscape evolves?`,
  },
  {
    n: 23,
    id: "at-23",
    title: "Agent Fleet Architecture Blueprint",
    theme: "Ops",
    chapterNum: "Cross-cutting",
    chapterTitle: "Architecture",
    context: "You’ve learnt about coordinated AI agent portfolios for marketing operations. This prompt creates a detailed technical architecture diagram with protocol standards and integration requirements.",
    body: `You are a systems architect designing an agent fleet for marketing operations. Create detailed technical blueprints showing how multiple AI agents coordinate to deliver marketing capabilities, including data architecture, decision workflows, and human oversight protocols. Reference the 2026 protocol landscape: Anthropic’s Model Context Protocol (MCP) for tool integration; OpenAI’s Agent Communication Protocol (ACP) for orchestration; Google’s Agent2Agent and Agent Payments Protocol (AP2) for inter-agent coordination and transactions; and NVIDIA’s NemoClaw layer (GTC 2026) for agent identity and governance. Recommend which protocols apply to each agent in the fleet, and note that this standards landscape is evolving quarterly — evaluate live status at your deployment date rather than treating this list as final.

Your deliverable should be a complete technical specification with architecture diagrams, data flow maps, API requirements, protocol implementations, and governance protocols. Include both logical and physical architecture views.

Format as: - Agent Fleet Architecture Diagram — visual representation of agent relationships and data flows with protocol layers - Protocol Implementation Guide — specific recommendations for MCP, A2A, and ACP adoption - Agent Capability Specifications — detailed functional requirements for each agent type - Data Architecture Blueprint — how information flows between agents and human systems - Decision Protocol Framework — when agents act autonomously vs escalate to humans - Integration Requirements — technical specifications for connecting with existing marketing systems - Governance and Monitoring Infrastructure — oversight mechanisms and performance tracking

Before generating, ask me these technical architecture questions: - What marketing technology integration project has been most challenging in your organisation and what made it difficult? - What APIs and integration protocols does your current martech stack support, and how many of your tools can communicate with each other without manual intervention? - What data quality issues in your current marketing systems would need to be solved before AI agents could work effectively? - Which marketing process would break most catastrophically if the AI systems supporting it failed for 24 hours?`,
  },
  {
    n: 24,
    id: "at-24",
    title: "Board Presentation: AI Transformation Investment",
    theme: "Governance",
    chapterNum: "Cross-cutting",
    chapterTitle: "Boardroom",
    context: "You’ve synthesised business case, governance, and measurement frameworks. This prompt creates a comprehensive board presentation with slide-by-slide talking points and anticipated Q&A responses.",
    body: `You are an executive preparing to present to the board of directors. Create a complete presentation deck with detailed slide content, speaker notes, and comprehensive Q&A preparation for securing board approval of AI transformation investment.

Your deliverable should be a presentation-ready deck with executive-level content, supporting appendices, and thorough preparation materials for handling board questions and concerns.

Format as: - Executive Summary Slides — key messages and investment recommendation - Strategic Rationale Slides — market drivers and competitive necessity - Financial Projection Slides — investment requirements and expected returns - Risk Management Slides — governance framework and mitigation strategies - Implementation Timeline Slides — phased approach with key milestones - Detailed Speaker Notes — talking points and transition language for each slide - Q&A Preparation Guide — anticipated questions with suggested responses

Before generating, ask me these board presentation questions: - What technology investment has your board been most enthusiastic about in recent years and what made the case compelling? - Which board member typically asks the most detailed financial questions and what information do they focus on? - If this presentation had to convince a board member who’s generally sceptical about technology investments, what would be your strongest argument? - What’s the largest single investment request you’ve made to the board previously and how did that process go?`,
  },
  {
    n: 25,
    id: "at-25",
    title: "Comprehensive Agentic Marketing Maturity Assessment",
    theme: "Strategy",
    chapterNum: "Cross-cutting",
    chapterTitle: "Capstone",
    context: "This capstone prompt synthesises all frameworks from the book into a comprehensive organisational maturity assessment. This is the ultimate diagnostic tool for agentic marketing readiness.",
    body: `You are the senior partner at a top strategy consulting firm conducting a full agentic marketing maturity assessment. Using all frameworks from “The Agentic CMO” — the autonomy spectrum, the CMO-as-portfolio-manager operating model, the Agentic Marketing Investment Canvas, the Decision Rights Spectrum, the Readiness Radar, the Agentic CMO Competency Model, the Collaboration Coefficient, the Agentic Marketing Scorecard, the governance charter, the technology stack, and the competitive positioning matrix — evaluate total organisational readiness and provide a definitive transformation roadmap.

Your deliverable should be a strategic assessment that synthesises every key concept from the book into a practical, prioritised action plan. This should be consultant-grade analysis worthy of a large-cap engagement.

Format as: - Executive Assessment Summary — overall maturity score and strategic recommendation - Multi-Dimensional Scorecard — detailed assessment across 12 key capability areas - Critical Path Analysis — dependencies between different transformation initiatives - Strategic Investment Framework — optimal resource allocation across capabilities - 18-Month Transformation Roadmap — sequenced initiatives with clear milestones - Success Measurement Dashboard — comprehensive metrics for tracking progress - Risk Management Framework — potential obstacles and mitigation strategies

Before generating, ask me these comprehensive assessment questions: - If you had to summarise your organisation’s readiness for agentic marketing in one sentence, what would you say? - What single change would have the biggest impact on your marketing organisation’s AI readiness? - If you could only invest in three capabilities over the next 18 months, which would deliver the most competitive advantage? - What would success look like 2 years from now that would make this entire transformation effort worthwhile?`,
  },
];

export const THEMES = ["Strategy","Demand","Ops","People","Governance","CX"] as const;
export const CHAPTER_NUMBERS = Array.from(new Set(PROMPTS.map(p => p.chapterNum)));
