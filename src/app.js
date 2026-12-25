import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import htm from 'htm';
import './styles.css';
const html = htm.bind(React.createElement);
/* On fabrivia.in pages have real URLs. The preview page sets window.__FAB_HASH__ and uses #/route links and relative files. */
const HASH = typeof window!=='undefined' && !!window.__FAB_HASH__;
const BASE = HASH ? '' : '/';

/* ---------- Content (site copy; the catalogue itself lives in the content store) ---------- */
const BRAND = 'FABRIVIA';
const TAGLINE = 'Connecting Processes. Creating Value. Multiplying Growth.';
const SEGMENTS = [
 { id:'sales', n:'01', name:'Sales', line:'From first lead to a confirmed, funded order', outcome:'Quotes in hours, sharper forecasts, protected margin', rows:[
  ['Lead','Leads scattered across calls, WhatsApp, expos and diaries','AI captures, de-duplicates and scores every lead in one CRM','No lead lost; sales time on best-fit buyers'],
  ['Enquiry','Specs arrive as emails and drawings; clarifications drag on','AI agent reads enquiries, extracts specs and flags gaps instantly','Faster response; fewer back-and-forth rounds'],
  ['Quotation','Spreadsheet costing on old rates; quotes take days','Quote engine prices from live BOM, material and labour costs','Quotes out in hours, margin protected'],
  ['Negotiation','Discounts given on instinct; revisions lost in email','Version-controlled quotes showing margin impact of every discount','Pricing decided on margin, not pressure'],
  ['Approval','Approvals chase the owner by phone; deals stall','Gated, rule-based approvals on mobile, with full deal context','Faster sign-off, clear accountability'],
  ['Sales order & advance','Order re-keyed into the ERP; advance checked by hand','Approved quote converts to a sales order; advance matched automatically','Zero re-entry; production starts on confirmed cash'],
  ['Sales forecast','Targets set on gut feel; the pipeline is seen too late','AI-led sales forecast from pipeline, history and seasonality','Plans built on a number you can trust'] ]},
 { id:'execution', n:'02', name:'Execution', line:'From design to shipped product, on time', outcome:'On-time delivery, higher utilization, less rework', rows:[
  ['Design & BOM','Every custom job re-drawn and re-costed from scratch','Design automation reuses proven designs and builds the BOM','New designs out faster; early, accurate cost'],
  ['Production plan','Plans built in spreadsheets, reshuffled daily','AI-led production forecast and plan from order book, capacity and due dates','Realistic delivery dates; fewer firefights'],
  ['Manpower','Shifts allocated from memory and phone calls','Skill-mapped manpower plan linked to the production plan','Right people on the right jobs; less overtime'],
  ['Resources','Machine load unknown until a job is late','Live machine-load view with bottleneck alerts','Higher utilization; bottlenecks caught early'],
  ['Work orders','Paper job cards; status by walking the floor','Digital work orders with real-time status','Instant WIP visibility for every order'],
  ['Materials','Shortages found at the machine; urgent buying','MRP agent nets BOM against stock and raises requisitions','Fewer stock-outs; no urgent-purchase premium'],
  ['Quality plan','Inspection criteria live in people\'s heads','Quality plan auto-attached to every work order','Consistent quality, first time right'],
  ['Procurement','RFQs by email; PO follow-ups and goods-receipt matching by hand','Procurement agent runs RFQs, comparison, POs, follow-ups and receipt matching','Lower buying cost; materials on time'],
  ['Manufacturing','Output, scrap and downtime logged late, if at all','Shop-floor capture of output, scrap and downtime per job','Higher throughput; true cost per job'],
  ['Quality','Inspection on paper; NCRs rarely closed','Digital inspection, NCR and CAPA with photo evidence','Less rework; audit-ready records'],
  ['Dispatch','Packing list, invoice and shipping papers prepared separately','One-click dispatch documents; customer notified','On-time, error-free dispatch'] ]},
 { id:'finance', n:'03', name:'Finance', line:'Cash, costs and profit, visible every day', outcome:'Healthier cash, lower DSO, live P&L', rows:[
  ['Invoicing','Invoices typed after dispatch; tax errors cause disputes','Dispatch triggers a tax-compliant e-invoice','Invoiced the same day; fewer disputes'],
  ['Payments','Supplier bills matched to PO and goods receipt by hand','Invoice agent reads bills, 3-way matches, schedules payment','Accurate payables; supplier trust'],
  ['Receivables','Collections chased from a spreadsheet ageing','AI collections agent: reminders, promises, escalations','Lower DSO; stronger cash flow'],
  ['Accounting','Month-end close takes weeks','Every transaction auto-posts; AI reconciles bank statements','Books closed in days, not weeks'],
  ['Stock management','Book stock rarely matches the store','Live stock by location, batch and age with reorder alerts','Less working capital locked in inventory'],
  ['P&L','Profit known only after the audit','Live P&L by order, product and customer','Decisions on margin, every week'] ]},
 { id:'support', n:'04', name:'Support', line:'After the sale, service becomes a revenue engine', outcome:'Faster resolution, higher uptime, service revenue', rows:[
  ['Installation & commissioning','Site visits planned by phone; reports on paper','Scheduled visits with digital checklists and sign-off','Faster handover; clean start to warranty'],
  ['Service requests','Complaints by phone and WhatsApp; no ticket, no SLA','AI support agent logs, triages and routes every request','Faster resolution; SLAs met'],
  ['AMC & warranty','Warranty and AMC renewals tracked in spreadsheets','Automatic warranty check; renewal reminders and quotes','Recurring service revenue protected'],
  ['Preventive maintenance & spares','Breakdowns drive visits; spares are guesswork','PM schedules from machine history; AI spares forecast','Higher customer uptime; spares revenue'] ]},
 { id:'closure', n:'05', name:'Closure', line:'Close every order cleanly, and win the next one', outcome:'Repeat orders, cash released at closure', rows:[
  ['Customer feedback','Feedback is informal and rarely recorded','Automated feedback at delivery and after service, AI-summarized','Voice of the customer drives improvement'],
  ['Order closure','Orders close with loose ends: retention, documents, dues','Closure checklist: dues, documents, retention, sign-off','Cash released; no loose ends'],
  ['Lessons & repeat business','Learnings lost; repeat opportunities missed','Closure insights feed quoting, design and CRM follow-ups','Sharper next quote; more repeat orders'] ]}
];
const PLATFORM = 'FABRIVIA platform';
/* FABRIVIA is always written in capitals. In copy it renders as FABRI + VIA, matching the logo. */
const Brand = ({k}) => html`<span key=${k} className="brand">FABRI<span className="via">VIA</span></span>`;
const SA = html`<${Brand}/>`;
const AS = html`<${Brand}/>`;
const SATM = html`<${Brand}/>`;
const T = s => typeof s!=='string' ? s : s.split(/(FABRIVIA)/).map((p,i)=>p==='FABRIVIA' ? html`<${Brand} key=${i}/>` : p);
/* The WEAVE method: [letter, name, timing, what happens, deliverable, outcome, colour] */
const WEAVE = [
 ['W','Witness','Weeks 1–6 · Discovery','We review your business and operating procedures, processes, software and data across every function, and set a baseline for each.','A baseline for every function','The truth, quantified','var(--teal)'],
 ['E','Envision','End of Discovery','We refine and align the findings into one cohesive, connected way of working, and a roadmap in three phases: Optimise, Build and Scale.','Roadmap: Optimise, Build and Scale','A plan worth funding','var(--teal)'],
 ['A','Assemble','Optimise · 0–6 months','We cut turnaround time across functions: fewer dependencies, faster approvals, stricter gated approvals where risk is high.','Optimised processes, SOPs and approval paths','Faster turnaround, higher efficiency','var(--gold)'],
 ['V','Vitalise','Build · 6–12 months','AI agents and process automations take repetitive tasks off people, who move from doing everything to reviewing and approving.','AI agents and automations, live dashboards','People review and approve','var(--pink)'],
 ['E','Evolve','Scale · 12–24 months','AI-led models such as sales forecasting, design automation, and production forecasting and planning multiply output.','AI-led models and quarterly value reviews','3x–10x performance, same team','var(--violet)']
];
/* Departments: [name, colour, promise, what changes, KPIs we move] */
const DEPTS = [
 ['Marketing','var(--gold)','Every lead captured, scored and followed up',['Leads from expos, web, calls and WhatsApp land in one CRM','AI scores and routes each lead within minutes','Campaign return visible by product and region'],['Qualified leads','Cost per lead','Response time']],
 ['Sales','var(--pink)','Quotes in hours, forecasts you can trust',['Enquiry agent reads specs and drawings','Quote engine prices from live costs, with gated approvals on mobile','AI-led sales forecast from pipeline and history'],['Quote turnaround','Win rate','Forecast accuracy']],
 ['Operations','var(--violet)','Plans the factory can keep',['AI-led production forecast, plan and MRP','Procurement agent runs RFQ to goods receipt','Shop-floor capture of output, scrap and downtime'],['On-time delivery','Utilization','Turnaround time']],
 ['Finance','var(--teal)','Cash and profit, visible every day',['E-invoice on dispatch; bills read and 3-way matched','Collections agent follows up on every due','Live P&L by order, product and customer'],['Days sales outstanding','Days to close books','Approval turnaround']],
 ['Service','var(--gold)','After-sales becomes a revenue line',['WhatsApp service desk with AI triage','Warranty, AMC and spares tracked automatically','Preventive maintenance from machine history'],['Customer uptime','SLAs met','Service revenue']],
 ['People','var(--pink)','The right skills, growing with the business',['Skill matrix linked to the production plan','Onboarding, attendance and payroll inputs automated','AI literacy programme so every team uses the tools'],['Time to productivity','Skill coverage','Hours freed from admin']],
 ['Innovation & R&D','var(--violet)','New products and custom designs, faster',['Drawings, BOMs and past jobs searchable as one databank','Design automation reuses proven designs and costs them early','Field and customer feedback flows back into design'],['Design reuse','New-design cycle time','Early cost accuracy']],
 ['Leadership','var(--teal)','Vision turned into a plan everyone works to',['Annual plan cascaded into function targets','One live cockpit: plan versus actual, every week','Agents flag risks before they become surprises'],['Plan-vs-actual visibility','Review cycle time','Decision lead time']]
];
const GAPS = [
 ['Procedures that don\'t fit the work','SOPs are outdated, inconsistent between functions, or ignored because they are hard to follow.'],
 ['Long turnaround, slow approvals','Work waits in inboxes and on phones; every function depends on another to move.'],
 ['Systems that do not talk','Spreadsheets, chat apps and a half-used ERP. Every hand-off is typed again.'],
 ['Skilled people doing repetitive work','Engineers and managers lose hours to chasing, copying and reconciling.'],
 ['Numbers arrive too late','Sales, stock and delivery truth surface at month-end, after the damage.'],
 ['IT and AI spend without a plan','Tools are bought one at a time and AI pilots start without a business case, so spend rises and results do not.']
];
const LAYERS = [
 ['Vision & plans','Management\'s vision becomes an annual plan, function targets and weekly measures.','Everyone knows the number they move.'],
 ['People','Roles, skills and gated approvals designed around the new way of working, with training built in.','Teams that review and approve, not chase.'],
 ['Processes','Business and operating procedures reviewed, refined and aligned across functions: cohesive, relevant and easy to use.','Fewer hand-offs, faster turnaround.'],
 ['Systems','The FABRIVIA platform on an ERPNext core, with integrations: one connected flow where data is typed once.','One version of the truth.'],
 ['Data & AI','An enriched databank, AI agents that do the repetitive work, and AI models that forecast and plan.','Work done faster, decisions made sharper.']
];
/* The four phases: the backbone of every page. Edit durations and results here. */
const PHASES = [
 {k:'Discovery',time:'2–4 weeks',c:'var(--teal)',icon:'bulb',
  goal:'Know where you stand, and where to go.',
  does:['Review of business and operating procedures across functions','Review of processes, hand-offs and approval paths','Review of applications, infrastructure and data flow, with an AI-readiness check','Business objectives, KPIs and a baseline agreed with leadership'],
  gets:'The FABRIVIA Digital Enterprise Blueprint: your transformation and AI roadmap, with objectives, KPIs, milestones and expected improvements',
  decide:'Which Stabilise priorities to take forward',
  tools:'Process and IT review playbooks, KPI baseline',
  proman:['Transformation and AI roadmap, with objectives, KPIs, milestones and improvements']},
 {k:'Stabilise',time:'Up to 90 days',c:'var(--gold)',icon:'flag',
  goal:'Fix what hurts most, and see the impact fast.',
  does:['Fix critical process gaps and update operating procedures','Close IT system gaps and optimise the ERP','Bring IT systems and AI agents into sync','Deploy ready-made AI agents and products for critical processes'],
  gets:'Immediate, visible improvement in turnaround, control and data quality',
  decide:'Which functions to build out next',
  tools:'Ready-made FAB-Agents, ERPNext, FAB-Support',
  proman:['Improved operating procedure documents','ERP optimised to how each division works','3 AI agents: PR-to-PI automation, PO review automation, sales team performance report']},
 {k:'Build',time:'3–6 months',c:'var(--pink)',icon:'dash',
  goal:'Connect every function, and see the whole business.',
  does:['Build and deploy solutions across functions','Management and role-based dashboards for live visibility and insight','Role-based homepages, so everyone starts from their own work','Adoption and training across teams'],
  gets:'Higher productivity, better collaboration and decisions made on live data',
  decide:'Which AI use cases to scale',
  tools:'FAB-MIS, FAB-CRM, FAB-PMS, FAB-Sales, custom apps',
  proman:['Proposal & Quotation Engine: quotations in 2–3 days, down from 12–18','Service app and IT support desk automation','Foundry ERP','MIS and role-based homepages']},
 {k:'Scale',time:'6–18 months, then ongoing',c:'var(--violet)',icon:'ai',
  goal:'Let AI and automation multiply output.',
  does:['Automate the remaining repetitive work','AI models for agreed use cases: sales forecasting, production planning, design automation','Group-level MIS and visual insights for decisions','Continuous improvement, measured against the KPIs'],
  gets:'More output and sharper decisions, with the team you already have',
  decide:'Scope and cadence of ongoing improvement',
  tools:'AI models, FAB-OrgTwin, FAB-Agent',
  proman:['2D and 3D design automation','Sales forecasting','Production planning and forecasting','Group-level MIS and visual insights for decision making']}
];
/* Entry packs: the fastest way into Stabilise */
const PACKS = [
 ['Quote-to-Cash','From enquiry to cash collected','var(--gold)','sales',['FAB-CRM (Fieldwise) for leads and field sales','Lead Qualifier agent','Proposal & Quotation Engine','FAB-Sales: orders, invoicing and collections']],
 ['Procure-to-Pay','From purchase request to supplier paid','var(--teal)','finance',['PR-to-PO and PO review automation','GRN Processing agent','Purchase Invoice Automation','Gated approvals with a full audit trail']],
 ['Leadership Cockpit','The whole business on one screen','var(--violet)','dash',['FAB-MIS dashboards for the MD and leadership','Role-based homepages','FAB-PMS: balanced scorecard and KPIs','Live data from ERP and other systems']]
];
const INDUSTRIES = [
 ['Manufacturing & engineering','ERP, production planning, procurement, inventory, quality and service automation.','Lead → production → dispatch → service','gear',['Heavy engineering & equipment','Fabrication & structural','Foundry & castings','Process & mineral equipment']],
 ['Infrastructure & construction','Project controls, procurement, equipment management and site visibility across locations.','Project → procurement → execution → billing','flag',[]],
 ['Trading & distribution','Lead-to-order integration, inventory, logistics and customer intelligence.','Lead → quotation → order → delivery → collection','sales',[]],
 ['Business services','CRM, workflow automation, document intelligence and AI assistants.','Lead → delivery → invoicing','service',[]]
];
const DOMAINS = [
 ['Engineering','bulb','var(--teal)',['2D and 3D design automation','Drawing and revision management','Techno-commercial proposals and quotations']],
 ['Manufacturing','gear','var(--gold)',['Production planning and forecasting','Shop-floor tracking and quality','Maintenance and plant MIS']],
 ['Supply chain','finance','var(--pink)',['Purchase request to supplier invoice','GRN, inventory and stores','Logistics and dispatch']],
 ['Airline operations','pin','var(--violet)',['Cabin crew management','In-flight operations','Emergency response']],
 ['Talent acquisition','people','var(--teal)',['Sourcing and screening','Interview and selection workflows','Offer and onboarding']]
];
const REGIONS = [
 ['India','Focus market','Head office and delivery team in Bengaluru, with on-site Discovery and rollout.'],
 ['Middle East','Focus market','UAE and the GCC: on-site workshops for Discovery and go-live, remote delivery in between.'],
 ['Europe','Also serving','Remote-first delivery with overlapping working hours, and hosting in your region.'],
 ['USA','Also serving','Remote-first delivery with planned overlap hours, and hosting in your region.']
];
const OFFER = [
 ['Discovery & roadmap','We review, refine and align your business and operating procedures, processes, software and data across every function, and turn them into a roadmap in three phases: Optimise, Build and Scale.','Fixed scope · about 6 weeks'],
 ['Process optimisation','Faster turnaround across functions: fewer dependencies, faster approvals, stricter gated approvals where they matter, and SOPs people actually follow.','Priced after Discovery'],
 ['AI agents & automation','AI agents and process automations that take repetitive tasks off your people, so they review and approve instead of doing everything.','Priced after Discovery'],
 ['AI-led scale models','Sales forecasting, design automation, production forecasting and planning, and end-to-end IT ownership on the FABRIVIA platform.','Priced after Discovery']
];
const ENGAGE = [
 ['Digital Discovery','Fixed fee','2–4 weeks',['Review of procedures, processes and approval paths','Review of applications, infrastructure and data','Objectives, KPIs and a baseline agreed with leadership','Your Digital Enterprise Blueprint'],true],
 ['90-day Stabilise','Fixed scope','up to 90 days',['Critical process and IT gaps fixed','ERP optimised, systems and agents in sync','Priority workflows automated with ready-made agents','Essential management dashboards'],false],
 ['Enterprise transformation','Milestones','Build and Scale, 6–18 months',['Solutions across functions','Role-based dashboards and homepages','AI models for agreed use cases','Measured against the Blueprint KPIs'],false],
 ['Managed digital operations','Retainer','monthly, ongoing',['Application support and IT desk','Cloud hosting and operations','Platform and agents kept up to date','Regular value reviews'],false]
];
const REVIEW = ['Business and operating procedures (SOPs)','Processes and hand-offs across functions','Turnaround times and approval paths','Software, IT and data flow','Repetitive tasks ready for automation','Roles and skills'];
const HORIZONS = [
 ['Optimise','0–6 months','Faster, leaner processes',['Processes and SOPs refined and aligned across functions','Turnaround time cut by removing dependencies','Faster approvals, with stricter gated approvals where risk is high'],'var(--gold)'],
 ['Build','6–12 months','Automate the repetitive',['AI agents and process automation take repetitive tasks off people','Teams move from doing everything to review and approve','Integrated systems: data typed once, flowing end to end'],'var(--pink)'],
 ['Scale','12–24 months','Multiply output',['AI-led sales forecasting','Design automation','Production forecasting and planning, and more'],'var(--violet)']
];
const LEVERS = ['Reviewed, refined & aligned procedures','Optimised processes & turnaround','AI agents & automation','AI-led forecasting & planning'];
const PROMAN = ['ERPNext running across divisions, trimmed to how each one works','Leads synced automatically into the ERP','AI-drafted proposals and quotations','Purchase-invoice automation','Custom approval workflows, such as transport cost control','Knowledge portals for each division','A 90-day AI literacy programme for staff'];
const TRUST = [
 ['Your data, your ownership','A dedicated instance, hosted in India or in your region. Export everything, any time.'],
 ['No lock-in','An open-source ERPNext core and standard data formats.'],
 ['Agents act, people approve','Prices, payments and dispatch always pass a human approval. Every action is logged.'],
 ['Right-sized AI','The lightest model that does the job; private or zero-retention models for sensitive steps.'],
 ['Secure by default','Role-based access, backups and monitored infrastructure.'],
 ['One accountable partner','From Discovery to day-to-day running, one team owns the result.']
];
const WHY = [
 ['Operator DNA','35 years of industrial operating leadership, paired with 25+ years of enterprise technology and AI leadership.'],
 ['Proven on the shop floor','AI-led transformation already running in a multi-division manufacturing group.'],
 ['Reusable IP','Agent templates, AI models and playbooks, so your deployment starts from proven patterns.'],
 ['Outcome-accountable','Phased delivery with milestone-based ROI tracking against an agreed baseline.']
];
const FAQ = [
 ['Where do we start?','With Discovery, which takes 2 to 4 weeks. We review your operating procedures, processes and IT systems across every function, agree objectives and KPIs with leadership, and give you a transformation and AI roadmap in three phases: Stabilise, Build and Scale. You decide what to take forward.'],
 ['Does automation replace our people?','No. The aim is to multiply output with the team you already have. Agents take on the repetitive tasks, and your people move from doing everything to reviewing and approving, with more time for customers, quality and growth.'],
 ['Do we have to replace our current ERP or accounting system?','Not by default. Discovery reviews the software you already use, and we consolidate only where it pays. The FABRIVIA platform runs on an ERPNext core, trimmed to what you need, with bridges from Tally or other systems so there is no big-bang switch.'],
 ['What does it cost to start?','Discovery has a fixed scope, and its fee is agreed with you before we start. It ends with a costed roadmap. Everything after it is priced on your specific needs, so you only commit to what the roadmap justifies.'],
 ['How soon will we see results?','Stabilise is designed for immediate impact, within 1 to 3 months: critical gaps fixed and the first AI agents live. Build brings connected functions and live dashboards within 3 to 6 months, and Scale multiplies output over 6 to 18 months. Every phase is measured against the KPIs set in Discovery.'],
 ['Is our data safe with AI?','Your data stays on a dedicated site, hosted in India or your region, with role-based access. Agents act through approvals, every action is logged, and sensitive steps use private or zero-retention models.'],
 ['Who is this built for?','Growing MSMEs and mid-sized companies in India, the Middle East, Europe and the USA that want more output without growing headcount at the same pace. Manufacturing and engineering come first: our roots are in equipment, fabrication and castings.'],
 ['Do you work with companies outside India?','Yes. India and the Middle East are our focus markets, and we also serve companies in Europe and the USA. Delivery is remote-first with overlapping working hours, with on-site workshops for Discovery and go-live where they help, and hosting in your region.']
];
const OFFICE = 'Fabrivia Solutions Private Limited\nNo. 5, Phase 2, Big Banyan Tree Road, KIADB\nKumbalgodu, Bengaluru, Karnataka 560074';
const CATS = ['All','Platform','AI agent','App','Dashboard','Service'];
const SEGS = ['Sales','Execution','Finance','Support','Closure','Cross-cycle'];
const STATUSES = ['In pilot','In build','Planned'];

/* ---------- Small pieces ---------- */
const Arrow = () => html`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>`;
const Check = () => html`<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="8" stroke="var(--teal)" strokeWidth="1.5"/><path d="M5.5 9.2l2.3 2.3 4.7-5" stroke="var(--teal)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>`;
const ASSET = BASE+'brand/';
const Logo = () => html`<a href="/" className="flex items-center gap-2.5 min-h-[44px]" aria-label="FABRIVIA home">
  <${Mark} size=${36}/>
  <span className="wordmark">FABRI<span className="via">VIA</span></span></a>`;
/* FABRIVIA mark: the woven-thread symbol from the logo. A lighter version is used on dark backgrounds. */
function Mark({size}){
  return html`<span className="mark shrink-0" style=${{height:size+'px',width:Math.round(size*1.246)+'px'}} aria-hidden="true">
    <img className="mark-l" src=${ASSET+'fabrivia-mark.png'} alt="" width=${Math.round(size*1.246)} height=${size}/>
    <img className="mark-d" src=${ASSET+'fabrivia-mark-dark.png'} alt="" width=${Math.round(size*1.246)} height=${size}/></span>`;
}
const Eyebrow = ({children}) => html`<p className="mono text-teal">${Array.isArray(children)?children.map(T):T(children)}</p>`;
const Head = ({eyebrow, title, sub}) => html`<div className="max-w-3xl">
  <${Eyebrow}>${eyebrow}<//>
  <h2 className="display font-semibold text-ink mt-4 text-[clamp(1.55rem,3.3vw,2.5rem)]">${T(title)}</h2>
  ${sub && html`<p className="text-mute mt-4 text-lg max-w-2xl">${T(sub)}</p>`}</div>`;

/* ---------- Nav ---------- */
const LINKS = [['Approach','/how'],['Services','/solutions'],['Products','/products'],['Industries','/industries'],['Case studies','/case-studies'],['Company','/company']];
function Nav({route}){
  const [open,setOpen] = useState(false);
  const links = LINKS;
  return html`<header className="sticky z-50" style=${{top:'env(safe-area-inset-top, 0px)'}}>
    <div className="wrap pt-4">
      <nav className="glass flex items-center justify-between px-5 py-3" style=${{borderRadius:999}}>
        <${Logo}/>
        <div className="hidden lg:flex items-center gap-8 text-sm">${links.map(l=>html`<a key=${l[1]} className=${'navlink'+(route===l[1].slice(1)?' on':'')} aria-current=${route===l[1].slice(1)?'page':undefined} href=${l[1]}>${T(l[0])}</a>`)}</div>
        <div className="flex items-center gap-2">
          <a href="/assessment" className="navlink font-semibold text-ink whitespace-nowrap hidden lg:inline-block">Free assessment</a>
          <a href="#contact" className="btn btn-primary text-sm nav-cta" style=${{padding:'.6rem 1.1rem'}}>Book Discovery</a>
          <button id="nav-toggle" className="lg:hidden pill" aria-expanded=${open} onClick=${()=>setOpen(!open)}>${open?'Close':'Menu'}</button>
        </div>
      </nav>
      ${open && html`<div className="glass mt-2 p-4 flex flex-col gap-3 lg:hidden">${links.map(l=>html`<a key=${l[1]} href=${l[1]} className="text-ink py-1" onClick=${()=>setOpen(false)}>${T(l[0])}</a>`)}<a href="#contact" className="btn btn-primary justify-center" onClick=${()=>setOpen(false)}>Book Discovery</a><a href="/assessment" className="btn btn-ghost justify-center" onClick=${()=>setOpen(false)}>Free 3-minute assessment</a></div>`}
    </div></header>`;
}

/* ---------- Hero: outcome-led, with the department lift board ---------- */
const DRIVERS = [
 ['Reviewed, refined & aligned procedures','var(--teal)'],
 ['Optimised turnaround & gated approvals','var(--gold)'],
 ['AI agents & automation','var(--pink)'],
 ['AI-led forecasting & planning','var(--violet)'],
 ['FABRIVIA platform','var(--gold)',true],
 ['Enriched databank','var(--teal)']
];
const LIFT = [
 ['Marketing','More qualified leads, less chasing',34,78],
 ['Sales','Faster quotes, higher win rate',40,88],
 ['Operations','On-time delivery, less rework',38,92],
 ['Finance','Shorter cash cycle, live P&L',42,84],
 ['Service','Higher uptime, repeat revenue',30,80],
 ['People','Skills that grow with the plan',36,76],
 ['Innovation & R&D','New designs out faster',28,72]
];
/* Home proof: real numbers from Proman Group. Edit here when the figures change. */
const HOME_PROOF = [
 ['10 divisions','and 9 locations connected','to one integrated MIS platform'],
 ['Every request','tracked, from customer service to internal IT support','service automation on one consolidated dashboard'],
 ['4 regions','India · Middle East · Europe · USA','remote-first, on-site when it helps']
];
function Hero({enquire}){
  const demo=e=>{ if(enquire){ e.preventDefault(); enquire({name:'Discovery'}); } };
  return html`<section id="top" className="wrap pt-10 pb-14 lg:pt-12">
    <div className="grid lg:grid-cols-[1.1fr_.9fr] gap-10 items-center">
      <div className="min-w-0">
        <p className="mono text-teal">For manufacturing & engineering MSMEs</p>
        <h1 className="display font-semibold text-ink mt-5 text-[clamp(2.1rem,4.4vw,3.5rem)]">AI-led digital transformation <span className="grad-text">for growing MSMEs.</span></h1>
        <p className="text-mute text-lg mt-5 max-w-xl">We fix how your business runs, then put your systems and AI to work, in four phases: Discovery, Stabilise, Build and Scale. Each one is tied to your business objectives and shows measurable results. Built and proven in a major heavy-engineering equipment manufacturing group.</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href="#contact" onClick=${demo} className="btn btn-primary">Book a Discovery call <${Arrow}/></a>
          <a href="/assessment" className="btn btn-ghost">Take the 3-minute assessment</a>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 max-w-xl">
          ${HOME_PROOF.map(k=>html`<div key=${k[1]} className="glass p-4 min-w-0"><dt className="display font-semibold text-xl grad-text whitespace-nowrap">${k[0]}</dt><dd className="text-ink text-sm mt-1">${k[1]}</dd><dd className="text-mute text-xs mt-1">${k[2]}</dd></div>`)}
        </dl>
      </div>
      <${HeroScene}/>
    </div>
  </section>`;
}
function Strip(){
  const items=['Review','Refine','Align','Optimise','Build','Scale','Faster turnaround','Gated approvals','AI agents','Sales forecasting','Design automation','Production planning','Same team, more output'];
  const row = items.concat(items);
  return html`<div className="relative z-[1] border-y border-line overflow-hidden py-4" aria-hidden="true"><div className="marquee">${row.map((t,i)=>html`<span key=${i} className="mono text-mute flex items-center gap-10">${T(t)}<span className="grad-text">◆</span></span>`)}</div></div>`;
}

/* ---------- Inner-page hero ---------- */
function PageHero({eyebrow,title,sub,children}){
  return html`<section className="wrap pt-14 pb-6 lg:pt-20">
    <${Eyebrow}>${eyebrow}<//>
    <h1 className="display font-semibold text-ink mt-5 text-[clamp(2rem,4.6vw,3.6rem)] max-w-4xl">${title}</h1>
    ${sub && html`<p className="text-mute text-lg mt-6 max-w-2xl">${T(sub)}</p>`}
    ${children}
  </section>`;
}

/* ---------- Why growth stalls: disconnected today, connected with FABRIVIA ---------- */
const NODES = ['Vision','Plans','People','Processes','Systems','Data'];
const APART = [[86,44],[300,168],[430,58],[84,262],[248,322],[438,290]];
const WOVEN = [[260,52],[396,116],[396,244],[260,308],[124,244],[124,116]];
function Gaps(){
  const still = useMemo(()=>window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,[]);
  const [woven,setWoven]=useState(false); const held=useRef(false);
  useEffect(()=>{ if(still) return; const t=setInterval(()=>{ if(!held.current) setWoven(w=>!w); },3600); return ()=>clearInterval(t); },[]);
  const pick=v=>{ held.current=true; setWoven(v); };
  const pos=woven?WOVEN:APART;
  return html`<section id="gaps" className="wrap py-20">
    <${Head} eyebrow="Why growth stalls" title="Your business has grown. Have your systems kept up?" sub="Most businesses don't lack effort. They lose it in the gaps: between functions, between systems, and between what people know and what the business can see."/>
    <div className="grid lg:grid-cols-[1fr_1.05fr] gap-4 mt-10 items-stretch">
      <div className="glass glow-card p-6 sm:p-6 min-w-0 flex flex-col">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Compare today with FABRIVIA">
          <button className=${'pill '+(!woven?'on':'')} aria-pressed=${!woven} onClick=${()=>pick(false)}>Today</button>
          <button className=${'pill '+(woven?'on':'')} aria-pressed=${woven} onClick=${()=>pick(true)}>Connected with ${SA}</button>
        </div>
        <svg viewBox="0 0 520 360" className="w-full mt-4" role="img" aria-label=${woven?'Vision, plans, people, processes, systems and data connected through FABRIVIA':'Vision, plans, people, processes, systems and data scattered and disconnected'}>
          <defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stopColor="var(--gold)"/><stop offset=".5" stopColor="var(--pink)"/><stop offset="1" stopColor="var(--violet)"/></linearGradient></defs>
          <g className="fade" style=${{opacity:woven?1:0}}>
            ${WOVEN.map((p,i)=>html`<path key=${'r'+i} d=${'M260 180 L'+p[0]+' '+p[1]} stroke="var(--violet)" strokeWidth="2" className="flow" strokeOpacity=".75" fill="none"/>`)}
            <path d=${'M'+WOVEN.map(p=>p.join(' ')).join(' L')+' Z'} stroke="url(#gg)" strokeWidth="2" fill="none" strokeOpacity=".55"/>
            <circle cx="260" cy="180" r="44" fill="var(--bg2)" stroke="var(--pink)" strokeWidth="2"/>
            <text x="260" y="185" textAnchor="middle" fill="var(--ink)" style=${{font:'800 13.5px Montserrat, var(--body)',letterSpacing:'.02em'}}>FABRI<tspan fill="var(--gold)">VIA</tspan></text>
          </g>
          <g className="fade" style=${{opacity:woven?0:1}}>
            ${[[0,1,'re-typed'],[2,5,'waiting'],[3,4,'lost'],[1,4,'no data']].map(([a,b,t],k)=>{ const A=APART[a],B=APART[b],mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,L=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/L,uy=(B[1]-A[1])/L; return html`<g key=${'b'+k}>
              <line x1=${A[0]+ux*24} y1=${A[1]+uy*24} x2=${mx-ux*15} y2=${my-uy*15} stroke="var(--mute)" strokeDasharray="4 5" strokeWidth="1.5"/>
              <line x1=${mx+ux*15} y1=${my+uy*15} x2=${B[0]-ux*24} y2=${B[1]-uy*24} stroke="var(--mute)" strokeDasharray="4 5" strokeWidth="1.5"/>
              <circle cx=${mx} cy=${my} r="11" fill="var(--bg2)" stroke="var(--gold)" strokeWidth="1.5"/><path d=${'M'+(mx-4)+' '+(my-4)+'l8 8M'+(mx+4)+' '+(my-4)+'l-8 8'} stroke="var(--gold)" strokeWidth="1.8" strokeLinecap="round"/>
              <text x=${mx+(Math.abs(ux)<.3?34:0)} y=${my+(Math.abs(ux)<.3?4:26)} textAnchor="middle" fill="var(--gold)" style=${{font:'600 12px var(--body)'}}>${t}</text></g>`; })}
          </g>
          ${NODES.map((n,i)=>html`<g key=${n} className="node" style=${{transform:'translate('+pos[i][0]+'px,'+pos[i][1]+'px)'}}>
            <rect x="-56" y="-20" width="112" height="40" rx="12" fill="var(--bg2)" stroke=${woven?'var(--teal)':'var(--line)'} strokeDasharray=${woven?'0':'5 5'}/>
            <text y="5" textAnchor="middle" fill=${woven?'var(--ink)':'var(--mute)'} style=${{font:'600 14px var(--body)'}}>${n}</text></g>`)}
        </svg>
        <p className="text-mute text-sm mt-auto pt-3">${woven?'Connected: every function pulls toward the same plan.':'Disconnected: every function works hard, in a different direction.'}</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4 min-w-0">${GAPS.map((g,i)=>html`<div key=${g[0]} className="glass lift p-6 min-w-0">
        <p className="mono" style=${{color:i%2?'var(--pink)':'var(--gold)'}}>Gap ${String(i+1).padStart(2,'0')}</p>
        <h3 className="text-ink font-semibold mt-2">${g[0]}</h3><p className="text-mute text-[.95rem] mt-1">${g[1]}</p></div>`)}</div>
    </div>
  </section>`;
}

/* ---------- Discovery first, then a three-phase roadmap: Optimise, Build, Scale ---------- */
function Roadmap(){
  return html`<section id="roadmap" className="wrap py-20">
    <${Head} eyebrow="How we start" title="First we review how your business really runs." sub="Discovery reviews your business and operating procedures, processes, software and data across every function. We refine and align them into one cohesive, easy-to-use way of working, and turn the findings into a roadmap in three phases: Optimise, Build and Scale."/>
    <div className="grid lg:grid-cols-[.8fr_2.2fr] gap-4 mt-10">
      <div className="glass glow-card p-6 min-w-0" style=${{borderColor:'var(--teal)'}}>
        <p className="mono text-teal">Discovery reviews</p>
        <ul className="mt-4 flex flex-col gap-2.5 text-ink">${REVIEW.map(r=>html`<li key=${r} className="flex gap-2"><span className="shrink-0 mt-0.5"><${Check}/></span>${r}</li>`)}</ul>
        <div className="mt-6 pt-4 border-t border-line"><p className="price font-semibold text-2xl grad-text">Fixed scope</p><p className="text-mute text-sm">about 6 weeks, agreed upfront</p></div>
      </div>
      <div className="grid md:grid-cols-3 gap-4 min-w-0">${HORIZONS.map((h,i)=>html`<article key=${h[0]} className="glass lift p-6 flex flex-col gap-3 min-w-0">
        <div className="flex items-center justify-between gap-2"><p className="mono text-mute">Phase ${i+1}</p><span className="text-xs rounded-full border border-line px-2.5 py-0.5 text-mute">${h[1]}</span></div>
        <h3 className="display font-semibold text-3xl" style=${{color:h[4]}}>${h[0]}</h3>
        <p className="text-ink font-semibold -mt-1">${h[2]}</p>
        <ul className="flex flex-col gap-2 text-[.95rem] text-ink">${h[3].map(t=>html`<li key=${t} className="flex gap-2"><i className="inline-block w-1.5 h-1.5 rounded-full mt-2.5 shrink-0" style=${{background:h[4]}}></i><span>${T(t)}</span></li>`)}</ul>
      </article>`)}</div>
    </div>
    <div className="glass p-6 sm:p-8 mt-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2"><p className="display font-semibold text-lg text-ink">Performance rises step by step, toward <span className="grad-text">a 3x–10x target</span></p><p className="text-mute text-sm">Each step builds on the one before, all on the ${SA} platform.</p></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5 items-end">${LEVERS.map((l,i)=>html`<div key=${l} className="flex flex-col gap-2 min-w-0">
        <div className="rounded-2xl" style=${{height:(48+i*30)+'px',background:'var(--grad)',opacity:.35+i*.2}}></div>
        <p className="text-ink font-semibold text-sm"><span className="mono text-mute block">Step ${i+1}</span>${l}</p></div>`)}</div>
    </div>
  </section>`;
}

/* ---------- The FABRIVIA model: five layers on one thread ---------- */
function Model(){
  return html`<section id="model" className="wrap py-20">
    <${Head} eyebrow="The FABRIVIA model" title="Connecting processes, from vision to data." sub="We work through five layers, in this order. When all five pull in one direction, performance multiplies instead of adding up."/>
    <div className="relative mt-10">
      <div className="thread hidden sm:block" aria-hidden="true"><i></i></div>
      <ol className="flex flex-col gap-3">${LAYERS.map((l,i)=>html`<li key=${l[0]} className="glass lift p-6 sm:pl-20 relative grid md:grid-cols-[.8fr_1.6fr_1.1fr] gap-x-6 gap-y-2 items-center min-w-0">
        <span className="hidden sm:flex absolute left-[14px] top-1/2 -translate-y-1/2 w-7 h-7 rounded-full items-center justify-center mono text-xs avatar" style=${{letterSpacing:0}}>${i+1}</span>
        <h3 className="display font-semibold text-lg text-ink"><span className="sm:hidden mono text-teal mr-2">${String(i+1).padStart(2,'0')}</span>${l[0]}</h3>
        <p className="text-mute text-[.95rem]">${T(l[1])}</p>
        <p className="text-ink font-semibold text-[.95rem] md:border-l-2 md:pl-4" style=${{borderColor:'var(--teal)'}}>${l[2]}</p></li>`)}</ol>
    </div>
  </section>`;
}

/* ---------- The automation engine: signals in, three forces, outcomes out ---------- */
const SIGNALS = ['Leads & enquiries','Orders & drawings','Shop-floor events','Bills & payments','Service calls'];
const OUTS = [['Sales','Quotes out faster'],['Operations','Delivered on time'],['Finance','Cash visible daily'],['Service','Higher uptime'],['Leadership','One live cockpit']];
/* The four forces FABRIVIA brings together: [name, colour, role, description, diagram lines] */
const FORCES = [
 ['Aligned procedures','var(--gold)','The right way to work','Business and operating procedures reviewed, refined and aligned, so every function runs each process the same, better way.',['Aligned','procedures']],
 ['Integrated systems & flow','var(--violet)','Everything connected','Consolidated software and IT, with data and process flowing end to end, so nothing is typed twice.',['Integrated','systems & flow']],
 ['AI-led models','var(--teal)','See what comes next','Sales forecasting, design automation, and production forecasting and planning, built on an enriched databank.',['AI-led','models']],
 ['AI agents & automation','var(--pink)','Work done for you','Agents read, draft, match and follow up. People review and approve what matters.',['AI agents &','automation']]
];
const SCENARIOS = [
 ['A new enquiry arrives',[['Agent','Enquiry agent reads the email and drawing and extracts the specs'],['Databank','Finds similar past jobs, live material costs and stock'],['Platform','Quote follows the standard costing SOP, with margin shown'],['Person','Sales head approves on mobile'],['Outcome','Quote goes out the same day']]],
 ['An order is confirmed',[['Platform','Advance receipt is matched to the sales order'],['Databank','Capacity, BOMs and open purchase orders are checked'],['Agent','Planning and MRP agents schedule the job and raise requisitions'],['Person','Planner approves the plan and the purchase orders'],['Outcome','A delivery date the factory can keep']]],
 ['A supplier bill lands',[['Agent','Invoice agent reads the bill'],['Databank','Matches it to the purchase order and goods receipt'],['Platform','The entry posts to the books and payment is scheduled'],['Person','Finance approves the payment run'],['Outcome','Accurate payables, books always current']]],
 ['A customer reports a breakdown',[['Agent','Support agent logs the ticket from WhatsApp'],['Databank','Pulls the serial number, warranty and service history'],['Platform','Service SOP assigns an engineer and reserves the spares'],['Person','Service head confirms the visit'],['Outcome','Faster fix, and failure data feeds quality']]]
];
const ACTOR = {Agent:'var(--gold)',Databank:'var(--teal)',Platform:'var(--violet)',Person:'var(--ink)',Outcome:'var(--pink)'};
/* Hub-and-satellite layout: FABRIVIA at the centre, four forces around it. All labels sit well inside their circles. */
const HUB = [550,250]; const SAT = [[480,110],[620,110],[620,390],[480,390]]; const SR = 64;
function EngineDiagram(){
  const still = useMemo(()=>window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,[]);
  const cy = i => 90+i*80;
  const lp = i => 'M240 '+cy(i)+' C 330 '+cy(i)+', 380 250, 466 250';
  const rp = i => 'M634 250 C 720 250, 770 '+cy(i)+', 860 '+cy(i);
  const order=[0,1,3,2]; /* procedures top-left, systems top-right, agents bottom-right, AI-led models bottom-left */
  return html`<svg viewBox="0 0 1100 500" className="w-full hidden lg:block" role="img" aria-label="Signals from across the business flow into the FABRIVIA platform, where aligned procedures, integrated systems and flow, AI-led models and AI agents work together, and come out as outcomes for each function">
    <defs>
      <linearGradient id="gl" x1="0" x2="1"><stop offset="0" stopColor="var(--gold)"/><stop offset="1" stopColor="var(--violet)"/></linearGradient>
      <linearGradient id="gr" x1="0" x2="1"><stop offset="0" stopColor="var(--violet)"/><stop offset="1" stopColor="var(--teal)"/></linearGradient>
      <linearGradient id="gb" x1="0" x2="1"><stop offset="0" stopColor="var(--gold)"/><stop offset=".5" stopColor="var(--pink)"/><stop offset="1" stopColor="var(--violet)"/></linearGradient>
    </defs>
    <text x="30" y="38" fill="var(--mute)" style=${{font:'600 12px var(--mono)',letterSpacing:'.14em'}}>SIGNALS IN</text>
    <text x="550" y="38" textAnchor="middle" fill="var(--mute)" style=${{font:'600 12px var(--mono)',letterSpacing:'.14em'}}>THE ENGINE</text>
    <text x="860" y="38" fill="var(--mute)" style=${{font:'600 12px var(--mono)',letterSpacing:'.14em'}}>OUTCOMES OUT</text>
    ${SIGNALS.map((t,i)=>html`<g key=${'s'+i}>
      <path d=${lp(i)} fill="none" stroke="url(#gl)" strokeWidth="2" className="flow" strokeOpacity=".75"/>
      ${!still && html`<circle r="4.5" fill="var(--gold)"><animateMotion dur=${(2.6+i*.35)+'s'} repeatCount="indefinite" path=${lp(i)}/></circle>`}
      <rect x="30" y=${cy(i)-25} width="210" height="50" rx="14" fill="var(--bg2)" stroke="var(--line)"/>
      <text x="48" y=${cy(i)+5} fill="var(--ink)" style=${{font:'600 15px var(--body)'}}>${t}</text></g>`)}
    ${OUTS.map((t,i)=>html`<g key=${'o'+i}>
      <path d=${rp(i)} fill="none" stroke="url(#gr)" strokeWidth="2" className="flow" strokeOpacity=".75"/>
      ${!still && html`<circle r="4.5" fill="var(--teal)"><animateMotion dur=${(2.8+i*.3)+'s'} repeatCount="indefinite" path=${rp(i)}/></circle>`}
      <rect x="860" y=${cy(i)-25} width="210" height="50" rx="14" fill="var(--bg2)" stroke="var(--line)"/>
      <text x="878" y=${cy(i)-3} fill="var(--ink)" style=${{font:'600 14px var(--body)'}}>${t[0]}</text>
      <text x="878" y=${cy(i)+15} fill="var(--mute)" style=${{font:'500 12.5px var(--body)'}}>${t[1]}</text></g>`)}
    ${order.map((fi,k)=>{ const f=FORCES[fi], c=SAT[k]; return html`<g key=${'f'+fi}>
      <line x1=${HUB[0]} y1=${HUB[1]} x2=${c[0]} y2=${c[1]} stroke=${f[1]} strokeWidth="2" strokeOpacity=".7" className="flow"/>
      <circle cx=${c[0]} cy=${c[1]} r=${SR} fill="var(--bg2)"/>
      <circle cx=${c[0]} cy=${c[1]} r=${SR} fill=${f[1]} fillOpacity=".16" stroke=${f[1]} strokeWidth="2"/>
      <text x=${c[0]} y=${c[1]-4} textAnchor="middle" fill="var(--ink)" style=${{font:'600 13px var(--body)'}}>${f[4][0]}</text>
      <text x=${c[0]} y=${c[1]+13} textAnchor="middle" fill="var(--ink)" style=${{font:'600 13px var(--body)'}}>${f[4][1]}</text></g>`; })}
    <g className="breathe hub-glow">
      <circle cx=${HUB[0]} cy=${HUB[1]} r="84" fill="var(--bg2)" stroke="url(#gb)" strokeWidth="3"/>
    </g>
    <text x=${HUB[0]} y=${HUB[1]-22} textAnchor="middle" fill="var(--mute)" style=${{font:'600 12px var(--mono)',letterSpacing:'.12em'}}>PLATFORM</text>
    <text x=${HUB[0]} y=${HUB[1]+9} textAnchor="middle" fill="var(--ink)" style=${{font:'800 25px Montserrat, var(--body)',letterSpacing:'.01em'}}>FABRI<tspan fill="var(--gold)">VIA</tspan></text>
    <text x=${HUB[0]} y=${HUB[1]+32} textAnchor="middle" fill="var(--mute)" style=${{font:'600 12px var(--body)'}}>Connecting processes</text>
  </svg>`;
}
function Engine(){
  const [sc,setSc]=useState(0); const [step,setStep]=useState(0); const paused=useRef(false);
  useEffect(()=>{ if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; const t=setInterval(()=>{ if(!paused.current) setStep(s=>(s+1)%5); },2200); return ()=>clearInterval(t); },[]);
  const pick=i=>{ setSc(i); setStep(0); paused.current=false; };
  const steps=SCENARIOS[sc][1];
  return html`<section id="engine" className="wrap py-20">
    <${Head} eyebrow="The FABRIVIA engine" title="One platform. Every process in sync." sub="Signals from every function flow into the FABRIVIA platform. Aligned procedures set the right way to work, integrated systems carry it end to end, AI agents take on the repetitive work, and AI-led models forecast what comes next."/>
    <div className="glass glow-card p-4 sm:p-8 mt-10">
      <${EngineDiagram}/>
      <div className="lg:hidden flex flex-col items-center gap-3">
        <p className="mono text-mute">Signals in</p>
        <div className="flex flex-wrap justify-center gap-2">${SIGNALS.map(t=>html`<span key=${t} className="text-sm rounded-full border border-line px-3 py-1.5 text-ink">${t}</span>`)}</div>
        <div className="vflow"></div>
        <div className="w-full rounded-2xl border-2 p-6 text-center hub-glow" style=${{borderColor:'var(--pink)',background:'var(--bg2)'}}>
          <p className="mono text-mute">Platform</p>
          <p className="display font-semibold text-3xl mt-1">${SA}</p>
          <p className="text-mute text-sm mt-1">Connecting processes</p>
          <div className="grid grid-cols-2 gap-2 mt-4 text-left">${FORCES.map(f=>html`<div key=${f[0]} className="rounded-xl border p-3 min-w-0" style=${{borderColor:f[1],background:'var(--panel)'}}><p className="text-ink font-semibold text-sm">${f[0]}</p><p className="text-mute text-xs mt-0.5">${f[2]}</p></div>`)}</div>
        </div>
        <div className="vflow"></div>
        <p className="mono text-mute">Outcomes out</p>
        <div className="flex flex-wrap justify-center gap-2">${OUTS.map(t=>html`<span key=${t[0]} className="text-sm rounded-full border border-line px-3 py-1.5 text-ink"><b>${t[0]}:</b> ${t[1]}</span>`)}</div>
      </div>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">${FORCES.map(f=>html`<div key=${f[0]} className="glass lift p-6 min-w-0">
      <div className="flex items-center gap-3"><i className="inline-block w-3 h-3 rounded-full shrink-0" style=${{background:f[1],boxShadow:'0 0 18px '+f[1]}}></i><p className="mono" style=${{color:f[1]}}>${f[2]}</p></div>
      <h3 className="display font-semibold text-lg text-ink mt-3">${f[0]}</h3><p className="text-mute mt-2 text-[.95rem]">${f[3]}</p></div>`)}</div>
    <div className="glass p-6 sm:p-8 mt-4">
      <div className="flex flex-wrap items-center justify-between gap-3"><p className="display font-semibold text-lg text-ink">Watch ${SA} orchestrate</p><p className="text-mute text-sm">Pick a moment in the business and follow it through the engine.</p></div>
      <div className="flex gap-2 mt-4 overflow-x-auto pb-2">${SCENARIOS.map((s,i)=>html`<button key=${s[0]} className=${'pill '+(sc===i?'on':'')} onClick=${()=>pick(i)}>${s[0]}</button>`)}</div>
      <ol className="grid md:grid-cols-5 gap-4 mt-4">${steps.map((st,i)=>html`<li key=${sc+'-'+i}><button className=${'step w-full h-full text-left rounded-2xl border border-line p-4 '+(step===i?'live':'')} onClick=${()=>{ paused.current=true; setStep(i); }}>
        <span className="flex items-center gap-2"><i className="inline-block w-2.5 h-2.5 rounded-full" style=${{background:ACTOR[st[0]]}}></i><span className="mono" style=${{color:st[0]==='Person'?'var(--mute)':ACTOR[st[0]]}}>${i+1} · ${T(st[0])}</span></span>
        <span className="block text-ink mt-2 text-[.95rem] font-semibold">${st[1]}</span></button></li>`)}</ol>
    </div>
  </section>`;
}

/* ---------- Cycle explorer ---------- */
function Cycle({active,setActive}){
  const seg = SEGMENTS[active];
  return html`<section id="cycle" className="wrap py-20">
    <${Head} eyebrow="Your operating cycle" title="Every process, from as-is to business value." sub="Pick a segment to see how each step runs today, what we change by optimising the process and adding AI agents and AI-led models, and the outcome it delivers."/>
    <div className="flex gap-2 mt-8 overflow-x-auto pb-2" role="tablist">${SEGMENTS.map((s,i)=>html`<button key=${s.id} role="tab" aria-selected=${active===i} className=${'pill '+(active===i?'on':'')} onClick=${()=>setActive(i,true)}>${s.n} ${s.name}</button>`)}</div>
    <div className="glass mt-5 overflow-hidden">
      <div className="p-6 border-b border-line flex flex-wrap items-end justify-between gap-3">
        <div><p className="display font-semibold text-2xl text-ink">${seg.line}</p><p className="text-mute mt-1">${seg.outcome}</p></div>
        <span className="mono text-mute">${seg.rows.length} processes</span>
      </div>
      <div className="hidden md:grid grid-cols-[1.1fr_1.5fr_1.7fr_1.4fr] gap-6 px-6 py-3 border-b border-line mono text-mute"><span>Process</span><span>As-is today</span><span style=${{color:'var(--teal)'}}>What we change</span><span style=${{color:'var(--gold)'}}>Value delivered</span></div>
      ${seg.rows.map((r,i)=>html`<div key=${seg.id+i} className="rowx grid md:grid-cols-[1.1fr_1.5fr_1.7fr_1.4fr] gap-x-5 gap-y-2 px-6 py-4 border-b border-line last:border-0">
        <p className="font-semibold text-ink">${r[0]}</p>
        <p className="text-mute text-[.95rem]"><span className="md:hidden mono block mb-1">As-is</span>${r[1]}</p>
        <p className="text-ink text-[.95rem] md:border-l-2 md:pl-4" style=${{borderColor:'var(--teal)'}}><span className="md:hidden mono block mb-1" style=${{color:'var(--teal)'}}>What we change</span>${r[2]}</p>
        <p className="text-ink font-semibold text-[.95rem]"><span className="md:hidden mono block mb-1 font-normal" style=${{color:'var(--gold)'}}>Value</span>${r[3]}</p></div>`)}
    </div>
  </section>`;
}

/* ---------- Platform bento ---------- */
function Platform(){
  const roles=['MD','Sales','Planning','Stores','Production','Quality','Finance','Service'];
  const [role,setRole]=useState(0);
  const tiles=[['Approvals waiting','Quotes, POs and payments in one queue'],['Orders at risk','Late materials and bottlenecks flagged'],['Cash this week','Receipts due and payables scheduled'],['Agent activity','What the agents did, and what needs you']];
  const agents=['Lead','Enquiry intake','Quote engine','Approval routing','Sales forecast','Design automation','Production planning','MRP','Procurement','Purchase invoice','Collections','Support','Ask-your-ERP'];
  return html`<section id="platform" className="wrap py-20">
    <${Head} eyebrow="FABRIVIA platform" title="Your team works in one simple application. A proven ERP runs underneath." sub="The FABRIVIA platform is the front door: a CRM, role-based homepages, simpler screens, gated approvals, AI agents, AI-led models and dashboards. ERPNext stays as the core engine for transactions and compliance, trimmed to what you need."/>
    <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mt-10">
      <div className="glass lift p-6 md:col-span-4 min-w-0">
        <p className="mono" style=${{color:'var(--gold)'}}>Role-based homepage</p>
        <h3 className="display font-semibold text-xl text-ink mt-2">One home per role, built around today's work.</h3>
        <div className="flex gap-2 mt-5 overflow-x-auto pb-1">${roles.map((r,i)=>html`<button key=${r} className=${'pill '+(role===i?'on':'')} onClick=${()=>setRole(i)}>${r}</button>`)}</div>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">${tiles.map((t,i)=>html`<div key=${t[0]} className="rounded-2xl border border-line p-4" style=${{background:'var(--panel)'}}>
          <p className="text-ink font-semibold">${t[0]}</p><p className="text-mute text-sm mt-1">${t[1]}</p>
          <div className="bar mt-3"><i style=${{transform:'scaleX('+((38+((role*17+i*23)%55))/100)+')',background:i%2?'var(--gold)':'var(--teal)'}}></i></div></div>`)}</div>
        <p className="text-mute text-xs mt-3">Illustrative layout for the ${roles[role]} role.</p>
      </div>
      <div className="glass lift p-6 md:col-span-2 min-w-0">
        <p className="mono text-teal">AI agent layer</p>
        <h3 className="display font-semibold text-xl text-ink mt-2">Agents act. People approve.</h3>
        <div className="flex flex-wrap gap-2 mt-4">${agents.map((a,i)=>html`<span key=${a} className="text-sm rounded-full border border-line px-3 py-1 text-ink flex items-center gap-2"><i className="pulse inline-block w-1.5 h-1.5 rounded-full" style=${{background:'var(--teal)',animationDelay:(i*.25)+'s'}}></i>${a}</span>`)}</div>
        <p className="text-mute text-sm mt-4">Prices, payments and dispatch always pass a human approval, and every agent action is logged.</p>
      </div>
      <div className="glass lift p-6 md:col-span-2 min-w-0"><p className="mono text-mute">Core engine</p><h3 className="display font-semibold text-xl text-ink mt-2">ERPNext, trimmed</h3><p className="text-mute text-sm mt-2">Selling, buying, stock, manufacturing, quality, accounts and GST. Unused features are hidden, never forked, so upgrades stay clean.</p></div>
      <div className="glass lift p-6 md:col-span-2 min-w-0"><p className="mono text-mute">Knowledge layer</p><h3 className="display font-semibold text-xl text-ink mt-2">AI grounded in your documents</h3><p className="text-mute text-sm mt-2">SOPs, drawings and records become searchable knowledge through retrieval and a knowledge graph.</p></div>
      <div className="glass lift p-6 md:col-span-2 min-w-0"><p className="mono text-mute">Integrations</p><h3 className="display font-semibold text-xl text-ink mt-2">Connected to how you work</h3><div className="flex flex-wrap gap-2 mt-3">${['E-invoicing & tax','Bank feeds','WhatsApp','Email','Tally & accounting bridges','Your existing apps'].map(t=>html`<span key=${t} className="text-sm rounded-full border border-line px-3 py-1 text-mute">${t}</span>`)}</div></div>
      <div className="glass lift p-6 md:col-span-3 min-w-0">
        <p className="mono" style=${{color:'var(--gold)'}}>Management cockpit</p><h3 className="display font-semibold text-xl text-ink mt-2">Decide today, not at month-end.</h3>
        <svg viewBox="0 0 400 90" className="w-full mt-4" role="img" aria-label="Illustrative trend line"><path d="M0 70 L50 62 L100 66 L150 48 L200 52 L250 34 L300 30 L350 16 L400 10 L400 90 L0 90 Z" fill="var(--teal)" fillOpacity=".12"/><path d="M0 70 L50 62 L100 66 L150 48 L200 52 L250 34 L300 30 L350 16 L400 10" fill="none" stroke="var(--teal)" strokeWidth="2.5"/><circle cx="400" cy="10" r="4" fill="var(--gold)"/></svg>
        <p className="text-mute text-sm mt-2">Order book, capacity, delivery, cash, margin and service on one screen. Illustrative chart.</p>
      </div>
      <div className="glass lift p-6 md:col-span-3 min-w-0">
        <p className="mono text-teal">Niche technology, right-sized</p><h3 className="display font-semibold text-xl text-ink mt-2">The lightest technology that delivers the outcome.</h3>
        <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-sm text-ink">${['No-code / low-code platforms','Right-sized AI models','Forecasting & planning models','Agentic automation','Open-source ERP core','Client sites hosted in your region'].map(t=>html`<li key=${t} className="flex items-center gap-2"><${Check}/>${t}</li>`)}</ul>
      </div>
    </div>
  </section>`;
}

/* ---------- Catalogue (CMS-backed) ---------- */
function Catalogue({products, dbState, openProduct}){
  const [cat,setCat]=useState('All'); const [seg,setSeg]=useState('All'); const [q,setQ]=useState('');
  const list = useMemo(()=>products.filter(p=>(cat==='All'||p.category===cat)&&(seg==='All'||p.segment===seg)&&(!q||((p.name||'')+' '+(p.summary||'')).toLowerCase().includes(q.toLowerCase()))),[products,cat,seg,q]);
  return html`<section id="catalogue" className="wrap py-20">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <${Head} eyebrow="Product catalogue" title="Off-the-shelf products, configured to your cycle." sub="Agents, apps, dashboards and services you can deploy one at a time or as a full platform."/>
    </div>
    <div className="glass p-4 mt-8 flex flex-col gap-3">
      <div className="flex flex-wrap gap-2 items-center">
        <label htmlFor="cat-search" className="text-sm font-semibold text-ink">Search products</label><input id="cat-search" type="search" className="field" style=${{maxWidth:320}} placeholder="e.g. invoice, CRM" value=${q} onChange=${e=>setQ(e.target.value)}/>
        <select id="cat-seg" className="field" style=${{maxWidth:220}} value=${seg} onChange=${e=>setSeg(e.target.value)} aria-label="Filter by segment"><option value="All">All segments</option>${SEGS.map(s=>html`<option key=${s} value=${s}>${s}</option>`)}</select>
        <span className="mono text-mute ml-auto">${list.length} of ${products.length}</span>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">${CATS.map(c=>html`<button key=${c} className=${'pill '+(cat===c?'on':'')} onClick=${()=>setCat(c)}>${c}</button>`)}</div>
    </div>
    ${products.length===0 ? html`<div className="glass p-10 mt-5 text-center">
        <p className="display font-semibold text-xl text-ink">${dbState==='loading'?'Loading the catalogue…':'The catalogue is empty right now.'}</p>
        <p className="text-mute mt-2 max-w-lg mx-auto">${dbState==='none'?'The catalogue could not be loaded. Please refresh the page, or ask us for the product list.':'Products will appear here shortly.'}</p></div>`
    : list.length===0 ? html`<div className="glass p-10 mt-5 text-center"><p className="text-ink font-semibold">No products match these filters.</p><button className="pill mt-4" onClick=${()=>{setCat('All');setSeg('All');setQ('');}}>Clear filters</button></div>`
    : html`<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">${list.map(p=>html`<button key=${p.id} className="glass lift p-6 text-left flex flex-col gap-3 min-w-0" onClick=${()=>openProduct(p)}>
        <div className="flex items-center justify-between gap-2"><span className="mono" style=${{color:p.category==='AI agent'?'var(--teal)':'var(--gold)'}}>${p.category}</span><span className="text-xs rounded-full border border-line px-2.5 py-0.5 text-mute">${p.status}</span></div>
        <h3 className="display font-semibold text-xl text-ink">${p.name}</h3>
        <p className="text-mute text-[.95rem]">${p.summary}</p>
        <div className="mt-auto pt-2 flex items-center justify-between text-sm"><span className="text-mute">${p.segment}</span><span className="text-teal font-semibold inline-flex items-center gap-1">Details <${Arrow}/></span></div></button>`)}</div>`}
  </section>`;
}
function ProductModal({p, close, enquire}){
  useEffect(()=>{ const k=e=>{ if(e.key==='Escape') close(); }; window.addEventListener('keydown',k); return ()=>window.removeEventListener('keydown',k); },[]);
  return html`<div className="scrim flex items-end sm:items-center justify-center p-4" onClick=${close}>
    <div className="sheet w-full max-w-xl p-8 max-h-[88vh] overflow-y-auto" role="dialog" aria-modal="true" aria-label=${p.name} onClick=${e=>e.stopPropagation()}>
      <div className="flex items-start justify-between gap-4"><div><p className="mono" style=${{color:'var(--gold)'}}>${p.category} · ${p.segment}</p><h3 className="display font-semibold text-3xl text-ink mt-2">${p.name}</h3></div><button className="pill" onClick=${close}>Close</button></div>
      <p className="text-mute mt-4">${p.summary}</p>
      ${(p.outcomes||[]).length>0 && html`<div className="mt-5"><p className="mono text-teal">Business outcomes</p><ul className="mt-3 flex flex-col gap-2">${p.outcomes.map((o,i)=>html`<li key=${i} className="flex gap-2 text-ink"><span className="shrink-0 mt-0.5"><${Check}/></span>${o}</li>`)}</ul></div>`}
      <div className="flex flex-wrap items-center justify-between gap-3 mt-8"><span className="text-sm rounded-full border border-line px-3 py-1 text-mute">Status: ${p.status}</span><button className="btn btn-primary" onClick=${()=>enquire(p)}>Enquire about this <${Arrow}/></button></div>
    </div></div>`;
}

/* ---------- Process, value calculator, why, FAQ ---------- */
const More = ({href,children}) => html`<a href=${href} className="link-more font-semibold inline-flex items-center gap-2 min-h-[44px]">${children} <${Arrow}/></a>`;

/* ---------- Results by department ---------- */
function Departments({full}){
  return html`<section id="departments" className="wrap py-20">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <${Head} eyebrow="Results by function" title="Every function performs higher. Together." sub=${full?'What changes in each function, and the measures we commit to move against your Discovery baseline.':'Eight functions on one FABRIVIA platform. Each gets refined, aligned procedures, faster approvals, its own screens and measures, and automation where it pays, all pulling toward the same plan.'}/>
      ${!full && html`<${More} href="/solutions">See every function and process<//>`}
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">${DEPTS.map(d=>html`<article key=${d[0]} className="glass lift p-6 flex flex-col gap-3 min-w-0">
      <div className="flex items-center gap-3"><${IconTile} n=${DEPT_ICONS[DEPTS.indexOf(d)]} color=${d[1]} size=${40}/><p className="mono" style=${{color:d[1]}}>${d[0]}</p></div>
      <h3 className="display font-semibold text-lg text-ink">${d[2]}</h3>
      ${full && html`<ul className="flex flex-col gap-2 text-[.93rem] text-ink">${d[3].map(t=>html`<li key=${t} className="flex gap-2"><span className="shrink-0 mt-0.5"><${Check}/></span>${t}</li>`)}</ul>`}
      <div className="mt-auto pt-3 border-t border-line"><p className="mono text-mute mb-2">Measures we move</p><div className="flex flex-wrap gap-1.5">${d[4].map(k=>html`<span key=${k} className="text-xs rounded-full border border-line px-2.5 py-1 text-ink">${k}</span>`)}</div></div>
    </article>`)}</div>
  </section>`;
}

/* ---------- What we offer ---------- */
function Offer(){
  return html`<section id="offer" className="wrap py-20">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <${Head} eyebrow="What we offer" title="Four ways in. One accountable partner." sub="Start with Discovery, then add only what your roadmap justifies."/>
      <${More} href="/how">How engagements work<//>
    </div>
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">${OFFER.map((o,i)=>html`<article key=${o[0]} className=${'glass lift p-6 flex flex-col gap-3 min-w-0'+(i===0?' glow-card':'')} style=${i===0?{borderColor:'var(--pink)'}:null}>
      <p className="display font-semibold text-3xl grad-text">${String(i+1).padStart(2,'0')}</p>
      <h3 className="display font-semibold text-lg text-ink">${o[0]}</h3><p className="text-mute text-[.95rem]">${T(o[1])}</p>
      <p className=${'mt-auto pt-3 border-t border-line font-semibold '+(i===0?'text-ink':'text-mute')}>${o[2]}</p></article>`)}</div>
  </section>`;
}

/* ---------- ERPNext: the open-source ERP core, highlighted on the Solutions page ---------- */
const ERP_MODULES = [
 ['Selling & CRM','Leads, quotations, sales orders, pricing'],
 ['Buying','Supplier RFQs, purchase orders, receipts'],
 ['Stock & warehouse','Batches, serials, locations, reorder levels'],
 ['Manufacturing','BOMs, work orders, job cards, MRP'],
 ['Quality','Inspections, NCRs, quality procedures'],
 ['Accounting & tax','Ledgers, invoicing, payments, tax compliance'],
 ['Projects','Project jobs, timesheets, costing'],
 ['Assets & maintenance','Asset register, depreciation, maintenance schedules'],
 ['HR & payroll','Employees, attendance, leave, payroll inputs'],
 ['Service & support','Tickets, warranty, maintenance visits']
];
const ERP_LIFE = [
 ['Migration','From Tally, spreadsheets or another ERP: masters, open balances and history moved and checked.'],
 ['Version upgrades','Planned upgrades to new ERPNext versions, tested on a copy before go-live.'],
 ['Managed ERP operations','Hosting, backups, monitoring and user support, with agreed response times.'],
 ['Customisation','Forms, workflows, print formats and reports, without forking the core.'],
 ['Integration','Connected to FAB products, WhatsApp and the apps you already use.'],
 ['Performance','Database tuning, faster reports and housekeeping as your data grows.']
];
const ERP_WHY = [
 ['Open source, no licence fees','You pay for the work that fits it to your business, not per-user licences.'],
 ['Integrated with the FABRIVIA platform','FAB-Agent™, FAB-OrgTwin™ and FAB-Sales™ read and write the same live data, so nothing is typed twice.'],
 ['Trimmed to how you work','Only the modules and fields you need are switched on. Unused features are hidden, never forked, so upgrades stay clean.'],
 ['Your data, your ownership','A dedicated instance hosted in India or your region, with full export at any time.']
];
function ErpCore(){
  return html`<section id="erpnext" className="wrap py-12">
    <div className="glass glow-card p-6 sm:p-10" style=${{borderColor:'var(--gold)'}}>
      <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8 items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2"><p className="mono" style=${{color:'var(--gold)'}}>Included ·</p><p className="mono text-teal">Open-source ERP core</p></div>
          <h2 className="display font-semibold text-ink mt-4 text-[clamp(1.75rem,3.6vw,2.7rem)]"><span className="grad-text">ERPNext</span>, built in and connected to the ${SA} platform.</h2>
          <p className="text-mute mt-4 text-lg">A complete, proven open-source ERP with every module a growing company needs, running underneath the FABRIVIA platform. Your teams work in simple screens and AI agents; ERPNext keeps the books, stock and compliance right.</p>
          <ul className="mt-6 flex flex-col gap-3">${ERP_WHY.map(w=>html`<li key=${w[0]} className="flex gap-3"><span className="shrink-0 mt-0.5"><${Check}/></span><div><p className="text-ink font-semibold">${w[0]}</p><p className="text-mute text-[.95rem]">${w[1]}</p></div></li>`)}</ul>
        </div>
        <div className="min-w-0">
          <p className="mono text-mute">Modules, all integrated</p>
          <div className="grid sm:grid-cols-2 gap-4 mt-4">${ERP_MODULES.map((m,i)=>html`<div key=${m[0]} className="rounded-2xl border border-line p-4 min-w-0" style=${{background:'var(--panel)'}}>
            <p className="text-ink font-semibold flex items-center gap-2"><i className="inline-block w-2 h-2 rounded-full shrink-0" style=${{background:['var(--gold)','var(--pink)','var(--violet)','var(--teal)'][i%4]}}></i>${m[0]}</p>
            <p className="text-mute text-sm mt-1">${m[1]}</p></div>`)}</div>
          <p className="text-mute text-xs mt-3">ERPNext is open-source software by Frappe Technologies; FABRIVIA implements, integrates and supports it.</p>
        </div>
      </div>
      <div className="mt-10 pt-8 border-t border-line">
        <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="mono text-teal">Your long-term ERP partner</p><h3 className="display font-semibold text-2xl text-ink mt-2">Not just a new setup. The whole ERP lifecycle.</h3></div><p className="text-mute text-sm max-w-md">Already on ERPNext or another ERP? We migrate, upgrade, run and improve it.</p></div>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-6 gap-3 mt-6">${ERP_LIFE.map((l,i)=>html`<li key=${l[0]} className="rounded-2xl border border-line p-4 min-w-0" style=${{background:'var(--panel)'}}>
          <p className="flex items-center gap-2"><span className="display font-semibold text-gold">${i+1}</span><span className="text-ink font-semibold">${l[0]}</span></p>
          <p className="text-mute text-sm mt-1">${l[1]}</p></li>`)}</ol>
        <div className="mt-4 rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center gap-4" style=${{borderColor:'var(--gold)',background:'var(--panel)'}}>
          <span className="shrink-0"><${IconTile} n="gear" color="var(--gold)" size=${40}/></span>
          <div className="min-w-0"><p className="text-ink font-semibold">Specialised foundry ERP</p><p className="text-mute text-[.95rem]">Built and running at a foundry in our own group: melting, moulding and fettling, yield and rejection tracking, and order-wise costing on ERPNext.</p></div>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------- One partner for every IT need: digital, AI, software, hardware and cloud ---------- */
const IT_PILLARS = [
 ['Cloud hosting & storage','var(--teal)',['Managed cloud servers, hosted in India or your region','Secure storage with automated, tested backups','Monitoring, security patching and disaster recovery','Capacity that scales up as the business grows']],
 ['AI models','var(--pink)',['Right-sized AI models chosen for each job','Private or zero-retention models for sensitive data','Agents and forecasting models tuned on your own data','Usage and cost tracked, so AI spend stays in check']],
 ['Software','var(--violet)',['ERPNext, the FABRIVIA platform and FAB products','Business and productivity licences sourced and managed','Integrations with the apps you already use','Upgrades, user access and renewals handled for you']],
 ['Digital','var(--teal)',['Websites, customer portals and WhatsApp Business','Digital workflows that replace paper and spreadsheets','Cyber-security basics: access control, backups, awareness','Training so every team uses the tools well']],
 ['Shop-floor devices','var(--gold)',['Tablets, barcode scanners, label printers and sensors','Connected to ERPNext and your agents, so data is captured where work happens','Set up and covered under maintenance','Office IT supplied on request, as part of a managed estate']]
];
const IT_ONE = [
 ['One point of contact','One team answers for every system, so problems never bounce between vendors.'],
 ['One plan, one bill','Digital, AI, software, cloud and devices planned together and billed together.'],
 ['Agreed service levels','Support with clear response times, and regular reviews of what is working.'],
 ['Built to grow with you','Start with what you need today, and add capacity, users and AI as you scale.']
];
function ItPartner(){
  return html`<section id="it-partner" className="wrap py-12">
    <div className="glass glow-card p-6 sm:p-10" style=${{borderColor:'var(--violet)'}}>
      <div className="flex flex-wrap items-center gap-2"><p className="mono" style=${{color:'var(--gold)'}}>New ·</p><p className="mono text-teal">Cloud hosting, storage and end-to-end IT</p></div>
      <h2 className="display font-semibold text-ink mt-4 text-[clamp(1.75rem,3.6vw,2.7rem)] max-w-4xl">One partner for all your <span className="grad-text">Digital, AI, Software and Cloud</span> needs, down to the devices on your shop floor.</h2>
      <p className="text-mute mt-4 text-lg max-w-3xl">${SA} takes care of your whole technology estate, from the cloud servers, software and AI models to the scanners and tablets on the shop floor that feed them. You run the business; we keep the technology working, secure and ready to grow.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-8">${IT_PILLARS.map(p=>html`<article key=${p[0]} className="rounded-2xl border border-line p-6 min-w-0 flex flex-col gap-3" style=${{background:'var(--panel)',borderTop:'3px solid '+p[1]}}>
        <${IconTile} n=${IT_ICONS[IT_PILLARS.indexOf(p)]} color=${p[1]} size=${40}/><h3 className="display font-semibold text-lg" style=${{color:p[1]}}>${p[0]}</h3>
        <ul className="flex flex-col gap-2 text-[.93rem] text-ink">${p[2].map(t=>html`<li key=${t} className="flex gap-2"><i className="inline-block w-1.5 h-1.5 rounded-full mt-2.5 shrink-0" style=${{background:p[1]}}></i><span>${t}</span></li>`)}</ul></article>`)}</div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-line">${IT_ONE.map(w=>html`<div key=${w[0]} className="flex gap-3 min-w-0"><span className="shrink-0 mt-0.5"><${Check}/></span><div><p className="text-ink font-semibold">${w[0]}</p><p className="text-mute text-[.93rem]">${w[1]}</p></div></div>`)}</div>
      <div className="mt-8 flex flex-wrap items-center gap-3"><a href="#contact" className="btn btn-primary">Talk to us about your IT <${Arrow}/></a><p className="text-mute text-sm">Take one service, or hand us the whole estate.</p></div>
    </div>
  </section>`;
}

/* ---------- FABRIVIA products: FAB-Agent, FAB-OrgTwin, FAB-Sales ---------- */
const FAB = [
 { id:'FAB-Agent', short:'Agent', color:'var(--gold)', tag:'Workflow automation', line:'Automate workflows, multi-step processes and repetitive tasks, in a few clicks.', points:[
   'Build an automation in a few clicks: choose a trigger, add the steps, set who approves',
   'Runs multi-step processes end to end, across functions and systems',
   'Takes repetitive work off people: data entry, matching, follow-ups, reminders and reports',
   'Approval gates and a full log of every action keep people in control',
   'Ready-made agents for sales, purchase, finance and service to start from'], outcome:'Your team moves from doing everything to reviewing and approving.', proof:'At Proman, agents now handle purchase request to invoice, PO review and the weekly sales team report.' },
 { id:'FAB-OrgTwin', short:'OrgTwin', color:'var(--violet)', tag:'Digital brain of your organisation', line:'One live model of your organisation: every process, data flow and workflow on one platform.', points:[
   'Connects every process, data flow and workflow into one platform',
   'Ask in plain language and get insight from live data in seconds',
   'Builds relevant, meaningful presentations from your real-time data, instantly',
   'Live dashboards from the shop floor to the boardroom',
   'Flags bottlenecks and risks before they become surprises'], outcome:'Decisions made on live facts, not last month\'s reports.', proof:'Review packs are generated from live data, instead of being stitched together from spreadsheets.' },
 { id:'FAB-Sales', short:'Sales', color:'var(--pink)', tag:'Quote-to-cash sales platform', line:'Everything from enquiry to paid invoice: quotes, orders, customer updates and collections in one place.', points:[
   'Quotations priced from live costs, with gated approvals',
   'Sales orders that flow straight into planning and dispatch',
   'Customer communication on WhatsApp and email, all in one record',
   'Invoicing and collections, with AI sales forecasts on top',
   'Works with FAB-CRM (Fieldwise) for leads, pipeline and field visits'], outcome:'Faster quotes, more wins, and cash in sooner.', proof:'At Proman, quotation turnaround fell from 12–18 days to 2–3 days.' }
];
const FabName = ({p}) => html`<span className="fabname"><span className="fab">FAB-</span>${p.short}<sup>™</sup></span>`;
function FabProducts({enquire}){
  return html`<section id="products" className="wrap py-20">
    <${Head} eyebrow="FABRIVIA products" title="Three products. One connected platform." sub="Start with the one you need most. All three share the same data, approvals and AI layer on the FABRIVIA platform, so each one you add makes the others stronger."/>
    <div className="grid lg:grid-cols-3 gap-4 mt-10">${FAB.map(p=>html`<article key=${p.id} className="glass lift p-6 sm:p-8 flex flex-col gap-4 min-w-0" style=${{borderTop:'3px solid '+p.color}}>
      <div><p className="mono" style=${{color:p.color}}>${p.tag}</p>
        <h3 className="display font-semibold text-3xl text-ink mt-3"><${FabName} p=${p}/></h3>
        <p className="text-ink font-semibold mt-3">${p.line}</p></div>
      <ul className="flex flex-col gap-2.5 text-[.95rem] text-ink border-t border-line pt-4">${p.points.map(t=>html`<li key=${t} className="flex gap-2"><span className="shrink-0 mt-0.5"><${Check}/></span><span>${t}</span></li>`)}</ul>
      <div className="mt-auto pt-4 border-t border-line flex flex-col gap-4">
        <p className="text-mute text-[.95rem]"><span className="mono block mb-1" style=${{color:p.color}}>The result</span>${p.outcome}</p>
        <button className="btn btn-ghost justify-center" onClick=${()=>enquire({name:p.id})}>Ask about ${p.id} <${Arrow}/></button></div>
    </article>`)}</div>
    <p className="text-mute text-xs mt-4">FAB-Agent™, FAB-OrgTwin™ and FAB-Sales™ are trademarks of Fabrivia Solutions Pvt. Ltd.</p>
  </section>`;
}

/* ---------- Platform teaser for the home page ---------- */
function PlatformTeaser({products, openProduct}){
  const top=products.slice(0,3);
  return html`<section id="platform-teaser" className="wrap py-20">
    <div className="glass glow-card p-6 sm:p-10 grid lg:grid-cols-[1fr_1.1fr] gap-8 items-center">
      <div className="min-w-0">
        <${Eyebrow}>The FABRIVIA platform<//>
        <h2 className="display font-semibold text-ink mt-4 text-[clamp(1.55rem,3.3vw,2.4rem)]">One simple application for every role. A proven ERP underneath.</h2>
        <p className="text-mute mt-4">The ${SA} platform brings a CRM, role-based homepages, simpler screens, gated approvals, AI agents, AI-led models and live dashboards together, on an ERPNext core trimmed to what you need.</p>
        <div className="flex flex-wrap gap-2 mt-5">${['FAB-Agent™','FAB-OrgTwin™','FAB-Sales™','Role-based homepages','Gated approvals','ERPNext core'].map(t=>html`<span key=${t} className="text-sm rounded-full border border-line px-3 py-1 text-ink">${t}</span>`)}</div>
        <div className="mt-8"><a href="/platform" className="btn btn-primary">Explore the platform and catalogue <${Arrow}/></a></div>
      </div>
      <div className="flex flex-col gap-3 min-w-0">
        <p className="mono text-mute">From the catalogue</p>
        ${top.length===0 ? html`<div className="rounded-2xl border border-dashed border-line p-6 text-mute">Products appear here from the catalogue.</div>`
        : top.map(p=>html`<button key=${p.id} className="rounded-2xl border border-line p-6 text-left lift min-w-0" style=${{background:'var(--panel)'}} onClick=${()=>openProduct(p)}>
          <div className="flex items-center justify-between gap-2"><span className="mono" style=${{color:p.category==='AI agent'?'var(--teal)':'var(--gold)'}}>${p.category}</span><span className="text-xs rounded-full border border-line px-2.5 py-0.5 text-mute">${p.status}</span></div>
          <p className="text-ink font-semibold mt-2">${p.name}</p><p className="text-mute text-sm mt-1">${p.summary}</p></button>`)}
      </div>
    </div>
  </section>`;
}

/* ---------- The WEAVE method ---------- */
function Method({full}){
  return html`<section id="method" className="wrap py-20">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <${Head} eyebrow="The WEAVE method" title="Five stages, from the truth to multiplied growth." sub="Witness, Envision, Assemble, Vitalise, Evolve. Review, refine and align first; then Optimise, Build and Scale. Each stage ends with a visible result, so you decide every next step on evidence."/>
      ${!full && html`<${More} href="/how">Read the method in detail<//>`}
    </div>
    <ol className="grid sm:grid-cols-2 md:grid-cols-5 gap-4 mt-10">${WEAVE.map((w,i)=>html`<li key=${i} className="glass lift p-6 flex flex-col gap-2 min-w-0" style=${{borderTop:'3px solid '+w[6]}}>
      <span className="display font-semibold text-5xl leading-none" style=${{color:w[6]}} aria-hidden="true">${w[0]}</span>
      <h3 className="display font-semibold text-lg mt-2" style=${{color:w[6]}}>${w[1]}</h3>
      <p className="mono text-mute">${w[2]}</p>
      ${full && html`<p className="text-mute text-[.93rem]">${T(w[3])}</p><p className="text-ink text-[.93rem]"><span className="mono block text-mute mb-1">Deliverable</span>${T(w[4])}</p>`}
      <p className="mt-auto pt-3 border-t border-line text-ink font-semibold text-[.93rem]">${w[5]}</p></li>`)}</ol>
    <div className="grid md:grid-cols-5 gap-4 mt-3" aria-hidden="true">
      <div className="md:col-span-2 rounded-full border border-line px-4 py-2 text-center text-sm text-ink" style=${{background:'var(--panel)'}}>Discovery · fixed scope, about 6 weeks</div>
      <div className="md:col-span-3 rounded-full border border-line px-4 py-2 text-center text-sm text-mute">Optimise, Build and Scale · priced after Discovery</div>
    </div>
  </section>`;
}

/* ---------- Line icons (24px grid, drawn with the current text colour) ---------- */
const ICONS = {
 dash:['M3 4h18v12H3z','M7 12v-2M11 12V8M15 12v-3','M9 20h6M12 16v4'],
 agent:['M4 5h5v5H4z','M15 14h5v5h-5z','M9 7.5h3.5a2 2 0 0 1 2 2V14','M16.5 4l2.5 2.5L16.5 9'],
 twin:['M12 4a3.5 3.5 0 0 0-3.5 3.5A3.5 3.5 0 0 0 6 13.6 3.5 3.5 0 0 0 9.5 20 2.5 2.5 0 0 0 12 17.5z','M12 4a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1 2.5 6.1A3.5 3.5 0 0 1 14.5 20a2.5 2.5 0 0 1-2.5-2.5','M8.5 11h1.5M14 9.5h1.5M14 14.5h1.5'],
 sales:['M4 16l5-5 4 3 7-7','M15 7h5v5','M3 20h18'],
 cloud:['M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 11 3.5 3.5 0 0 0 7 18z','M12 12v4M10 14h4'],
 ai:['M8 8h8v8H8z','M11 11h2v2h-2z','M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3'],
 software:['M3 5h18v14H3z','M3 9h18','M10 13l-2 2 2 2M14 13l2 2-2 2'],
 hardware:['M4 5h16v11H4z','M2 19h20','M9 16l-.5 3M15 16l.5 3'],
 digital:['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z','M3.5 9h17M3.5 15h17','M12 3c3.2 3.4 3.2 14.6 0 18M12 3c-3.2 3.4-3.2 14.6 0 18'],
 marketing:['M4 10v4h3l7 4V6L7 10H4z','M17.5 9a4 4 0 0 1 0 6','M7 14l1 5h2'],
 tag:['M3 12V4h8l9 9-8 8z','M7.5 7.5h.01'],
 gear:['M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z','M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1'],
 finance:['M3 6h18v13H3z','M3 10h18','M7 15h4','M16 15h1'],
 service:['M4 14a8 8 0 0 1 16 0','M4 14v4h3v-5H4.5M20 14v4h-3v-5h2.5','M17 18c0 1.7-2.2 3-5 3'],
 people:['M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z','M2.5 20a6.5 6.5 0 0 1 13 0','M16 4.3a3.5 3.5 0 0 1 0 6.4','M18 14a6 6 0 0 1 3.5 6'],
 bulb:['M9 18h6M10 21h4','M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z'],
 flag:['M5 21V4','M5 4h13l-2.5 4.5L18 13H5'],
 pin:['M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z','M12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z'],
 chat:['M4 5h16v11H9l-5 4z','M8 9.5h8M8 12.5h5'],
 calendar:['M4 6h16v15H4z','M4 10h16','M8 3v4M16 3v4','M8 14h3v3H8z'],
 linkedin:['M4 4h16v16H4z','M8 10.5V16','M8 7.5v.01','M11.5 16v-5.5M11.5 13a2.5 2.5 0 0 1 5 0V16']
};
const Icon = ({n,size=24,color='currentColor',sw=1.7}) => html`<svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke=${color} strokeWidth=${sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">${(ICONS[n]||[]).map((d,i)=>html`<path key=${i} d=${d}/>`)}</svg>`;
const IconTile = ({n,color,size=44}) => html`<span className="icon-tile shrink-0" style=${{width:size,height:size,color:color,borderColor:color}}><${Icon} n=${n} size=${Math.round(size*0.55)}/></span>`;
const DEPT_ICONS = ['marketing','tag','gear','finance','service','people','bulb','flag'];
const IT_ICONS = ['cloud','ai','software','digital','hardware'];

/* ---------- Full-width tinted band, to give the long pages a rhythm ---------- */
const Tint = ({children}) => html`<div className="tint">${children}</div>`;

/* ---------- Numbers that count up once they scroll into view ---------- */
function CountUp({to,suffix='',dur=1400}){
  const ref=useRef(null); const [v,setV]=useState(to);
  useEffect(()=>{ const el=ref.current; if(!el||!('IntersectionObserver' in window)) return;
    if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setV(0); let raf=0;
    const io=new IntersectionObserver(es=>{ if(!es[0].isIntersecting) return; io.disconnect(); const t0=performance.now();
      const step=t=>{ const k=Math.min(1,(t-t0)/dur); setV(Math.round(to*(1-Math.pow(1-k,3)))); if(k<1) raf=requestAnimationFrame(step); }; raf=requestAnimationFrame(step); },{threshold:.4});
    io.observe(el); return ()=>{ io.disconnect(); cancelAnimationFrame(raf); }; },[]);
  return html`<span ref=${ref}>${v}${suffix}</span>`;
}

/* ---------- Product previews: coded screens with sample data ---------- */
function Window({title,badge,children,className}){
  return html`<div className=${'screen '+(className||'')}>
    <div className="screen-bar"><i></i><i></i><i></i><span className="screen-title">${title}</span>${badge && html`<span className="screen-badge">${badge}</span>`}</div>
    <div className="screen-body">${children}</div></div>`;
}
const SPARK=[22,28,25,34,31,40,38,47,45,54,58,66];
function OrgTwinScreen(){
  const pts=SPARK.map((v,i)=>(i*(300/(SPARK.length-1))).toFixed(0)+','+(80-v).toFixed(0)).join(' ');
  return html`<${Window} title="FAB-OrgTwin · Live business view" badge="Live">
    <div className="grid grid-cols-3 gap-2">
      ${[['Orders this week','128','+12%','var(--teal)'],['On-time delivery','94%','+6 pts','var(--teal)'],['Approvals waiting','7','-18','var(--gold)']].map(k=>html`<div key=${k[0]} className="kpi"><p className="kpi-l">${k[0]}</p><p className="kpi-v">${k[1]}</p><p className="kpi-d" style=${{color:k[3]}}>${k[2]}</p></div>`)}
    </div>
    <div className="panel mt-2">
      <div className="flex items-center justify-between"><p className="kpi-l">Output vs plan · 12 weeks</p><span className="chip">Plant 1</span></div>
      <svg viewBox="0 0 300 84" className="w-full mt-1" aria-hidden="true"><defs><linearGradient id="otg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--gold)" stopOpacity=".35"/><stop offset="1" stopColor="var(--gold)" stopOpacity="0"/></linearGradient></defs>
        <polyline points=${'0,84 '+pts+' 300,84'} fill="url(#otg)" stroke="none"/><polyline points=${pts} fill="none" stroke="var(--gold)" strokeWidth="2.5" strokeLinejoin="round"/>
        <line x1="0" y1="40" x2="300" y2="40" stroke="var(--mute)" strokeDasharray="4 4" strokeWidth="1"/></svg>
    </div>
    <div className="ask mt-2"><span className="ask-q"><${Icon} n="twin" size=${16}/> Which orders are at risk this week?</span>
      <span className="ask-a">3 orders: material short for 2, inspection pending for 1. <b>Build slides →</b></span></div>
  <//>`;
}
const AGENT_STEPS=[['New supplier invoice arrives by email','Trigger'],['Reads the invoice and extracts the lines','Agent'],['Matches it to the PO and goods receipt','Agent'],['Finance approves in one tap','Approval gate'],['Posts to ERPNext and schedules payment','Done']];
function AgentFlow({compact}){
  const still=useMemo(()=>typeof window!=='undefined'&&window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,[]);
  const [n,setN]=useState(still?AGENT_STEPS.length:1);
  useEffect(()=>{ if(still) return; const t=setInterval(()=>setN(x=>x>=AGENT_STEPS.length+1?1:x+1),1100); return ()=>clearInterval(t); },[]);
  return html`<div className=${'agent-card'+(compact?' compact':'')}>
    <div className="flex items-center gap-2"><span style=${{color:'var(--gold)'}}><${Icon} n="agent" size=${18}/></span><p className="agent-t">FAB-Agent · Purchase invoice</p><span className="chip ml-auto">${Math.min(n,AGENT_STEPS.length)}/${AGENT_STEPS.length}</span></div>
    <ol className="agent-steps">${AGENT_STEPS.map((s,i)=>html`<li key=${i} className=${i<n?(i===n-1&&n<=AGENT_STEPS.length?'run':'done'):''}><span className="dot"></span><span className="min-w-0"><b>${s[0]}</b><em>${s[1]}</em></span></li>`)}</ol>
  </div>`;
}
const PIPE=[['New lead',['Quarry · Pune','Pump maker'],'var(--teal)'],['Quoted',['Mining co.','Infra contractor'],'var(--violet)'],['Negotiation',['Aggregates plant'],'var(--pink)'],['Won',['Steel fabricator'],'var(--gold)']];
function SalesScreen(){
  return html`<${Window} title="FAB-Sales · Pipeline" badge="Mobile ready">
    <div className="grid grid-cols-4 gap-2">${PIPE.map(c=>html`<div key=${c[0]} className="lane"><p className="kpi-l" style=${{color:c[2]}}>${c[0]}</p>${c[1].map(x=>html`<div key=${x} className="deal"><b>${x}</b><span>${c[0]==='Won'?'Order booked':c[0]==='Quoted'?'Quote sent':c[0]==='Negotiation'?'Awaiting approval':'Visit planned'}</span></div>`)}</div>`)}</div>
    <div className="grid grid-cols-2 gap-2 mt-2">
      <div className="panel"><p className="kpi-l">Field visits today</p><p className="kpi-v">9 <span className="kpi-d" style=${{color:'var(--teal)'}}>6 checked in</span></p></div>
      <div className="panel"><p className="kpi-l">Forecast this quarter</p><p className="kpi-v">108% <span className="kpi-d" style=${{color:'var(--teal)'}}>of target</span></p></div>
    </div>
  <//>`;
}
function HeroScene(){
  return html`<div className="hero-scene min-w-0" aria-label="Preview of FABRIVIA products with sample data" role="img">
    <${OrgTwinScreen}/>
    <div className="hero-float"><${AgentFlow} compact=${true}/></div>
    <div className="toast"><span style=${{color:'var(--teal)'}}><${Check}/></span><span><b>Quote approved</b><em>FAB-Sales · 2 min ago</em></span></div>
    <p className="note text-mute text-xs mt-3 text-right">Product preview with sample data</p>
  </div>`;
}

/* ---------- Client strip ---------- */
const CLIENT_LOGOS = [['pispl','PISPL'],['ace','ACE'],['qms-pro','QMS Pro'],['glazier-tekno','Glazier Tekno Castings'],['proshank','ProShank'],['promax','ProMax']];
function Clients(){
  return html`<section id="clients" className="wrap pb-14">
    <div className="clients">
      <p className="mono text-mute text-center">Live across six companies of a heavy-engineering equipment group</p>
      <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 mt-6">${CLIENT_LOGOS.map(c=>html`<li key=${c[0]}><img className="client-logo" src=${BASE+'clients/'+c[0]+'.png'} alt=${c[1]} height="34" loading="lazy"/></li>`)}</ul>
      <p className="text-mute text-sm text-center mt-6">Founded by <b className="text-ink">R S Raghavan</b>, 35 years running factories, and <b className="text-ink">Prashant Kumar</b>, 25+ years in enterprise technology and AI (Accenture, Sonata Software, Cognizer).</p>
    </div>
  </section>`;
}

/* ---------- Dark brand band with one big statement ---------- */
function BrandBand(){
  return html`<section className="band" aria-labelledby="band-h">
    <div className="wrap py-20 grid lg:grid-cols-[1.25fr_1fr] gap-10 items-center">
      <div className="min-w-0">
        <p className="mono" style=${{color:'#FF8FB0'}}>Review · Optimise · Build · Scale</p>
        <h2 id="band-h" className="display font-semibold mt-4 text-[clamp(2rem,4.8vw,3.8rem)]" style=${{color:'#fff'}}>3x–10x performance target. <span style=${{color:'#FF8FB0'}}>Same team.</span></h2>
        <p className="mt-5 text-lg max-w-xl" style=${{color:'#E7DDF3'}}>Agents take the repetitive work. Your people review and approve. Output grows without headcount growing at the same pace.</p>
        <a href="#contact" className="btn btn-light mt-8">Book a Discovery <${Arrow}/></a>
      </div>
      <dl className="grid grid-cols-3 gap-4">
        ${[[60,'+','years of founder experience'],[6,'','group companies on the journey'],[7,'','FAB products, plus ready-made agents']].map(k=>html`<div key=${k[2]} className="band-stat"><dt className="display font-semibold text-[clamp(2rem,4vw,3rem)]"><${CountUp} to=${k[0]} suffix=${k[1]}/></dt><dd className="text-sm mt-1" style=${{color:'#E7DDF3'}}>${k[2]}</dd></div>`)}
      </dl>
    </div>
  </section>`;
}

/* ---------- Product showcase: one row per FAB product, with its screen ---------- */
const FAB_ICON = {'FAB-Agent':'agent','FAB-OrgTwin':'twin','FAB-Sales':'sales'};
function Showcase({full,enquire}){
  const screens={'FAB-Agent':html`<${Window} title="FAB-Agent · Automation run" badge="Running"><${AgentFlow}/><//>`,'FAB-OrgTwin':html`<${OrgTwinScreen}/>`,'FAB-Sales':html`<${SalesScreen}/>`};
  return html`<section id="products" className="wrap py-20">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <${Head} eyebrow="FABRIVIA products" title="Products that work together." sub="FAB-Agent, FAB-OrgTwin and FAB-Sales lead the line-up, with FAB-CRM, FAB-Support, FAB-PMS, FAB-MIS and ready-made agents alongside. All share the same data, approvals and AI layer."/>
      ${!full && html`<${More} href="/products">See all products<//>`}
    </div>
    <div className="flex flex-col gap-16 mt-12">${FAB.map((p,i)=>html`<article key=${p.id} className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
      <div className=${'min-w-0 '+(i%2?'lg:order-2':'')}>
        <div className="flex items-center gap-3"><${IconTile} n=${FAB_ICON[p.id]} color=${p.color}/><p className="mono" style=${{color:p.color}}>${p.tag}</p></div>
        <h3 className="display font-semibold text-[clamp(1.8rem,3.4vw,2.6rem)] text-ink mt-4"><${FabName} p=${p}/></h3>
        <p className="text-ink text-lg font-semibold mt-3">${p.line}</p>
        <ul className="flex flex-col gap-2.5 text-[.98rem] text-ink mt-5">${(full?p.points:p.points.slice(0,3)).map(t=>html`<li key=${t} className="flex gap-2"><span className="shrink-0 mt-0.5"><${Check}/></span><span>${t}</span></li>`)}</ul>
        <p className="text-mute mt-5"><span className="mono block mb-1" style=${{color:p.color}}>The result</span>${p.outcome}</p>
        <div className="flex flex-wrap gap-3 mt-6">
          ${enquire ? html`<button className="btn btn-primary" onClick=${()=>enquire({name:p.id})}>Ask about ${p.id} <${Arrow}/></button>` : html`<a href="#contact" className="btn btn-primary">Ask about ${p.id} <${Arrow}/></a>`}
        </div>
      </div>
      <div className=${'min-w-0 '+(i%2?'lg:order-1':'')}>${screens[p.id]}<p className="text-mute text-xs mt-2">Product preview with sample data</p></div>
    </article>`)}</div>
    <p className="text-mute text-xs mt-10">FAB-Agent™, FAB-OrgTwin™, FAB-Sales™, FAB-CRM™, FAB-Support™, FAB-PMS™ and FAB-MIS™ are trademarks of Fabrivia Solutions Pvt. Ltd.</p>
  </section>`;
}

/* ---------- Off-the-shelf products: the full list (Products page) ---------- */
const FAB_MORE = [
 { id:'FAB-CRM', short:'CRM', sub:'Fieldwise', icon:'pin', color:'var(--teal)', tag:'CRM and field force, for sales and service', line:'Every customer, lead and field visit, for your sales and service teams, in one app.', points:[
   'Leads, accounts, contacts and pipeline in one CRM',
   'Field-force management: beat plans, GPS check-ins, visit reports and photos from the mobile app',
   'Service calls and site visits scheduled, tracked and closed in the field',
   'Follow-up reminders, so no customer is forgotten',
   'A live manager view of visits, pipeline and team performance'], outcome:'More visits, more follow-ups, and nothing lost between the field and the office.', proof:'Every lead, visit and follow-up sits in one record, on the phone in the field.' },
 { id:'FAB-Support', short:'Support', icon:'service', color:'var(--violet)', tag:'IT support and ticketing', line:'An IT help desk for your company: every request logged, assigned and resolved on time.', points:[
   'Raise tickets by web, email or WhatsApp',
   'Automatic routing by category and priority, with SLA timers',
   'IT asset register linked to every ticket',
   'Knowledge base, so common issues are solved without a ticket',
   'Reports on volumes, response times and recurring issues'], outcome:'Faster fixes, fewer repeat issues, and IT you can measure.', proof:'At Proman, every internal IT request is tracked to closure on one dashboard.' },
 { id:'FAB-PMS', short:'PMS', icon:'flag', color:'var(--gold)', tag:'Performance management', line:'A balanced scorecard for the whole organisation, cascaded from company goals to division and individual KPIs.', points:[
   'Organisation-level balanced scorecard: financial, customer, process, and learning and growth',
   'Goals cascade from the organisation to each division and each individual KPI',
   'Targets, weightages and scoring for every KPI on one platform',
   'Monthly and quarterly reviews with self, manager and HR sign-off',
   'Live leadership dashboards, linked to appraisal outcomes'], outcome:'Everyone knows the number they move, and how it adds up to the company goal.', proof:'Company goals cascade to division and individual KPIs on one balanced scorecard.' },
 { id:'FAB-MIS', short:'MIS', icon:'dash', color:'var(--violet)', tag:'Role-based dashboards for leadership', line:'Role-based dashboards for the MD and every C-suite executive, with deep insight across your organisation\'s data in no time.', points:[
   'Ready dashboards for the MD, CFO, COO, sales head and every C-suite role',
   'Connects easily to your existing platforms, applications and APIs, including ERPNext, Tally, spreadsheets and databases',
   'Drill down from company totals to division, plant, customer or order',
   'Daily and weekly MIS reports delivered to inbox or WhatsApp automatically',
   'Exceptions and alerts flagged before the monthly review'], outcome:'Organisation-wide visibility for leadership, without waiting for month-end reports.', proof:'At Proman, 10 divisions and 9 locations report into one integrated MIS.' }
];
const READY_AGENTS = [
 ['Purchase Invoice Automation','finance','Reads supplier invoices, matches them to the PO and goods receipt, and posts them to the ERP for one-tap approval.','No more manual invoice entry'],
 ['GRN Processing','gear','Reads delivery challans and supplier notes, creates the goods receipt against the PO, and flags short or excess supply.','Stores updated the same day'],
 ['Production Planning Automation','gear','Builds the production plan from the order book, capacity and material, and re-plans when orders or stock change.','Plans the factory can keep'],
 ['Proposal & Quotation Automation','tag','Drafts the techno-commercial proposal and priced quotation from the enquiry, your templates and past jobs.','Quotes in hours, not days'],
 ['Lead Qualifier','marketing','Scores every incoming lead, asks the qualifying questions and routes hot leads to the right salesperson.','Sales time on best-fit buyers'],
 ['Engineering Design (2D) Automation','bulb','Generates 2D drawings from parameters and standard design templates, with the BOM ready to cost.','New designs out faster']
];
const FAB_ICON2 = {...FAB_ICON,'FAB-CRM':'pin','FAB-Support':'service','FAB-PMS':'flag','FAB-MIS':'dash'};
const ALL_PRODUCTS = () => [...FAB, ...FAB_MORE];

function CrmScreen(){
  const rows=[['10:00','Quarry · Pune','Sales visit','Checked in','var(--teal)'],['11:30','Pump maker · Hosur','Service call','On the way','var(--gold)'],['14:00','Mining co. · Ballari','Demo','Planned','var(--mute)'],['16:30','Infra contractor','Follow-up','Planned','var(--mute)']];
  return html`<${Window} title="FAB-CRM · Today's field plan" badge="Mobile">
    <div className="grid grid-cols-3 gap-2">${[['Visits today','14'],['Checked in','9'],['Follow-ups due','6']].map(k=>html`<div key=${k[0]} className="kpi"><p className="kpi-l">${k[0]}</p><p className="kpi-v">${k[1]}</p></div>`)}</div>
    <div className="panel mt-2 flex flex-col gap-2">${rows.map(r=>html`<div key=${r[0]} className="flex items-center gap-3 min-w-0"><span className="kpi-l shrink-0" style=${{width:40}}>${r[0]}</span><div className="min-w-0 flex-1"><p className="text-sm text-ink font-semibold truncate">${r[1]}</p><p className="kpi-l">${r[2]}</p></div><span className="kpi-d shrink-0" style=${{color:r[4]}}>${r[3]}</span></div>`)}</div>
  <//>`;
}
function SupportScreen(){
  const rows=[['#1042','Laptop not booting','High','1h 40m left','var(--gold)'],['#1041','ERP access for new joiner','Medium','Resolved','var(--teal)'],['#1039','Printer offline, stores','Low','5h left','var(--mute)'],['#1038','VPN slow at site office','Medium','3h left','var(--mute)']];
  return html`<${Window} title="FAB-Support · Ticket queue" badge="SLA on track">
    <div className="grid grid-cols-3 gap-2">${[['Open tickets','12'],['Within SLA','96%'],['Avg. first reply','18 min']].map(k=>html`<div key=${k[0]} className="kpi"><p className="kpi-l">${k[0]}</p><p className="kpi-v">${k[1]}</p></div>`)}</div>
    <div className="panel mt-2 flex flex-col gap-2">${rows.map(r=>html`<div key=${r[0]} className="flex items-center gap-3 min-w-0"><span className="kpi-l shrink-0" style=${{width:40}}>${r[0]}</span><p className="text-sm text-ink font-semibold truncate flex-1 min-w-0">${r[1]}</p><span className="chip shrink-0">${r[2]}</span><span className="kpi-d shrink-0" style=${{color:r[4],width:76,textAlign:'right'}}>${r[3]}</span></div>`)}</div>
  <//>`;
}
function PmsScreen(){
  const bars=[['Financial',86,'var(--gold)'],['Customer',78,'var(--pink)'],['Internal process',72,'var(--violet)'],['Learning & growth',81,'var(--teal)']];
  return html`<${Window} title="FAB-PMS · Balanced scorecard, FY 2026–27" badge="Q3">
    <div className="flex flex-wrap items-center gap-2 text-sm"><span className="chip">Organisation</span><span className="kpi-l">→</span><span className="chip">Crushing division</span><span className="kpi-l">→</span><span className="chip">Sales manager</span></div>
    <div className="panel mt-2 flex flex-col gap-3">${bars.map(b=>html`<div key=${b[0]}><div className="flex justify-between"><p className="kpi-l">${b[0]}</p><p className="kpi-d" style=${{color:'var(--ink)'}}>${b[1]}%</p></div><div className="bar mt-1"><i style=${{transform:'scaleX('+(b[1]/100)+')',background:b[2]}}></i></div></div>`)}</div>
    <div className="grid grid-cols-2 gap-2 mt-2"><div className="kpi"><p className="kpi-l">KPIs on track</p><p className="kpi-v">42 / 50</p></div><div className="kpi"><p className="kpi-l">Reviews done</p><p className="kpi-v">88%</p></div></div>
  <//>`;
}
function MisScreen(){
  const bars=[['Q1',62],['Q2',71],['Q3',84],['Q4 (fcst)',92]];
  return html`<${Window} title="FAB-MIS · MD dashboard" badge="Live">
    <div className="flex flex-wrap gap-2">${['MD','CFO','COO','Sales head'].map((r,i)=>html`<span key=${r} className="chip" style=${i?{}:{color:'var(--ink)',borderColor:'var(--gold)'}}>${r}</span>`)}</div>
    <div className="grid grid-cols-3 gap-2 mt-2">${[['Revenue, YTD','₹48.2 Cr','+18%'],['EBITDA margin','14.6%','+1.2 pts'],['Order book','₹31.5 Cr','+9%']].map(k=>html`<div key=${k[0]} className="kpi"><p className="kpi-l">${k[0]}</p><p className="kpi-v">${k[1]}</p><p className="kpi-d" style=${{color:'var(--teal)'}}>${k[2]}</p></div>`)}</div>
    <div className="panel mt-2"><p className="kpi-l">Revenue by quarter</p>
      <div className="flex items-end gap-3 mt-2" style=${{height:84}}>${bars.map(b=>html`<div key=${b[0]} className="flex-1 flex flex-col items-center gap-1 min-w-0"><div className="w-full rounded-md" style=${{height:b[1]*.8+'px',background:b[0].includes('fcst')?'var(--line)':'var(--violet)'}}></div><span className="kpi-l">${b[0]}</span></div>`)}</div></div>
    <p className="kpi-l mt-2">Sources: ERPNext · Tally · Excel · CRM API</p>
  <//>`;
}
const PRODUCT_SCREEN = {
  'FAB-Agent':()=>html`<${Window} title="FAB-Agent · Automation run" badge="Running"><${AgentFlow}/><//>`,
  'FAB-OrgTwin':()=>html`<${OrgTwinScreen}/>`, 'FAB-Sales':()=>html`<${SalesScreen}/>`,
  'FAB-CRM':()=>html`<${CrmScreen}/>`, 'FAB-Support':()=>html`<${SupportScreen}/>`, 'FAB-PMS':()=>html`<${PmsScreen}/>`, 'FAB-MIS':()=>html`<${MisScreen}/>`
};
const slug = id => id.toLowerCase();

function ProductIndex({compact,eyebrow,title,sub}){
  const list=ALL_PRODUCTS();
  return html`<section id="product-list" className="wrap py-16">
    ${compact && html`<div className="flex flex-wrap items-end justify-between gap-4 mb-10"><${Head} eyebrow=${eyebrow||"Products on the platform"} title=${title||"AI Agents, ready to deploy."} sub=${sub||"Each one runs on the FABRIVIA platform and shares the same data, approvals and AI layer."}/><${More} href="/products">See all products<//></div>`}
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      ${list.map(p=>html`<a key=${p.id} href=${compact?'/products':'#'+slug(p.id)} className="glass lift p-6 flex flex-col gap-3 min-w-0">
        <div className="flex items-center justify-between gap-3"><${IconTile} n=${FAB_ICON2[p.id]} color=${p.color} size=${40}/><span className="mono" style=${{color:'var(--teal)'}}>Ready</span></div>
        <h3 className="display font-semibold text-xl text-ink mt-1"><${FabName} p=${p}/>${p.sub && html`<span className="text-mute text-base font-normal"> · ${p.sub}</span>`}</h3>
        <p className="mono" style=${{color:p.color}}>${p.tag}</p>
        <p className="text-mute text-[.95rem]">${p.line}</p>
        ${p.proof && html`<p className="text-ink text-[.93rem] font-semibold flex gap-2 pt-3 border-t border-line"><span className="shrink-0 mt-0.5"><${Check}/></span><span>${p.proof}</span></p>`}
        <span className="link font-semibold text-sm mt-auto pt-2 inline-flex items-center gap-1.5">${compact?'See all products':'See details'} <${Arrow}/></span></a>`)}
      <a href=${compact?'/products':'#ready-agents'} className="glass lift p-6 flex flex-col gap-3 min-w-0" style=${{borderColor:'var(--gold)'}}>
        <div className="flex items-center justify-between gap-3"><${IconTile} n="agent" color="var(--gold)" size=${40}/><span className="mono" style=${{color:'var(--teal)'}}>${READY_AGENTS.length} ready</span></div>
        <h3 className="display font-semibold text-xl text-ink mt-1">Ready-made <span className="fabname"><span className="fab">FAB-</span>Agents</span></h3>
        <p className="mono" style=${{color:'var(--gold)'}}>Agents you can switch on</p>
        <p className="text-mute text-[.95rem]">Purchase invoices, GRN, production planning, proposals, lead qualification and 2D design.</p>
        <span className="link font-semibold text-sm mt-auto pt-2 inline-flex items-center gap-1.5">See the agents <${Arrow}/></span></a>
    </div>
  </section>`;
}

function ProductDetails({enquire}){
  return html`<div className="flex flex-col">${ALL_PRODUCTS().map((p,i)=>html`<${i%2?Tint:React.Fragment} key=${p.id}><section id=${slug(p.id)} className="wrap py-16">
    <article className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
      <div className=${'min-w-0 '+(i%2?'lg:order-2':'')}>
        <div className="flex items-center gap-3"><${IconTile} n=${FAB_ICON2[p.id]} color=${p.color}/><p className="mono" style=${{color:p.color}}>${p.tag}</p></div>
        <h2 className="display font-semibold text-[clamp(1.8rem,3.4vw,2.6rem)] text-ink mt-4"><${FabName} p=${p}/>${p.sub && html`<span className="text-mute font-normal text-[.55em]"> · ${p.sub}</span>`}</h2>
        <p className="text-ink text-lg font-semibold mt-3">${p.line}</p>
        <ul className="flex flex-col gap-2.5 text-ink mt-5">${p.points.map(t=>html`<li key=${t} className="flex gap-2"><span className="shrink-0 mt-0.5"><${Check}/></span><span>${t}</span></li>`)}</ul>
        <p className="text-mute mt-5"><span className="mono block mb-1" style=${{color:p.color}}>The result</span>${p.outcome}</p>
        <div className="flex flex-wrap gap-3 mt-6"><button className="btn btn-primary" onClick=${()=>enquire({name:p.id})}>Book a ${p.id} demo <${Arrow}/></button></div>
      </div>
      <div className=${'min-w-0 '+(i%2?'lg:order-1':'')}>${PRODUCT_SCREEN[p.id]()}<p className="text-mute text-xs mt-2">Product preview with sample data</p></div>
    </article></section><//>`)}</div>`;
}

function ReadyAgents({enquire}){
  return html`<section id="ready-agents" className="wrap py-20">
    <${Head} eyebrow="Ready-made FAB-Agents" title="Agents you can switch on, not build from scratch." sub="Each agent is built on FAB-Agent, tested in a working factory, and configured to your documents, approvals and ERP. People approve; the agent does the rest."/>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">${READY_AGENTS.map(a=>html`<article key=${a[0]} className="glass p-6 flex flex-col gap-3 min-w-0">
      <div className="flex items-center justify-between gap-3"><${IconTile} n=${a[1]} color="var(--gold)" size=${40}/><span className="mono" style=${{color:'var(--teal)'}}>Ready</span></div>
      <h3 className="display font-semibold text-lg text-ink mt-1">${a[0]}</h3>
      <p className="text-mute text-[.95rem]">${a[2]}</p>
      <p className="text-ink font-semibold text-[.95rem] mt-auto pt-3 border-t border-line">${a[3]}</p>
      <button className="btn btn-ghost mt-2" onClick=${()=>enquire({name:'FAB-Agent: '+a[0]})}>Book a demo <${Arrow}/></button>
    </article>`)}</div>
    <div className="glass p-6 sm:p-8 mt-6 flex flex-wrap items-center justify-between gap-4" style=${{borderColor:'var(--gold)'}}>
      <div className="min-w-0 max-w-2xl"><p className="display font-semibold text-xl text-ink">Need an agent that isn't on this list?</p><p className="text-mute mt-1">We build custom agents on FAB-Agent for your own workflows, usually starting from one of these templates.</p></div>
      <a href="#contact" className="btn btn-primary">Tell us your workflow <${Arrow}/></a>
    </div>
  </section>`;
}

/* ---------- Home: what FABRIVIA does, and the business results it is measured on ---------- */
const PILLARS = [
 ['Operating procedures that connect','flag','var(--teal)','We review how each function really works, then refine and align the procedures, hand-offs and approval paths so sales, design, purchase, production, stores, finance and service work as one.',
  ['SOPs that fit the work and are easy to follow','Clear hand-offs and approval paths between functions','One flow of data, entered once and used everywhere','Systems integrated, not re-typed']],
 ['End-to-end digital transformation','software','var(--gold)','We turn your business objectives into a transformation roadmap and deliver it end to end: ERP at the core, integrations, AI agents, dashboards, and training so people actually use it.',
  ['A roadmap built from your business objectives','ERP core: ERPNext, or integration with yours','AI agents and automation for repetitive work','MIS dashboards, adoption and training, measured on KPIs']]
];
const OUTCOMES = [
 ['Overall performance','Every function working to the same plan, with KPIs visible every week.','var(--teal)'],
 ['Production & output','Plans the factory can keep, with less waiting for material, drawings and approvals.','var(--gold)'],
 ['Customer satisfaction','Faster quotes, on-time delivery and quicker service response.','var(--pink)'],
 ['Revenue & growth','More orders handled by the same team, and cash collected sooner.','var(--violet)']
];
function WhatWeDo(){
  return html`<section id="what-we-do" className="wrap py-20">
    <${Head} eyebrow="What we do" title="Procedures first. Technology second. Results always." sub="Most transformations fail because software is laid on top of broken processes. We fix the way work flows across functions, then digitise it, and measure success in business results."/>
    <div className="grid lg:grid-cols-2 gap-4 mt-10">${PILLARS.map((p,i)=>html`<article key=${p[0]} className="glass p-6 sm:p-8 flex flex-col gap-4 min-w-0" style=${{borderTop:'3px solid '+p[2]}}>
      <div className="flex items-center gap-3"><${IconTile} n=${p[1]} color=${p[2]}/><p className="mono" style=${{color:p[2]}}>${String(i+1).padStart(2,'0')}</p></div>
      <h3 className="display font-semibold text-2xl text-ink">${p[0]}</h3>
      <p className="text-mute">${p[3]}</p>
      <ul className="flex flex-col gap-2.5 text-ink">${p[4].map(t=>html`<li key=${t} className="flex gap-2"><span className="shrink-0 mt-0.5"><${Check}/></span><span>${t}</span></li>`)}</ul>
    </article>`)}</div>
    <div className="glass p-6 sm:p-8 mt-4">
      <p className="mono text-mute">Aligned to your business objectives</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-5">${OUTCOMES.map(o=>html`<div key=${o[0]} className="min-w-0 pl-4" style=${{borderLeft:'3px solid '+o[2]}}>
        <p className="display font-semibold text-lg text-ink">${o[0]}</p><p className="text-mute text-[.95rem] mt-1">${o[1]}</p></div>`)}</div>
    </div>
  </section>`;
}

/* ---------- Home: the pains owners feel, each with the agent that removes it ---------- */
const PAINS = [
 ['Quotations take days of engineering time','Every techno-commercial offer is rebuilt from old files while the buyer talks to your competitor.','Proposal & Quotation Automation','tag'],
 ['Supplier invoices typed in by hand','Accounts re-key every bill and chase the PO and GRN. Payments slip and vendors call.','Purchase Invoice Automation','finance'],
 ['Stores update days after the truck leaves','Material is on the shelf but not in the ERP, so stock never matches and production waits.','GRN Processing','gear'],
 ['The production plan lives in one Excel file','Every new order or shortage means re-planning by hand, and delivery dates slip.','Production Planning Automation','gear'],
 ['Sales chases every enquiry equally','Your best people spend hours on buyers who were never going to order.','Lead Qualifier','marketing'],
 ['Management numbers arrive after month-end','The MD sees sales, stock and cash weeks late, when it is too late to act.','FAB-MIS dashboards','dash']
];
function Pains(){
  return html`<section id="pains" className="wrap py-20">
    <${Head} eyebrow="Where the week goes" title="Your people are busy. Too much of it is paperwork." sub="The same six problems slow down almost every growing manufacturer. Each one has an agent built to take it off your team's desk."/>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">${PAINS.map(p=>html`<article key=${p[0]} className="glass p-6 flex flex-col gap-3 min-w-0">
      <h3 className="text-ink font-semibold text-lg">${p[0]}</h3>
      <p className="text-mute text-[.95rem]">${p[1]}</p>
      <a href="/products" className="mt-auto pt-3 border-t border-line flex items-center gap-3 min-h-[44px] text-ink"><${IconTile} n=${p[3]} color="var(--gold)" size=${32}/><span className="min-w-0"><span className="mono block text-teal">Fixed by</span><span className="font-semibold text-[.95rem]">${p[2]}</span></span></a>
    </article>`)}</div>
  </section>`;
}

/* ---------- Home: three steps (the full WEAVE method lives on /how) ---------- */
const STEPS3 = [
 ['Assess','Fixed scope, agreed upfront','We start from your business objectives, and map procedures, hand-offs, systems and data flow across every function.','A transformation roadmap, prioritised by business value','var(--teal)'],
 ['Align & digitise','Phase by phase','We refine the procedures, connect the functions on one ERP core, and automate repetitive work with AI agents.','Connected functions, with before-and-after numbers','var(--gold)'],
 ['Scale & measure','Ongoing','We extend across functions and sites, track the KPIs on live dashboards, and keep improving.','Better output, customer service and revenue','var(--violet)']
];
const ASSURE = [
 ['software','Works with your ERP','ERPNext native, and connects to any ERP through its APIs. No rip-and-replace.'],
 ['cloud','Your data stays yours','A dedicated instance hosted in India or your region. Export everything, any time.'],
 ['flag','Results phase by phase','Each phase delivers a measurable result before the next one starts.'],
 ['people','People approve','Prices, payments and dispatch always pass a human approval. Every action is logged.']
];
function Steps3(){
  return html`<section id="how-steps" className="wrap py-20">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <${Head} eyebrow="How it works" title="From business objectives to measurable results." sub="Three steps, each ending with a visible result, so every next step is decided on evidence."/>
      <${More} href="/how">See the full WEAVE method<//>
    </div>
    <ol className="grid md:grid-cols-3 gap-4 mt-10">${STEPS3.map((t,i)=>html`<li key=${t[0]} className="glass p-6 flex flex-col gap-3 min-w-0" style=${{borderTop:'3px solid '+t[4]}}>
      <div className="flex items-center justify-between gap-2"><p className="mono text-mute">Step ${i+1}</p><span className="text-xs rounded-full border border-line px-2.5 py-0.5 text-mute">${t[1]}</span></div>
      <h3 className="display font-semibold text-2xl" style=${{color:t[4]}}>${t[0]}</h3>
      <p className="text-mute text-[.95rem]">${t[2]}</p>
      <p className="text-ink font-semibold text-[.95rem] mt-auto pt-3 border-t border-line"><span className="mono block text-mute mb-1">You get</span>${t[3]}</p>
    </li>`)}</ol>
    <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">${ASSURE.map(a=>html`<li key=${a[1]} className="glass p-5 flex gap-3 min-w-0">
      <span className="shrink-0"><${IconTile} n=${a[0]} color="var(--teal)" size=${36}/></span>
      <span className="min-w-0"><span className="text-ink font-semibold block">${a[1]}</span><span className="text-mute text-sm">${a[2]}</span></span>
    </li>`)}</ul>
  </section>`;
}

/* ---------- The four-phase journey (home: compact; /how: full detail) ---------- */
function Journey(){
  return html`<section id="journey" className="wrap py-20">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <${Head} eyebrow="The FABRIVIA Transformation Framework" title="Four phases. Results at every step." sub="Each phase ends with a measurable result and a decision that is yours: go further, or stop. You only commit to what the evidence justifies."/>
      <${More} href="/how">See the full approach<//>
    </div>
    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 relative">${PHASES.map((ph,i)=>html`<li key=${ph.k} className="glass p-6 flex flex-col gap-3 min-w-0" style=${{borderTop:'3px solid '+ph.c}}>
      <div className="flex items-center justify-between gap-2"><span className="mono text-mute">Phase ${i+1}</span><${IconTile} n=${ph.icon} color=${ph.c} size=${36}/></div>
      <h3 className="display font-semibold text-2xl" style=${{color:ph.c}}>${ph.k}</h3>
      <p className="text-xs rounded-full border border-line px-2.5 py-1 text-ink self-start">${ph.time}</p>
      <p className="text-ink font-semibold">${ph.goal}</p>
      <ul className="flex flex-col gap-2 text-[.95rem] text-mute">${ph.does.slice(0,3).map(t=>html`<li key=${t} className="flex gap-2"><span className="shrink-0 mt-0.5"><${Check}/></span><span>${t}</span></li>`)}</ul>
      <div className="mt-auto pt-3 border-t border-line">
        <p className="mono text-mute">You get</p><p className="text-ink text-[.95rem] mt-1">${ph.gets}</p>
      </div>
    </li>`)}</ol>
  </section>`;
}
function PhaseDetail(){
  return html`<section id="phases" className="wrap py-12">
    <ol className="flex flex-col gap-4">${PHASES.map((ph,i)=>html`<li key=${ph.k} id=${'phase-'+ph.k.toLowerCase()} className="glass p-6 sm:p-8 min-w-0" style=${{borderLeft:'4px solid '+ph.c}}>
      <div className="grid lg:grid-cols-[.9fr_1.1fr_1fr] gap-8">
        <div className="min-w-0">
          <p className="mono text-mute">Phase ${i+1}</p>
          <h2 className="display font-semibold text-3xl mt-1" style=${{color:ph.c}}>${ph.k}</h2>
          <p className="text-xs rounded-full border border-line px-2.5 py-1 text-ink inline-block mt-3">${ph.time}</p>
          <p className="text-ink font-semibold text-lg mt-4">${ph.goal}</p>
          <p className="text-mute text-sm mt-4"><span className="mono block mb-1">Tools we use</span>${ph.tools}</p>
        </div>
        <div className="min-w-0">
          <p className="mono text-teal">What we do</p>
          <ul className="flex flex-col gap-2.5 mt-3 text-ink">${ph.does.map(t=>html`<li key=${t} className="flex gap-2"><span className="shrink-0 mt-0.5"><${Check}/></span><span>${t}</span></li>`)}</ul>
          <div className="mt-5 rounded-2xl border border-line p-4" style=${{background:'var(--panel)'}}><p className="mono text-mute">You get</p><p className="text-ink font-semibold mt-1">${ph.gets}</p></div>
        </div>
        <div className="min-w-0 flex flex-col gap-4">
          <div><p className="mono" style=${{color:ph.c}}>At Proman Group</p>
          <ul className="flex flex-col gap-2 mt-3 text-[.95rem] text-ink">${ph.proman.map(t=>html`<li key=${t} className="flex gap-2"><span className="inline-block w-2 h-2 rounded-full shrink-0 mt-2" style=${{background:ph.c}}></span><span>${t}</span></li>`)}</ul></div>
          <div className="mt-auto rounded-2xl border p-4" style=${{borderColor:ph.c}}><p className="mono text-mute">Then you decide</p><p className="text-ink font-semibold mt-1">${ph.decide}</p></div>
        </div>
      </div>
    </li>`)}</ol>
  </section>`;
}

/* ---------- Start with Discovery, or an entry pack ---------- */
function StartHere({enquire}){
  const go=(e,name)=>{ if(enquire){ e.preventDefault(); enquire({name}); } };
  const d=PHASES[0];
  return html`<section id="start" className="wrap py-20">
    <${Head} eyebrow="Where to start" title="Start with Discovery, or with one entry pack." sub="Discovery gives you the full roadmap. An entry pack fixes one critical flow in the Stabilise phase, for companies that want to see impact first."/>
    <div className="grid lg:grid-cols-[1fr_1.6fr] gap-4 mt-10">
      <article className="glass glow-card p-6 sm:p-8 flex flex-col gap-4 min-w-0" style=${{borderColor:'var(--teal)'}}>
        <div className="flex items-center justify-between gap-2"><p className="mono text-teal">Discovery</p><span className="text-xs rounded-full border border-line px-2.5 py-1 text-ink">${d.time} · fixed scope</span></div>
        <h3 className="display font-semibold text-2xl text-ink">Your transformation and AI roadmap.</h3>
        <ul className="flex flex-col gap-2.5 text-ink">${d.does.map(t=>html`<li key=${t} className="flex gap-2"><span className="shrink-0 mt-0.5"><${Check}/></span><span>${t}</span></li>`)}</ul>
        <p className="text-mute text-sm">You receive the FABRIVIA Digital Enterprise Blueprint: objectives, KPIs, milestones and expected improvements across Stabilise, Build and Scale. Not sure yet? <a href="/assessment" className="link">Take the free maturity assessment</a> or <a href="/how#blueprint" className="link">get the Blueprint guide</a>.</p>
        <a href="#contact" onClick=${e=>go(e,'Discovery')} className="btn btn-primary justify-center mt-auto">Book a Discovery call <${Arrow}/></a>
      </article>
      <div className="grid md:grid-cols-3 gap-4 min-w-0">${PACKS.map(pk=>html`<article key=${pk[0]} className="glass p-6 flex flex-col gap-3 min-w-0" style=${{borderTop:'3px solid '+pk[2]}}>
        <${IconTile} n=${pk[3]} color=${pk[2]} size=${40}/>
        <p className="mono text-mute">Entry pack</p>
        <h3 className="display font-semibold text-xl text-ink -mt-1">${pk[0]}</h3>
        <p className="text-ink font-semibold text-[.95rem]">${pk[1]}</p>
        <ul className="flex flex-col gap-2 text-[.93rem] text-mute">${pk[4].map(t=>html`<li key=${t} className="flex gap-2"><span className="inline-block w-1.5 h-1.5 rounded-full shrink-0 mt-2" style=${{background:pk[2]}}></span><span>${t}</span></li>`)}</ul>
        <a href="#contact" onClick=${e=>go(e,pk[0]+' pack')} className="link-more font-semibold mt-auto pt-3 border-t border-line inline-flex items-center gap-2 min-h-[44px]">Ask about ${pk[0]} <${Arrow}/></a>
      </article>`)}</div>
    </div>
  </section>`;
}

/* ---------- Industries and regions ---------- */
function Industries({full}){
  const tops=['var(--gold)','var(--teal)','var(--pink)','var(--violet)'];
  return html`<section id="industries" className="wrap py-20">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <${Head} eyebrow="Industries, domains and markets" title="Industries we serve. Domains we know deeply." sub="Manufacturing and engineering first: we know the shop floor because we run one. Our focus markets are India and the Middle East, and we also serve clients in Europe and the USA."/>
      ${!full && html`<${More} href="/industries">See industries and domains<//>`}
    </div>
    <p className="mono text-mute mt-10">Industries</p>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-3">${INDUSTRIES.map((it,i)=>html`<article key=${it[0]} className="glass p-6 flex flex-col gap-2 min-w-0" style=${{borderTop:'3px solid '+tops[i%4]}}>
      <${IconTile} n=${it[3]} color=${tops[i%4]} size=${36}/>
      <h3 className="display font-semibold text-lg text-ink mt-1">${it[0]}</h3>
      <p className="text-mute text-[.93rem]">${it[1]}</p>
      ${full && it[4].length ? html`<ul className="flex flex-wrap gap-1.5 mt-1">${it[4].map(t=>html`<li key=${t} className="text-xs rounded-full border border-line px-2.5 py-1 text-ink">${t}</li>`)}</ul>` : null}
      <p className="text-ink text-sm mt-auto pt-3 border-t border-line">${it[2]}</p>
    </article>`)}</div>
    <p className="mono text-mute mt-10">Domains</p>
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-3">${DOMAINS.map(d=>html`<article key=${d[0]} className="glass p-5 flex flex-col gap-2 min-w-0">
      <div className="flex items-center gap-3"><${IconTile} n=${d[1]} color=${d[2]} size=${32}/><h3 className="text-ink font-semibold">${d[0]}</h3></div>
      <ul className="flex flex-col gap-1.5 text-sm text-mute mt-1">${d[3].map(t=>html`<li key=${t} className="flex gap-2"><span className="inline-block w-1.5 h-1.5 rounded-full shrink-0 mt-2" style=${{background:d[2]}}></span><span>${t}</span></li>`)}</ul>
    </article>`)}</div>
    <p className="mono text-mute mt-10">Markets</p>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-3">${REGIONS.map((r,i)=>html`<div key=${r[0]} className="glass p-5 flex gap-3 min-w-0" style=${i<2?{borderColor:'var(--teal)'}:null}>
      <span className="shrink-0"><${IconTile} n="pin" color=${i<2?'var(--teal)':'var(--violet)'} size=${36}/></span>
      <span className="min-w-0"><span className="text-ink font-semibold block">${r[0]}</span><span className=${'inline-block whitespace-nowrap text-xs rounded-full px-2 py-0.5 mt-1 '+(i<2?'text-teal border border-current':'text-mute border border-line')}>${r[1]}</span><span className="text-mute text-sm block mt-1">${r[2]}</span></span>
    </div>`)}</div>
  </section>`;
}

/* ---------- Six service pillars (four lead, two that make it last) ---------- */
const SERVICES = [
 ['Digital strategy & advisory','bulb','var(--teal)',['Digital maturity assessment','IT strategy and technology roadmap','Enterprise architecture','Technology selection and vendor evaluation','IT governance, security and risk'],'A clear, prioritised transformation roadmap'],
 ['Business process transformation','flag','var(--gold)',['Process re-engineering','SOP design and standardisation','Workflow and approval optimisation','Cross-functional process integration','KPIs and performance management'],'Standardised, measurable operations'],
 ['Enterprise applications & integration','software','var(--pink)',['ERP: ERPNext, or integration with yours','CRM and business applications','API and system integration','Data architecture and business intelligence','Role-based homepages and apps'],'Connected systems and one source of data'],
 ['AI & intelligent automation','ai','var(--violet)',['AI agents and agentic workflows','Document intelligence: invoices, GRNs, drawings','Generative AI applications','Machine learning and forecasting','Process automation'],'Less manual effort, better decisions'],
 ['Software engineering','digital','var(--teal)',['Custom enterprise software','Web and mobile apps','Cloud-native solutions','Products on the FABRIVIA platform'],'Technology built around your processes'],
 ['Managed technology & cloud','cloud','var(--gold)',['Application support and IT desk','Cloud hosting, storage and operations','Shop-floor devices and software licences','Security and compliance advisory','Continuous optimisation and AI adoption'],'Technology that keeps running and improving']
];
const OUTCOMES6 = [['Productivity','Less manual effort'],['Process efficiency','Standardised workflows'],['Management control','Real-time visibility'],['Data','Reliable, integrated information'],['Decisions','AI-assisted insight'],['Scalability','Growth without matching headcount']];
function Services({full}){
  const lead=SERVICES.slice(0,4), rest=SERVICES.slice(4);
  return html`<section id="services" className="wrap py-20">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <${Head} eyebrow="What we do" title="Strategy and execution, under one accountable partner." sub="Four capabilities lead every transformation. Software engineering and managed technology make it last."/>
      ${!full && html`<${More} href="/solutions">See all services<//>`}
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">${lead.map(sv=>html`<article key=${sv[0]} className="glass p-6 flex flex-col gap-3 min-w-0" style=${{borderTop:'3px solid '+sv[2]}}>
      <${IconTile} n=${sv[1]} color=${sv[2]} size=${40}/>
      <h3 className="display font-semibold text-lg text-ink">${sv[0]}</h3>
      <ul className="flex flex-col gap-1.5 text-[.93rem] text-mute">${(full?sv[3]:sv[3].slice(0,3)).map(t=>html`<li key=${t} className="flex gap-2"><span className="inline-block w-1.5 h-1.5 rounded-full shrink-0 mt-2" style=${{background:sv[2]}}></span><span>${t}</span></li>`)}</ul>
      <p className="mt-auto pt-3 border-t border-line text-ink font-semibold text-[.95rem]"><span className="mono block text-mute mb-1">Outcome</span>${sv[4]}</p>
    </article>`)}</div>
    <div className="grid md:grid-cols-2 gap-4 mt-4">${rest.map(sv=>html`<article key=${sv[0]} className="glass p-5 flex gap-4 min-w-0">
      <span className="shrink-0"><${IconTile} n=${sv[1]} color=${sv[2]} size=${36}/></span>
      <span className="min-w-0"><span className="text-ink font-semibold block">${sv[0]}</span><span className="text-mute text-sm">${full?sv[3].join(' · '):sv[4]}</span></span>
    </article>`)}</div>
    ${full && html`<div className="glass p-6 sm:p-8 mt-4"><p className="mono text-mute">What improves</p>
      <dl className="grid grid-cols-2 lg:grid-cols-6 gap-6 mt-4">${OUTCOMES6.map(o=>html`<div key=${o[0]} className="min-w-0"><dt className="text-ink font-semibold">${o[0]}</dt><dd className="text-mute text-sm mt-1">${o[1]}</dd></div>`)}</dl>
      <p className="text-mute text-xs mt-4">We quote measured results only from completed work, such as the Proman Group case study.</p></div>`}
  </section>`;
}

/* ---------- The Discovery deliverable ---------- */
const BLUEPRINT = ['Current-state business and process map','Digital maturity score: processes, people, data, applications and infrastructure','Process dependency and hand-off map','Application and integration architecture','AI and automation opportunity matrix','Target-state architecture','Prioritised initiatives with business cases','Objectives, KPIs, milestones and investment estimates'];
function Blueprint(){
  return html`<section id="blueprint" className="wrap py-20">
    <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-10 items-start">
      <div className="min-w-0">
        <${Head} eyebrow="What Discovery delivers" title="The FABRIVIA Digital Enterprise Blueprint." sub="One document that governs everything after it: where you stand, where you are going, and what each step is worth."/>
        <p className="text-mute mt-6">It is yours to keep, whether or not you continue with us.</p>
        <div className="mt-6"><${GuideDownload}/></div>
      </div>
      <ol className="grid sm:grid-cols-2 gap-3 min-w-0">${BLUEPRINT.map((b,i)=>html`<li key=${b} className="glass p-4 flex gap-3 min-w-0"><span className="display font-semibold text-teal shrink-0 w-6">${i+1}</span><span className="text-ink text-[.95rem]">${b}</span></li>`)}</ol>
    </div>
  </section>`;
}

/* ---------- Blueprint guide: a short form, then the PDF ---------- */
const GUIDE_PDF = 'downloads/fabrivia-digital-enterprise-blueprint-guide.pdf';
function GuideDownload({compact}){
  const blank={name:'',company:'',email:'',website:'',consent:false};
  const [f,setF]=useState(blank); const [state,setState]=useState('idle');
  const set=k=>e=>setF({...f,[k]:e.target.type==='checkbox'?e.target.checked:e.target.value});
  const href=BASE+GUIDE_PDF;
  async function submit(e){
    e.preventDefault(); if(state==='saving') return;
    if(!f.name.trim()||!f.company.trim()||!f.email.trim()) return setState('missing');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) return setState('email');
    if(!f.consent) return setState('consent');
    setState('saving');
    try{
      const r=await fetch(BASE+'api/enquiry.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...f,phone:'',interest:'Blueprint guide',message:'Downloaded the Digital Enterprise Blueprint guide.',page:location.pathname})});
      const j=await r.json().catch(()=>({}));
      if(r.ok&&j.ok){ setState('ready'); return; }
      if(j.error==='email'||j.error==='missing'||j.error==='consent'){ setState(j.error); return; }
      setState('ready');
    }catch(err){ setState('ready'); }
  }
  const err={email:'Please check the email address.',missing:'Please fill in your name, company and email.',consent:'Please tick the box so we can send you the guide and follow up.'}[state];
  const input='w-full rounded-xl border border-line bg-transparent px-3 min-h-[44px] text-ink text-base';
  return html`<div className=${'glass p-6 sm:p-8 min-w-0'+(compact?'':' glow-card')} style=${compact?null:{borderColor:'var(--teal)'}}>
    <div className="flex gap-4 items-start">
      <div className="shrink-0 w-14 h-[74px] rounded-md border border-line flex flex-col justify-end p-1.5" style=${{background:'linear-gradient(160deg,#17122A,#5E2B8C)'}} aria-hidden="true"><span className="block h-1 rounded bg-white/70 w-8"></span><span className="block h-1 rounded bg-white/40 w-6 mt-1"></span></div>
      <div className="min-w-0"><p className="mono text-teal">Free guide · PDF · 7 pages</p>
        <h3 className="display font-semibold text-xl text-ink mt-1">The Digital Enterprise Blueprint</h3>
        <p className="text-mute text-sm mt-1">What Discovery delivers, how it runs in 2–4 weeks, sample pages, and the Proman case study.</p></div>
    </div>
    ${state==='ready' ? html`<div className="mt-5" role="status"><p className="text-ink font-semibold">Thank you. Your guide is ready.</p>
      <a href=${href} target="_blank" rel="noopener" className="btn btn-primary justify-center w-full mt-3">Download the guide (PDF) <${Arrow}/></a></div>`
    : html`<form className="grid gap-3 mt-5" onSubmit=${submit} noValidate>
      <label className="grid gap-1 text-sm text-ink">Your name<input className=${input} autoComplete="name" value=${f.name} onChange=${set('name')} required/></label>
      <label className="grid gap-1 text-sm text-ink">Company<input className=${input} autoComplete="organization" value=${f.company} onChange=${set('company')} required/></label>
      <label className="grid gap-1 text-sm text-ink">Work email<input className=${input} type="email" autoComplete="email" value=${f.email} onChange=${set('email')} required/></label>
      <input type="text" name="website" tabIndex="-1" autoComplete="off" className="hidden" value=${f.website} onChange=${set('website')} aria-hidden="true"/>
      <label className="flex gap-2 items-start text-sm text-mute min-h-[44px]"><input type="checkbox" className="mt-1 w-4 h-4" checked=${f.consent} onChange=${set('consent')}/><span>Send me the guide, and FABRIVIA may contact me about it.</span></label>
      ${err && html`<p className="text-sm" style=${{color:'var(--gold)'}} role="alert">${err}</p>`}
      <button className="btn btn-primary justify-center" disabled=${state==='saving'}>${state==='saving'?'One moment…':'Get the free guide'} <${Arrow}/></button>
    </form>`}
  </div>`;
}

/* ---------- Digital maturity assessment ---------- */
const DIMS = [
 ['Processes & operations','var(--gold)',['Our operating procedures are documented, current and followed across functions.','Hand-offs between sales, design, purchase, production and finance follow a defined path.','Approvals happen inside a system, not on phone calls or chat.']],
 ['Enterprise applications','var(--pink)',['Our core work runs in an ERP or business applications, not in spreadsheets.','Our applications share data automatically, without re-typing.','Each person has the screens they need for their role.']],
 ['Data & reporting','var(--teal)',['Management sees sales, production, stock and cash on a live dashboard.','We trust our numbers without reconciling them by hand.','Month-end reports are ready within a few days.']],
 ['Automation & AI readiness','var(--violet)',['Repetitive work such as invoice entry and reports is automated.','We know where AI could save time or improve decisions.','Our teams use AI tools in daily work, with clear rules.']],
 ['People & governance','var(--gold)',['Someone owns digital transformation and has the time to drive it.','Teams are trained on the systems they use.','We have clear rules for data access, backups and security.']]
];
const SCALE4 = ['Not at all','Partly','Mostly','Fully'];
function Assessment({enquire}){
  const total=DIMS.reduce((n,d)=>n+d[2].length,0);
  const [ans,setAns]=useState({});
  const [ld,setLd]=useState({name:'',company:'',email:'',whatsapp:'',website:'',consent:false}); const [ls,setLs]=useState('idle');
  const done=Object.keys(ans).length;
  const dimScore=di=>{ const q=DIMS[di][2]; const v=q.map((_,qi)=>ans[di+'-'+qi]); if(v.some(x=>x==null)) return null; return Math.round(v.reduce((a,b)=>a+b,0)/(q.length*3)*100); };
  const scores=DIMS.map((_,i)=>dimScore(i));
  const complete=done===total;
  const overall=complete?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):null;
  const level=overall==null?null:overall<40?['Foundational','Start with Discovery, then a 90-day Stabilise to fix the critical gaps.','var(--gold)']:overall<70?['Developing','Discovery will confirm the priorities; Stabilise and Build will connect your functions.','var(--teal)']:['Advanced','You are ready to Build further and Scale with AI. Discovery will target the highest-value use cases.','var(--violet)'];
  const send=e=>{ e.preventDefault(); const lines=DIMS.map((d,i)=>d[0]+': '+scores[i]+'/100').join('; ');
    enquire({name:'Discovery',message:'Digital maturity scorecard: overall '+overall+'/100 ('+level[0]+'). '+lines+'. I would like to discuss a Discovery.'}); };
  const scoreText=()=>'Digital maturity scorecard: overall '+overall+'/100 ('+level[0]+'). '+DIMS.map((d,i)=>d[0]+': '+scores[i]+'/100').join('; ')+'.';
  const lset=k=>e=>setLd({...ld,[k]:e.target.type==='checkbox'?e.target.checked:e.target.value});
  async function capture(e){ e.preventDefault(); if(ls==='saving') return;
    if(!ld.name.trim()||!ld.company.trim()) return setLs('missing');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ld.email.trim())) return setLs('email');
    if(!ld.consent) return setLs('consent');
    setLs('saving');
    try{ const r=await fetch(BASE+'api/enquiry.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:ld.name,company:ld.company,email:ld.email,phone:ld.whatsapp,website:ld.website,consent:true,interest:'Assessment scorecard',message:scoreText()+(ld.whatsapp?' Prefers WhatsApp: '+ld.whatsapp+'.':''),page:location.pathname})});
      const j=await r.json().catch(()=>({})); setLs(r.ok&&j.ok?'done':(j.error==='email'?'email':'fail')); }catch(err){ setLs('fail'); } }
  const lerr={missing:'Please add your name and company.',email:'Please check the email address.',consent:'Please tick the box so we can reply.',fail:'That did not go through. Please try again, or email enquiry@fabrivia.in.'}[ls];
  const linp='w-full rounded-xl border border-line bg-transparent px-3 min-h-[44px] text-ink text-base';
  return html`<section id="assessment" className="wrap py-12">
    <div className="grid lg:grid-cols-[1.3fr_.7fr] gap-6 items-start">
      <form className="flex flex-col gap-4 min-w-0" onSubmit=${e=>e.preventDefault()}>
        ${DIMS.map((d,di)=>html`<fieldset key=${d[0]} className="glass p-6 min-w-0" style=${{borderTop:'3px solid '+d[1]}}>
          <legend className="sr-only">${d[0]}</legend>
          <p className="mono" style=${{color:d[1]}}>${di+1} of ${DIMS.length} · ${d[0]}</p>
          ${d[2].map((q,qi)=>{ const k=di+'-'+qi; return html`<div key=${k} className="mt-5">
            <p className="text-ink font-semibold" id=${'q'+k}>${q}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3" role="radiogroup" aria-labelledby=${'q'+k}>${SCALE4.map((lab,v)=>html`<label key=${lab} className=${'rounded-xl border px-3 min-h-[44px] flex items-center justify-center text-sm text-center cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-[var(--gold)] '+(ans[k]===v?'text-ink font-semibold':'text-mute border-line')} style=${ans[k]===v?{borderColor:d[1],background:'var(--panel)'}:null}>
              <input type="radio" className="sr-only" name=${'q'+k} checked=${ans[k]===v} onChange=${()=>setAns({...ans,[k]:v})}/>${lab}</label>`)}</div>
          </div>`; })}
        </fieldset>`)}
      </form>
      <aside className=${'glass p-6 sm:p-8 min-w-0'+(complete?'':' lg:sticky lg:top-24')} aria-live="polite">
        <p className="mono text-mute">Your scorecard</p>
        ${complete ? html`<p className="display font-semibold text-6xl mt-3" style=${{color:level[2]}}>${overall}<span className="text-2xl text-mute">/100</span></p>
          <p className="text-ink font-semibold text-xl mt-1">${level[0]}</p><p className="text-mute text-sm mt-2">${level[1]}</p>`
        : html`<p className="text-ink font-semibold text-lg mt-3">${done} of ${total} answered</p><p className="text-mute text-sm mt-1">Answer all ${total} statements to see your overall score. It takes about three minutes.</p>`}
        <ul className="flex flex-col gap-3 mt-6">${DIMS.map((d,i)=>html`<li key=${d[0]}>
          <div className="flex justify-between gap-2 text-sm"><span className="text-ink">${d[0]}</span><span className="text-mute">${scores[i]==null?'–':scores[i]}</span></div>
          <div className="h-2 rounded-full mt-1.5" style=${{background:'var(--edge)'}}><div className="h-2 rounded-full" style=${{width:(scores[i]||0)+'%',background:d[1],transition:'width .25s'}}></div></div>
        </li>`)}</ul>
        ${!complete ? html`<p className="text-mute text-xs mt-6">Your answers stay in your browser until you choose to send them.</p>`
        : ls==='done' ? html`<div className="mt-6 rounded-2xl border p-4" style=${{borderColor:'var(--teal)'}} role="status"><p className="text-ink font-semibold">Thank you. Your scorecard is with us.</p><p className="text-mute text-sm mt-1">We will reply within one business day with what we would look at first.</p><a href="#contact" onClick=${send} className="link font-semibold text-sm inline-flex items-center gap-1.5 mt-3 min-h-[44px]">Or book a Discovery call now <${Arrow}/></a></div>`
        : html`<form className="grid gap-2.5 mt-6 pt-6 border-t border-line" onSubmit=${capture} noValidate>
          <p className="text-ink font-semibold">Get a free read-out of your score</p>
          <p className="text-mute text-sm -mt-1">We reply within one business day with what we would look at first.</p>
          <label className="grid gap-1 text-sm text-ink">Your name<input className=${linp} autoComplete="name" value=${ld.name} onChange=${lset('name')}/></label>
          <label className="grid gap-1 text-sm text-ink">Company<input className=${linp} autoComplete="organization" value=${ld.company} onChange=${lset('company')}/></label>
          <label className="grid gap-1 text-sm text-ink">Work email<input className=${linp} type="email" autoComplete="email" value=${ld.email} onChange=${lset('email')}/></label>
          <label className="grid gap-1 text-sm text-ink">WhatsApp number <span className="text-mute">(optional)</span><input className=${linp} type="tel" autoComplete="tel" placeholder="+91 98xxx xxxxx" value=${ld.whatsapp} onChange=${lset('whatsapp')}/></label>
          <input type="text" tabIndex="-1" autoComplete="off" className="hidden" value=${ld.website} onChange=${lset('website')} aria-hidden="true"/>
          <label className="flex gap-2 items-start text-sm text-mute min-h-[44px]"><input type="checkbox" className="mt-1 w-4 h-4" checked=${ld.consent} onChange=${lset('consent')}/><span>FABRIVIA may contact me about my scorecard.</span></label>
          ${lerr && html`<p className="text-sm" style=${{color:'var(--gold)'}} role="alert">${lerr}</p>`}
          <button className="btn btn-primary justify-center" disabled=${ls==='saving'}>${ls==='saving'?'Sending…':'Send my scorecard'} <${Arrow}/></button>
          <a href="#contact" onClick=${send} className="link font-semibold text-sm text-center min-h-[44px] inline-flex items-center justify-center">Or book a Discovery call</a>
        </form>`}
      </aside>
    </div>
  </section>`;
}

/* ---------- Digital transformation for MSMEs (acquisition page) ---------- */
const FAILS = [
 ['Software is bought before processes are fixed','A new system on top of unclear procedures only makes the confusion faster.'],
 ['Big-company playbooks','Programmes designed for corporations are too slow and too costly for an MSME.'],
 ['No one owns it','Leaders are busy running the business, so the change has no driver.'],
 ['Tools that don\'t talk','Each new app adds another place to type the same data again.'],
 ['AI without a business case','Pilots impress in a demo, then never reach daily work.']
];
const ORDER3 = [
 ['Standardise','var(--gold)','Clear procedures, hand-offs and approval paths, agreed across functions. This is what makes everything after it work.'],
 ['Integrate','var(--teal)','One ERP core with connected applications, so data is entered once and used everywhere.'],
 ['Automate','var(--violet)','AI agents and automation on top of clean processes and data, where they save the most time and money.']
];
function Msme(){
  return html`<${React.Fragment}>
    <section className="wrap py-16">
      <${Head} eyebrow="Why it fails" title="Why digital transformation often fails MSMEs." sub="Not for lack of effort or budget. Five patterns repeat."/>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-10">${FAILS.map((f,i)=>html`<article key=${f[0]} className="glass p-5 min-w-0"><p className="mono text-pink">${i+1}</p><h3 className="text-ink font-semibold mt-2">${f[0]}</h3><p className="text-mute text-sm mt-2">${f[1]}</p></article>`)}</div>
    </section>
    <${Tint}><section className="wrap py-16">
      <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-10 items-start">
        <${Head} eyebrow="Software alone is not enough" title="Standardise. Integrate. Automate. In that order." sub="Buying software does not transform a business. The order of the work does."/>
        <ol className="flex flex-col gap-4 min-w-0">${ORDER3.map((o,i)=>html`<li key=${o[0]} className="glass p-6 flex gap-4 min-w-0" style=${{borderLeft:'4px solid '+o[1]}}>
          <span className="display font-semibold text-3xl shrink-0" style=${{color:o[1]}}>${i+1}</span>
          <span className="min-w-0"><span className="display font-semibold text-xl text-ink block">${o[0]}</span><span className="text-mute">${o[2]}</span></span></li>`)}</ol>
      </div>
    </section><//>
    <section className="wrap py-16">
      <${Head} eyebrow="Where AI pays" title="AI creates value when it is tied to a business number." sub="Each AI use case starts with a KPI agreed in Discovery and is measured against it. At Proman Group, for example:"/>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
        ${[['Quotations','12–18 days → 2–3 days','Proposal & Quotation Engine'],['Purchasing','PR to purchase invoice, automated','PR-to-PI agent'],['Purchase orders','Every PO reviewed before release','PO review agent'],['Sales','Team performance reported automatically','Sales performance report agent']].map(x=>html`<article key=${x[0]} className="glass p-6 min-w-0"><p className="mono text-teal">${x[0]}</p><p className="display font-semibold text-xl text-ink mt-2">${x[1]}</p><p className="text-mute text-sm mt-2">${x[2]}</p></article>`)}
      </div>
    </section>
  <//>`;
}

/* ---------- Company page: who we are, belief, story, principles, why us, commitments ---------- */
const STORY = [
 ['The challenge','Growth creates complexity','Disconnected applications, manual workflows, fragmented data and limited visibility become barriers to the next stage of growth.','var(--gold)'],
 ['The opportunity','Transformation needs a joined-up view','Businesses need more than another software implementation. They need clarity on processes, priorities, architecture and the outcomes technology should deliver.','var(--teal)'],
 ['Our ambition','Make intelligence practical','Bring enterprise-grade thinking, integrated technology and responsible AI within reach of growing businesses, and make it work every day.','var(--violet)']
];
const PRINCIPLES = [
 ['Business outcomes first','Technology investments should solve real business problems and deliver measurable value.'],
 ['Processes before automation','Standardise and improve workflows before introducing automation and AI.'],
 ['Integration over fragmentation','Connect functions, applications and information into one coherent system.'],
 ['Intelligence by design','Embed AI and data where they create genuine operational value.'],
 ['Partnership over projects','Work alongside customers with shared accountability and transparent delivery.'],
 ['Continuous evolution','Build capabilities that adapt as businesses grow and their needs change.']
];
const COMPARE = [
 ['Starting with a product before understanding the business','Begin with Discovery and a prioritised roadmap'],
 ['Optimising applications one at a time','Connect processes, applications and data'],
 ['Automating processes without reviewing them','Standardise and improve workflows before automating'],
 ['Treating AI as a standalone experiment','Embed AI into everyday operations'],
 ['Measuring project completion','Measure agreed milestones and business outcomes']
];
const COMMITS = [
 ['Clear commitments','Transparent scope, investment, responsibilities and milestones.'],
 ['Security by design','Careful data handling, access control and security practices suited to each engagement.'],
 ['Responsible AI','Human oversight, sound governance and practical use of AI in business workflows.'],
 ['Measurable progress','Agreed success measures, regular reviews and visibility of delivery.'],
 ['Knowledge transfer','Your teams learn to understand, operate and evolve what we deliver.'],
 ['Long-term partnership','Support, optimisation and guidance as your business evolves.']
];
function WhoWeAre(){
  return html`<section id="who" className="wrap py-20">
    <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-10 items-center">
      <div className="min-w-0">
        <${Head} eyebrow="Who we are" title="Technology should move your business forward, not add another layer of complexity."/>
        <p className="text-mute text-lg mt-5">Fabrivia Solutions Private Limited is an AI-led digital transformation and technology company. We help businesses modernise operations, integrate their systems and put intelligent automation to work.</p>
        <p className="text-mute mt-4">We bring business strategy, process excellence and technology execution together: from understanding how an organisation works today, to designing and delivering what it needs next.</p>
      </div>
      <figure className="glass p-8 min-w-0" style=${{borderLeft:'4px solid var(--gold)'}}>
        <blockquote className="display font-semibold text-xl text-ink leading-snug">“Transformation starts with understanding the business, and succeeds when strategy, processes, people, data and technology move together.”</blockquote>
        <figcaption className="mono text-mute mt-5">The FABRIVIA belief</figcaption>
      </figure>
    </div>
  </section>`;
}
function FounderNote(){
  return html`<section id="founders-note" className="wrap pt-20">
    <div className="glass p-6 sm:p-10 grid lg:grid-cols-[.8fr_1.2fr] gap-8 min-w-0">
      <${Head} eyebrow="A note from the founders" title="A more practical way to transform a business."/>
      <div className="min-w-0 text-ink flex flex-col gap-4">
        <p>We founded Fabrivia to close the gap between business ambition and technology execution.</p>
        <p className="text-mute">Digital transformation should not begin with buying software or chasing the latest technology. It should begin with understanding the business: its processes, people, data, constraints and ambitions.</p>
        <p className="text-mute">We have done this first in our own group's factories. Our commitment is to work alongside our customers in the same way, deliver practical improvements early, and build capabilities that support long-term growth.</p>
        <p className="font-semibold mt-2">Prashant Kumar and R S Raghavan <span className="text-mute font-normal">· Founders</span></p>
      </div>
    </div>
  </section>`;
}
function Story(){
  return html`<section id="story" className="wrap py-20">
    <${Head} eyebrow="Our story" title="Why FABRIVIA. Why now." sub="Technology has never been more accessible, yet many growing businesses still struggle to make it work as one connected system."/>
    <div className="grid md:grid-cols-3 gap-4 mt-10">${STORY.map(t=>html`<article key=${t[0]} className="glass p-6 min-w-0" style=${{borderTop:'3px solid '+t[3]}}>
      <p className="mono" style=${{color:t[3]}}>${t[0]}</p><h3 className="display font-semibold text-xl text-ink mt-2">${t[1]}</h3><p className="text-mute mt-2">${t[2]}</p></article>`)}</div>
  </section>`;
}
function Principles(){
  return html`<section id="principles" className="wrap py-20">
    <${Head} eyebrow="Our philosophy" title="Transformation begins with understanding the business." sub="Six principles guide how we think, design and deliver."/>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">${PRINCIPLES.map((t,i)=>html`<article key=${t[0]} className="glass p-6 flex gap-4 min-w-0">
      <span className="display font-semibold text-2xl shrink-0" style=${{color:['var(--gold)','var(--teal)','var(--pink)','var(--violet)'][i%4]}}>${i+1}</span>
      <span className="min-w-0"><span className="text-ink font-semibold text-lg block">${t[0]}</span><span className="text-mute block mt-1">${t[1]}</span></span></article>`)}</div>
  </section>`;
}
function WhyUs(){
  return html`<section id="why-us" className="wrap py-20">
    <${Head} eyebrow="Why FABRIVIA" title="One partner, from strategy to intelligent execution." sub="We connect decisions that are usually split across separate advisory, software and automation contracts."/>
    <div className="glass mt-10 overflow-hidden min-w-0">
      <div className="grid grid-cols-2 border-b border-line"><p className="p-4 sm:p-5 mono text-mute">Where fragmented engagements fall short</p><p className="p-4 sm:p-5 mono text-teal border-l border-line">The FABRIVIA approach</p></div>
      ${COMPARE.map(r=>html`<div key=${r[0]} className="grid grid-cols-2 border-b border-line last:border-b-0">
        <p className="p-4 sm:p-5 text-mute text-[.95rem]">${r[0]}</p><p className="p-4 sm:p-5 text-ink font-semibold text-[.95rem] border-l border-line flex gap-2"><span className="shrink-0 mt-0.5"><${Check}/></span><span>${r[1]}</span></p></div>`)}
    </div>
  </section>`;
}
function Commitments(){
  return html`<section id="commitments" className="wrap py-20">
    <${Head} eyebrow="Our commitment" title="Transformation with accountability." sub="Every engagement is transparent, responsible and grounded in how your business really works."/>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">${COMMITS.map(t=>html`<article key=${t[0]} className="glass p-6 min-w-0" style=${{borderLeft:'3px solid var(--teal)'}}>
      <h3 className="text-ink font-semibold text-lg">${t[0]}</h3><p className="text-mute mt-1">${t[1]}</p></article>`)}</div>
  </section>`;
}

/* ---------- Where we are: address, a stylised map and directions ---------- */
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Big+Banyan+Tree+Road+KIADB+Kumbalgodu+Bengaluru+560074';
function MapCard(){
  return html`<a href=${MAPS_URL} target="_blank" rel="noopener" className="map-card lift" aria-label="Open FABRIVIA's location in Google Maps">
    <svg viewBox="0 0 320 150" className="w-full" aria-hidden="true">
      <rect width="320" height="150" fill="var(--bg2)"/>
      ${[20,55,95,130].map(y=>html`<line key=${'h'+y} x1="0" y1=${y} x2="320" y2=${y} stroke="var(--line)" strokeWidth="1"/>`)}
      ${[40,110,190,260].map(x=>html`<line key=${'v'+x} x1=${x} y1="0" x2=${x} y2="150" stroke="var(--line)" strokeWidth="1"/>`)}
      <path d="M-10 118 C 70 98, 140 92, 200 70 S 300 34, 335 26" stroke="var(--gold)" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".55"/>
      <text x="196" y="40" fill="var(--mute)" style=${{font:'600 12px var(--body)'}}>Big Banyan Tree Rd</text>
      <g transform="translate(150 70)"><circle r="20" fill="var(--gold)" opacity=".18"/><path d="M0 8s-10-8.8-10-16a10 10 0 0 1 20 0c0 7.2-10 16-10 16z" fill="var(--gold)"/><circle cy="-8" r="3.6" fill="#fff"/></g>
    </svg>
    <div className="p-4 flex items-center justify-between gap-3"><div><p className="text-ink font-semibold">KIADB, Kumbalgodu</p><p className="text-mute text-sm">Bengaluru, Karnataka 560074</p></div><span className="link font-semibold text-sm inline-flex items-center gap-1.5 shrink-0">Get directions <${Arrow}/></span></div>
  </a>`;
}
function Place(){
  return html`<section id="place" className="wrap py-20">
    <div className="grid lg:grid-cols-[1.3fr_1fr] gap-6 items-stretch">
      <figure className="photo min-w-0"><img src=${BASE+'photos/bidadi-site.jpg'} alt="The FABRIVIA office at Kumbalgodu, Bengaluru" loading="lazy" width="1600" height="1000"/></figure>
      <div className="flex flex-col gap-4 min-w-0">
        <${Head} eyebrow="Where we are" title="On the factory floor, not in a tower." sub="Our office is in the KIADB industrial area at Kumbalgodu, Bengaluru, close to the factories where our products are proven."/>
        <div className="glass p-6"><p className="text-ink font-semibold">Fabrivia Solutions Private Limited</p><p className="text-mute mt-1">No. 5, Phase 2, Big Banyan Tree Road, KIADB<br/>Kumbalgodu, Bengaluru, Karnataka 560074</p><p className="text-mute mt-2">Mobile: <a className="link" href="tel:+919663201264">+91 96632 01264</a></p><a href=${MAPS_URL} target="_blank" rel="noopener" className="btn btn-ghost mt-4"><${Icon} n="pin" size=${18}/> Get directions</a></div>
      </div>
    </div>
  </section>`;
}

/* ---------- Proof: Proman as client zero ---------- */
const CLIENTS = ['PISPL','ACE','QMS Pro','Glazier Tekno Castings','ProShank','ProMax'];
function Proof(){
  return html`<section id="proof" className="wrap py-20">
    <${Head} eyebrow="Case study" title="Proman Group: from Discovery to Scale." sub="Proman Group is a multi-division heavy-engineering equipment manufacturer near Bengaluru, and our first client. Every procedure, product and agent we offer is built and proven there first."/>
    <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6 mt-10 items-stretch">
      <figure className="photo min-w-0"><img src=${BASE+'photos/shopfloor.jpg'} alt="The Proman shop floor at Bidadi, where FABRIVIA tools run every day" loading="lazy" width="1600" height="1000"/><figcaption>Proman Group · Bidadi, Bengaluru</figcaption></figure>
      <article className="glass p-6 sm:p-8 min-w-0 flex flex-col" style=${{borderColor:'var(--violet)'}}>
        <div className="flex flex-wrap items-center justify-between gap-3"><p className="display font-semibold text-2xl text-ink">Proman Group</p><span className="mono" style=${{color:'var(--gold)'}}>Case study</span></div>
        <p className="text-mute mt-2">Crushing, screening and mineral-processing equipment · Bengaluru</p>
        <div className="grid grid-cols-2 gap-3 mt-6">
          <div className="rounded-2xl border border-line p-4 min-w-0"><p className="mono text-mute">Before</p><p className="display font-semibold text-2xl text-ink mt-1">12–18 days</p><p className="text-mute text-sm">to send a quotation</p></div>
          <div className="rounded-2xl border p-4 min-w-0" style=${{borderColor:'var(--teal)'}}><p className="mono text-teal">After</p><p className="display font-semibold text-2xl text-ink mt-1">2–3 days</p><p className="text-mute text-sm">with the Proposal & Quotation Engine</p></div>
        </div>
        <p className="mono text-teal mt-6">Results by phase</p>
        <ol className="flex flex-col gap-3 mt-3">${PHASES.map(ph=>html`<li key=${ph.k} className="pl-3" style=${{borderLeft:'3px solid '+ph.c}}>
          <p className="text-ink font-semibold text-[.95rem]">${ph.k} <span className="text-mute font-normal">· ${ph.time}${ph.k==='Scale'?' · under way':''}</span></p>
          <p className="text-mute text-sm">${ph.proman.join(' · ')}</p></li>`)}</ol>
        <div className="mt-6 rounded-2xl border border-line p-4" style=${{background:'var(--panel)'}}><p className="text-ink font-semibold">${AS} is a member of the Proman Group of Companies.</p><p className="text-mute text-sm mt-1">We are welcoming a few early clients, in India and abroad, with the founders closely involved in delivery. <a href="#contact" className="link font-semibold">Talk to us</a></p></div>
      </article>
    </div>
  </section>`;
}

/* ---------- Leadership teaser ---------- */
function Leaders(){
  return html`<section id="leaders" className="wrap py-20">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <${Head} eyebrow="Leadership" title="Shop-floor depth meets enterprise AI." sub="R S Raghavan has run factories for 35 years. Prashant Kumar has spent 25+ years building enterprise technology and AI. Between them, they know both the shop floor and the software."/>
      <${More} href="/company">Meet the founders<//>
    </div>
    <div className="grid md:grid-cols-2 gap-6 mt-10">${FOUNDERS.map(f=>html`<a key=${f.name} href="/company" className="glass lift p-4 flex items-center gap-6 min-w-0">
      <img className="founder-img" src=${BASE+'photos/'+f.photo} alt=${f.name} width="112" height="126" loading="lazy"/>
      <div className="min-w-0"><p className="display font-semibold text-xl text-ink">${f.name}</p><p className="mono text-teal mt-1">${f.role}</p><p className="text-mute text-sm mt-2"><b className="text-ink">${f.years}</b> ${f.unit}</p></div></a>`)}</div>
  </section>`;
}

/* ---------- Trust and ownership ---------- */
function Trust(){
  return html`<section id="trust" className="wrap py-20">
    <${Head} eyebrow="Trust & ownership" title="Your business, your data, your control." sub="AI only helps if you can trust it. These are the rules every engagement runs on."/>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">${TRUST.map((t,i)=>html`<div key=${t[0]} className="glass lift p-6 min-w-0">
      <div className="flex items-center gap-3"><${Check}/><h3 className="text-ink font-semibold">${t[0]}</h3></div><p className="text-mute text-[.95rem] mt-2">${T(t[1])}</p></div>`)}</div>
  </section>`;
}

/* ---------- Ways to engage and pricing ---------- */
function Engage(){
  return html`<section id="engage" className="wrap py-20">
    <${Head} eyebrow="Ways to engage" title="Four ways to engage. Commit on evidence." sub="Start with a fixed-fee Discovery. Every later engagement is scoped from the Blueprint it produces."/>
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-10">${ENGAGE.map((e,i)=>html`<article key=${e[0]} className=${'glass p-8 flex flex-col gap-4 min-w-0'+(e[4]?' glow-card':'')} style=${e[4]?{borderColor:'var(--pink)'}:null}>
      <div className="flex items-center justify-between gap-2"><p className="mono" style=${{color:e[4]?'var(--pink)':'var(--mute)'}}>Step ${i+1}</p>${e[4] && html`<span className="text-xs rounded-full px-2.5 py-0.5 font-semibold" style=${{background:'var(--grad)',color:'var(--on)'}}>Start here</span>`}</div>
      <h3 className="display font-semibold text-xl text-ink">${e[0]}</h3>
      <div><p className=${'price font-semibold text-2xl '+(e[4]?'grad-text':'text-ink')}>${e[1]}</p><p className="text-mute text-sm mt-1">${e[2]}</p></div>
      <ul className="flex flex-col gap-2 text-[.95rem] text-ink border-t border-line pt-4">${e[3].map(t=>html`<li key=${t} className="flex gap-2"><span className="shrink-0 mt-0.5"><${Check}/></span><span>${T(t)}</span></li>`)}</ul>
      ${e[4] && html`<a href="#contact" className="btn btn-primary justify-center mt-auto">Book a Discovery <${Arrow}/></a>`}
    </article>`)}</div>
    <p className="text-mute text-sm mt-4">Durations are indicative. Scope follows what Discovery finds, and the Discovery scope and fee are agreed with you in a short call before we start.</p>
  </section>`;
}
function Value(){
  const [team,setTeam]=useState(40); const [growth,setGrowth]=useState(3); const [prod,setProd]=useState(3);
  const trad=Math.round(team*growth), ours=Math.max(team,Math.ceil(team*growth/prod)), saved=trad-ours;
  return html`<section id="value" className="wrap py-20">
    <${Head} eyebrow="The value math" title="What could 3x–10x mean for you?" sub="Move the sliders to model your own back office. This is an illustrative scenario, not a forecast; your real numbers come from the Discovery baseline."/>
    <div className="grid lg:grid-cols-2 gap-4 mt-10">
      <div className="glass p-8 flex flex-col gap-6 min-w-0">
        <label htmlFor="v-team" className="block"><span className="flex justify-between text-ink font-semibold"><span>Back-office and operations support team today</span><span className="font-mono">${team}</span></span><input id="v-team" type="range" min="5" max="200" step="5" value=${team} onChange=${e=>setTeam(+e.target.value)} className="mt-3"/></label>
        <label htmlFor="v-growth" className="block"><span className="flex justify-between text-ink font-semibold"><span>Revenue growth you are aiming for</span><span className="font-mono">${growth}x</span></span><input id="v-growth" type="range" min="1.5" max="10" step="0.5" value=${growth} onChange=${e=>setGrowth(+e.target.value)} className="mt-3"/></label>
        <label htmlFor="v-prod" className="block"><span className="flex justify-between text-ink font-semibold"><span>Performance multiple achieved</span><span className="font-mono">${prod}x</span></span><input id="v-prod" type="range" min="1.5" max="10" step="0.5" value=${prod} onChange=${e=>setProd(+e.target.value)} className="mt-3"/></label>
      </div>
      <div className="glass p-8 min-w-0">
        <p className="mono text-mute">Team needed at ${growth}x revenue</p>
        <div className="mt-5"><div className="flex justify-between text-sm text-mute"><span>Traditional: team grows with revenue</span><span className="font-mono text-ink">${trad} people</span></div><div className="bar mt-2" style=${{height:14}}><i style=${{transform:'scaleX(1)',background:'var(--mute)'}}></i></div></div>
        <div className="mt-5"><div className="flex justify-between text-sm text-mute"><span>With FABRIVIA, at ${prod}x performance</span><span className="font-mono text-ink">${ours} people</span></div><div className="bar mt-2" style=${{height:14}}><i style=${{transform:'scaleX('+Math.max(.04,ours/trad)+')',background:'var(--gold)'}}></i></div></div>
        <div className="mt-8 pt-6 border-t border-line flex flex-wrap items-baseline gap-x-4 gap-y-1"><span className="display font-semibold text-5xl text-teal">${saved}</span><span className="text-ink">roles of capacity you would not need to hire</span></div>
        <p className="text-mute text-sm mt-3">Assumes the team would otherwise grow in line with revenue and that you keep your current team.</p>
      </div>
    </div>
  </section>`;
}
const FOUNDERS = [
 { ini:'P', photo:'founder-prashant.jpg', linkedin:'', name:'Prashant Kumar', role:'Founder & CEO', years:'25+', unit:'years in enterprise technology and AI leadership',
   bio:'More than 25 years delivering enterprise technology and leading AI, including four years as COO of Cognizer leading AI research and operations, and earlier roles at Accenture, Sonata Software and NIIT Technologies. Today he leads AI-led transformation across the Proman group, from process standardization to ERP and AI automation.',
   tags:['Enterprise AI & GenAI products','ERP implementation','Digital transformation','IT delivery at scale'] },
 { ini:'R', photo:'founder-raghavan.jpg', linkedin:'', name:'R S Raghavan', role:'Founder & MD', years:'35', unit:'years in industrial operations and entrepreneurship',
   bio:'Managing Director of the Proman group, a manufacturer of crushing, screening and mineral-processing equipment near Bengaluru. He brings the operator\'s view of what a factory really needs, and a deep network across Indian manufacturing.',
   tags:['Manufacturing operations','Industrial equipment','Plant and P&L leadership','Supplier and customer networks'] }
];
function Company(){
  return html`<section id="company" className="wrap py-20">
    <${Head} eyebrow="Leadership" title="Built by people who have run factories and built AI." sub="Our founders bring the two things this work needs most: decades on the shop floor, and decades building enterprise technology and AI."/>
    <div className="grid lg:grid-cols-2 gap-4 mt-10">${FOUNDERS.map(f=>html`<article key=${f.name} className="glass lift p-8 min-w-0 flex flex-col gap-4">
      <div className="flex items-center gap-6">
        <img className="founder-img lg" src=${BASE+'photos/'+f.photo} alt=${f.name} width="140" height="158" loading="lazy"/>
        <div className="min-w-0"><h3 className="display font-semibold text-2xl text-ink">${f.name}</h3><p className="mono text-teal mt-1">${f.role}</p>
          ${f.linkedin && html`<a href=${f.linkedin} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-sm text-ink mt-3 hover:text-gold"><${Icon} n="linkedin" size=${18}/> LinkedIn</a>`}</div>
      </div>
      <p className="flex items-baseline gap-3"><span className="display font-semibold text-4xl grad-text">${f.years}</span><span className="text-mute">${f.unit}</span></p>
      <p className="text-mute">${f.bio}</p>
      <div className="flex flex-wrap gap-2 mt-auto">${f.tags.map(t=>html`<span key=${t} className="text-sm rounded-full border border-line px-3 py-1 text-ink">${t}</span>`)}</div>
    </article>`)}</div>
    <div className="grid sm:grid-cols-3 gap-4 mt-4">
      ${[['60+','years of combined experience'],['2','worlds joined: shop floor and software'],['1','accountable team, from Discovery to ownership']].map(k=>html`<div key=${k[1]} className="glass p-6"><p className="display font-semibold text-3xl grad-text">${k[0]}</p><p className="text-mute mt-1">${k[1]}</p></div>`)}
    </div>
    <div className="grid sm:grid-cols-2 gap-4 mt-4">${WHY.slice(2).map(w=>html`<div key=${w[0]} className="glass lift p-6"><h3 className="display font-semibold text-lg text-ink">${w[0]}</h3><p className="text-mute mt-2">${w[1]}</p></div>`)}</div>
  </section>`;
}
function Faq(){
  const [open,setOpen]=useState(0);
  return html`<section id="faq" className="wrap py-20">
    <${Head} eyebrow="Questions" title="Questions we hear first."/>
    <div className="mt-8 flex flex-col gap-3 max-w-3xl">${FAQ.map((f,i)=>html`<div key=${i} className="glass overflow-hidden">
      <button className="w-full flex items-center justify-between gap-4 text-left p-6" aria-expanded=${open===i} onClick=${()=>setOpen(open===i?-1:i)}><span className="text-ink font-semibold">${f[0]}</span><span className="display text-2xl" style=${{color:'var(--gold)',transition:'transform .3s',transform:open===i?'rotate(45deg)':'none'}}>+</span></button>
      ${open===i && html`<p className="text-mute px-5 pb-5 -mt-1">${T(f[1])}</p>`}</div>`)}</div>
  </section>`;
}

/* ---------- Contact: posts to /api/enquiry.php (email + optional ERPNext Lead) ---------- */
function Contact({interest, setInterest, products, site, prefill}){
  site=site||{};
  const blank={name:'',company:'',email:'',phone:'',message:'',website:'',consent:false};
  const [f,setF]=useState(blank); const [state,setState]=useState('idle');
  useEffect(()=>{ if(prefill) setF(x=>({...x,message:prefill})); },[prefill]);
  const set=k=>e=>setF({...f,[k]:e.target.type==='checkbox'?e.target.checked:e.target.value});
  async function submit(e){
    e.preventDefault(); if(state==='saving') return;
    setState('saving');
    try{
      const r=await fetch('/api/enquiry.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...f,interest,page:location.pathname})});
      const j=await r.json().catch(()=>({}));
      if(r.ok&&j.ok){ setState('sent'); setF(blank); } else setState(j.error==='rate'?'rate':'error');
    }catch(err){ setState('error'); }
  }
  const msg={sent:'Thank you. Your enquiry has reached our team, and we will get back to you shortly.',rate:'You have sent several enquiries in a short time. Please try again later, or email us directly.',error:'Your enquiry could not be sent just now. Please try again in a moment, or email us directly.'}[state];
  return html`<section id="contact" className="wrap py-20">
    <div className="glass p-6 sm:p-10 grid lg:grid-cols-[.9fr_1.1fr] gap-10">
      <div className="min-w-0">
        <${Eyebrow}>Book a Discovery call<//>
        <h2 className="display font-semibold text-ink mt-4 text-[clamp(2rem,4.4vw,3.4rem)]">Tell us your objectives. <span className="grad-text">We'll map the path.</span></h2>
        <p className="text-mute mt-4 max-w-md">In a 30-minute call we talk through where procedures, hand-offs, systems and data are holding your business back, and agree whether a 2–4 week Discovery is the right start. India, the Middle East, Europe or the USA.</p>
        <dl className="mt-8 flex flex-col gap-3 text-ink">
          ${site.email && html`<div><dt className="mono text-mute">Email</dt><dd>${/@/.test(site.email)&&!/\[/.test(site.email)?html`<a className="text-ink hover:text-gold" href=${'mailto:'+site.email}>${site.email}</a>`:site.email}</dd></div>`}
          ${site.phone && html`<div><dt className="mono text-mute">Mobile</dt><dd>${/\d{6}/.test(site.phone.replace(/\D/g,''))?html`<a className="text-ink hover:text-gold" href=${'tel:'+site.phone.replace(/[^\d+]/g,'')}>${site.phone}</a>`:site.phone}</dd></div>`}
          ${site.office && html`<div><dt className="mono text-mute">Address</dt><dd style=${{whiteSpace:'pre-line'}}>${site.office}</dd></div>`}
        </dl>
        <div className="flex flex-wrap gap-3 mt-6">
          ${site.whatsapp_number && html`<a className="btn btn-ghost" href=${'https://wa.me/'+site.whatsapp_number.replace(/\D/g,'')+'?text='+encodeURIComponent('Hello FABRIVIA, I would like to know more.')} target="_blank" rel="noopener"><${Icon} n="chat" size=${18}/> Chat on WhatsApp</a>`}
          <a className="btn btn-ghost" href=${'mailto:'+(site.email||'enquiry@fabrivia.in')+'?subject='+encodeURIComponent('Book a 30-minute call')+'&body='+encodeURIComponent('Hello FABRIVIA,\n\nI would like to book a 30-minute call. Times that suit me:\n\nName:\nCompany:\nPhone:')}><${Icon} n="calendar" size=${18}/> Book a 30-minute call</a>
        </div>
        <div className="mt-6 max-w-md"><${MapCard}/></div>
      </div>
      <form className="grid sm:grid-cols-2 gap-4 content-start min-w-0" onSubmit=${submit}>
        <label className="flex flex-col gap-1.5 min-w-0"><span className="text-sm font-semibold text-ink">Your name</span><input id="c-name" className="field" autoComplete="name" required value=${f.name} onChange=${set('name')}/></label>
        <label className="flex flex-col gap-1.5 min-w-0"><span className="text-sm font-semibold text-ink">Company</span><input id="c-company" className="field" autoComplete="organization" required value=${f.company} onChange=${set('company')}/></label>
        <label className="flex flex-col gap-1.5 min-w-0"><span className="text-sm font-semibold text-ink">Work email</span><input id="c-email" type="email" className="field" autoComplete="email" required value=${f.email} onChange=${set('email')}/></label>
        <label className="flex flex-col gap-1.5 min-w-0"><span className="text-sm font-semibold text-ink">Phone <span className="text-mute font-normal">(optional)</span></span><input id="c-phone" type="tel" inputMode="tel" className="field" autoComplete="tel" value=${f.phone} onChange=${set('phone')}/></label>
        <label className="flex flex-col gap-1.5 min-w-0 sm:col-span-2"><span className="text-sm font-semibold text-ink">I am interested in</span><select id="c-interest" className="field" value=${interest} onChange=${e=>setInterest(e.target.value)}>
          <option value="Discovery">Discovery: a transformation and AI roadmap</option><option value="Demo">A product or agent demo</option><option value="Quote-to-Cash pack">Entry pack: Quote-to-Cash</option><option value="Procure-to-Pay pack">Entry pack: Procure-to-Pay</option><option value="Leadership Cockpit pack">Entry pack: Leadership Cockpit</option>${ALL_PRODUCTS().map(p=>html`<option key=${p.id} value=${p.id}>${p.id}: ${p.tag}</option>`)}${READY_AGENTS.map(a=>html`<option key=${a[0]} value=${'FAB-Agent: '+a[0]}>Ready agent: ${a[0]}</option>`)}<option value="IT, cloud & hardware">Cloud hosting, storage and IT services</option>
          ${products.map(p=>html`<option key=${p.id} value=${p.name}>${p.name}</option>`)}
          <option value="Something else">Something else</option></select></label>
        <label className="flex flex-col gap-1.5 min-w-0 sm:col-span-2"><span className="text-sm font-semibold text-ink">Where does your business slow down today? <span className="text-mute font-normal">(optional)</span></span><textarea id="c-message" className="field" rows="4" value=${f.message} onChange=${set('message')}></textarea></label>
        <div className="hp" aria-hidden="true"><label>Website<input tabIndex="-1" autoComplete="off" value=${f.website} onChange=${set('website')}/></label></div>
        <label className="sm:col-span-2 flex items-start gap-3 text-sm text-mute"><input id="c-consent" type="checkbox" required checked=${f.consent} onChange=${set('consent')} className="mt-1"/><span>I agree that FABRIVIA may use these details to respond to my enquiry, as described in the <a href="/privacy" className="text-teal underline">privacy policy</a>.</span></label>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-4"><button id="c-send" type="submit" className="btn btn-primary">${state==='saving'?'Sending…':'Send enquiry'} <${Arrow}/></button>${msg && html`<p className=${state==='sent'?'text-teal':'text-mute'} role="status">${msg}</p>`}</div>
      </form>
    </div>
  </section>`;
}
function Footer(){
  return html`<footer className="wrap pb-12 pt-4"><div className="border-t border-line pt-8 grid md:grid-cols-[1.2fr_1fr_auto] gap-6 items-start">
    <div><${Logo}/><p className="text-ink text-sm mt-3 max-w-sm font-semibold">${TAGLINE}</p><p className="text-mute text-sm mt-1 max-w-sm">AI-led digital transformation for growing MSMEs. Focused on India and the Middle East; also serving Europe and the USA.</p></div>
    <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Footer">${[['Home','/']].concat(LINKS).concat([['Free assessment','/assessment'],['Blueprint guide','/how#blueprint'],['MSME guide','/msme'],['Contact','#contact'],['Privacy','/privacy']]).map(l=>html`<a key=${l[1]} href=${l[1]} className="navlink">${T(l[0])}</a>`)}</nav>
    <p className="text-mute text-sm">© 2026 Fabrivia Solutions Pvt. Ltd.<br/>A member of the Proman Group of Companies<br/>No. 5, Phase 2, Big Banyan Tree Road, KIADB,<br/>Kumbalgodu, Bengaluru, Karnataka 560074<br/>Mobile: <a className="link" href="tel:+919663201264">+91 96632 01264</a></p></div></footer>`;
}

/* ---------- App ---------- */
const META = {
  '/': ['FABRIVIA | AI-led digital transformation for growing MSMEs','AI-led digital transformation for manufacturing and engineering MSMEs in India, the Middle East, Europe and the USA, in four phases: Discovery, Stabilise, Build and Scale. Proven across six companies of a heavy-engineering equipment group.'],
  '/solutions': ['Services: strategy, process transformation, enterprise integration and AI automation | FABRIVIA','Six service pillars for growing MSMEs: digital strategy and advisory, business process transformation, enterprise applications and integration, AI and intelligent automation, software engineering, and managed technology and cloud.'],
  '/assessment': ['Free digital maturity assessment for MSMEs | FABRIVIA','Fifteen statements across processes, applications, data, automation and AI, and people. Get an instant scorecard and a suggested starting point for your digital transformation.'],
  '/msme': ['Digital transformation for MSMEs: why it fails and how to get it right | FABRIVIA','Why digital transformation often fails MSMEs, why software alone is not enough, the order that works (standardise, integrate, automate), and where AI really pays.'],
  '/platform': ['FABRIVIA platform and product catalogue','The FABRIVIA platform: role-based apps, gated approvals, AI agents and AI-led models on an ERPNext core. Browse the product catalogue.'],
  '/products': ['AI Agents and products: FAB-Agent, FAB-OrgTwin, FAB-Sales, FAB-CRM, FAB-Support, FAB-PMS, FAB-MIS | FABRIVIA','AI agents and products ready to deploy: workflow automation, a live digital twin of your organisation, sales, CRM and field force, IT ticketing, performance management, leadership dashboards, and ready-made AI agents.'],
  '/how': ['Our approach: Discovery, Stabilise, Build, Scale | FABRIVIA','AI-led digital transformation in four phases: a 2–4 week Discovery and roadmap, Stabilise in 1–3 months, Build in 3–6 months and Scale over 6–18 months, each with measurable results.'],
  '/industries': ['Industries, domains and markets | FABRIVIA','Digital transformation and AI for manufacturing and engineering, infrastructure and construction, trading and distribution, and business services. Domains: engineering, manufacturing, supply chain, airline operations (cabin crew, in-flight, emergency response) and talent acquisition. Focus markets: India and the Middle East.'],
  '/case-studies': ['Case study: Proman Group | FABRIVIA','How a multi-division heavy-engineering equipment manufacturer went through Discovery, Stabilise, Build and Scale, with results from each phase.'],
  '/company': ['About FABRIVIA: founders, story and principles | FABRIVIA','Fabrivia Solutions is an AI-led digital transformation and technology company founded by an industrialist and a technologist. Our story, principles, commitments and leadership.'],
  '/privacy': ['Privacy policy | FABRIVIA','How FABRIVIA collects, uses and protects personal data shared through this website.']
};
const ROUTES = Object.keys(META);
const normPath = p => { p=(p||'/').replace(/\/index\.html$/,'').replace(/\/+$/,''); return p===''?'/':p; };
function setMeta(route){
  const m=META[route]||META['/'];
  document.title=m[0];
  const put=(sel,attr,val)=>{ const el=document.querySelector(sel); if(el) el.setAttribute(attr,val); };
  put('meta[name="description"]','content',m[1]);
  put('meta[property="og:title"]','content',m[0]);
  put('meta[property="og:description"]','content',m[1]);
  const base=(document.querySelector('meta[name="site-url"]')||{}).content||location.origin;
  put('link[rel="canonical"]','href',base.replace(/\/$/,'')+(route==='/'?'/':route+'/'));
  put('meta[property="og:url"]','content',base.replace(/\/$/,'')+(route==='/'?'/':route+'/'));
}

/* ---------- Privacy policy (draft: have it reviewed by your lawyer) ---------- */
function Privacy(){
  const H=({children})=>html`<h2 className="display font-semibold text-xl text-ink mt-10">${children}</h2>`;
  return html`<section className="wrap py-16"><div className="max-w-3xl text-mute leading-relaxed flex flex-col gap-3">
    <${Eyebrow}>Privacy policy<//>
    <h1 className="display font-semibold text-ink text-[clamp(2rem,4.4vw,3rem)] mt-3">How we handle your information</h1>
    <p>Last updated: 2 December 2026. This policy explains how Fabrivia Solutions Pvt. Ltd. ("FABRIVIA", "we") collects and uses personal data shared through this website, in line with India's Digital Personal Data Protection Act, 2023 and other data-protection laws that apply to you.</p>
    <${H}>What we collect<//>
    <p>Only what you type into our enquiry form: your name, company, work email, phone number (optional), the product or service you are interested in, and your message. We also keep the date and time of the enquiry and the page you sent it from. The website does not use advertising or tracking cookies.</p>
    <${H}>Why we use it<//>
    <p>To respond to your enquiry, arrange a conversation and, if you go ahead, scope a Discovery engagement. We do not sell your data or use it for unrelated marketing.</p>
    <${H}>Where it is kept<//>
    <p>Enquiries are delivered to our business email and may be recorded in our customer relationship system. Our website and these systems are hosted with reputable providers. Access is limited to the people who need it to respond to you.</p>
    <${H}>How long we keep it<//>
    <p>For as long as needed to respond and, if we work together, for the duration of that relationship and any period the law requires. You can ask us to delete it sooner.</p>
    <${H}>Your rights<//>
    <p>You can ask to see, correct or erase the personal data we hold about you, withdraw your consent, or raise a grievance. Write to our Grievance Officer at <a className="text-teal" href="mailto:enquiry@fabrivia.in">enquiry@fabrivia.in</a>. We will respond within a reasonable time and in any case within the period set by law. If you are not satisfied, you may approach the Data Protection Board of India.</p>
    <${H}>Changes<//>
    <p>We may update this policy; the date above shows the latest version.</p>
    <p className="mt-6"><a href="/" className="link font-semibold">Go back to the home page</a></p>
  </div></section>`;
}

/* ---------- App ---------- */
function App(){
  const [active,setActiveRaw]=useState(0); const touched=useRef(false);
  const [products,setProducts]=useState([]); const [dbState,setDbState]=useState('loading');
  const [modal,setModal]=useState(null); const [interest,setInterest]=useState('Discovery'); const [prefill,setPrefill]=useState('');
  const [site,setSite]=useState({email:'enquiry@fabrivia.in',phone:'+91 96632 01264',whatsapp_number:'',office:OFFICE});
  useEffect(()=>{ fetch(BASE+'content/site.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{ if(j) setSite(j); }).catch(()=>{}); },[]);
  const setActive=(i,user)=>{ if(user) touched.current=true; setActiveRaw(i); };
  useEffect(()=>{ let dead=false;
    fetch(BASE+'content/products.json',{cache:'no-cache'}).then(r=>{ if(!r.ok) throw 0; return r.json(); }).then(rows=>{ if(dead) return;
      rows.sort((a,b)=>(a.order||100)-(b.order||100)||(a.name||'').localeCompare(b.name||'')); setProducts(rows); setDbState('ready'); })
      .catch(()=>{ if(!dead) setDbState('none'); });
    return ()=>{ dead=true; }; },[]);
  const enquire=p=>{ setInterest(p.name); if(p.message) setPrefill(p.message); setModal(null); const el=document.getElementById('contact'); if(el) el.scrollIntoView({behavior:'smooth'}); };
  const here=()=>HASH?normPath(location.hash.startsWith('#/')?location.hash.slice(1):'/'):normPath(location.pathname);
  const [route,setRoute]=useState(here);
  /* Internal links: client-side navigation with real URLs (/solutions, /platform, ...) */
  useEffect(()=>{
    const onClick=e=>{ if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
      const a=e.target.closest&&e.target.closest('a[href]'); if(!a) return; const href=a.getAttribute('href');
      if(!href||href[0]!=='/'||href.startsWith('//')||a.target) return;
      const to=normPath(href.split('#')[0]); if(!ROUTES.includes(to)) return;
      const frag=href.split('#')[1]||'';
      if(e.detail) a.blur();
      e.preventDefault(); if(to!==here()){ if(HASH) location.hash='#'+to; else history.pushState({},'',(to==='/'?'/':to+'/')+(frag?'#'+frag:'')); setRoute(to); window.scrollTo(0,0); }
      if(frag) setTimeout(()=>{ const el=document.getElementById(frag); if(el) el.scrollIntoView({behavior:'smooth'}); },80); };
    const onPop=()=>{ if(!HASH||location.hash==='' ||location.hash.startsWith('#/')) setRoute(here()); };
    document.addEventListener('click',onClick); window.addEventListener('popstate',onPop); window.addEventListener('hashchange',onPop);
    return ()=>{ document.removeEventListener('click',onClick); window.removeEventListener('popstate',onPop); window.removeEventListener('hashchange',onPop); }; },[]);
  /* Sections fade up as they scroll into view (skipped when the visitor prefers less motion) */
  useEffect(()=>{ if(!('IntersectionObserver' in window)||(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    const els=[...document.querySelectorAll('main section:not(#top)')]; const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }),{rootMargin:'0px 0px -8% 0px'});
    els.forEach(el=>{ const r=el.getBoundingClientRect(); if(r.top>innerHeight){ el.classList.add('reveal'); io.observe(el); } }); return ()=>io.disconnect(); },[route]);
  useEffect(()=>{ setMeta(route); },[route]);
  const contact=html`<${Contact} interest=${interest} setInterest=${setInterest} products=${products} site=${site} prefill=${prefill}/>`;
  const pages={
    '/': html`<${React.Fragment}><${Hero} enquire=${enquire}/><${Clients}/><${Tint}><${Gaps}/><//><${Journey}/><${Tint}><${Services}/><//><${StartHere} enquire=${enquire}/><${ProductIndex} compact=${true} eyebrow="Products and AI agents" title="Ready-made tools that speed up every phase." sub="Proven FABRIVIA products and AI agents, configured to your refined procedures and running on one platform."/><${Tint}><${Proof}/><//><${Industries}/><${Tint}><${Leaders}/><//>${contact}<//>`,
    '/solutions': html`<${React.Fragment}><${PageHero} eyebrow="Services" title=${html`From strategy to execution, <span className="grad-text">every function connected.</span>`} sub="Six service pillars, what changes in each function, and the ERPNext core that runs underneath."/><${Services} full=${true}/><${Tint}><${ErpCore}/><//><${ItPartner}/><${Tint}><${Departments} full=${true}/><//><${Cycle} active=${active} setActive=${setActive}/>${contact}<//>`,
    '/platform': html`<${React.Fragment}><${PageHero} eyebrow="FABRIVIA platform" title=${html`The platform that connects <span className="grad-text">every process into one.</span>`} sub="The FABRIVIA platform brings FAB-Agent™, FAB-OrgTwin™ and FAB-Sales™ together with a simple application for every role, gated approvals and an enriched databank, on a proven ERPNext core. Start with one product, or deploy the whole platform."/><${ProductIndex} compact=${true}/><${Tint}><${Engine}/><//><${Platform}/><${Tint}><${Catalogue} products=${products} dbState=${dbState} openProduct=${setModal}/><//><${Trust}/>${contact}<//>`,
    '/products': html`<${React.Fragment}><${PageHero} eyebrow="Products" title=${html`AI Agents, <span className="grad-text">ready to deploy.</span>`} sub="Seven FABRIVIA products and a library of ready-made AI agents. Each one is configured to your processes, runs on the FABRIVIA platform with an ERPNext core, and shares the same data and approvals as the others."/><${ProductIndex}/><${ProductDetails} enquire=${enquire}/><${Tint}><${ReadyAgents} enquire=${enquire}/><//><${Platform}/><${Tint}><${Engine}/><//>${contact}<//>`,
    '/how': html`<${React.Fragment}><${PageHero} eyebrow="The FABRIVIA Transformation Framework" title=${html`Discovery. Stabilise. Build. <span className="grad-text">Scale.</span>`} sub="AI-led digital transformation in four phases. We fix how the business runs first, then put systems and AI to work, with a measurable result and a decision that is yours at the end of every phase."/><${PhaseDetail}/><${Tint}><${Blueprint}/><//><${Engage}/><${Tint}><${StartHere} enquire=${enquire}/><//><${Model}/><${Tint}><${Trust}/><//><${Faq}/>${contact}<//>`,
    '/assessment': html`<${React.Fragment}><${PageHero} eyebrow="Digital maturity assessment" title=${html`Where does your business stand <span className="grad-text">today?</span>`} sub="Fifteen statements across five areas: processes, applications, data, automation and AI, and people. You get an instant scorecard and a suggested starting point. No sign-up needed."/><${Assessment} enquire=${enquire}/><section className="wrap pb-8"><div className="max-w-xl"><${GuideDownload} compact=${true}/></div></section>${contact}<//>`,
    '/msme': html`<${React.Fragment}><${PageHero} eyebrow="Digital transformation for MSMEs" title=${html`Why it often fails, <span className="grad-text">and how to get it right.</span>`} sub="A plain guide for owners and leaders of growing manufacturing, engineering and trading companies: what goes wrong, the order that works, and where AI really pays."/><${Msme}/><${Tint}><${Blueprint}/><//><${Journey}/>${contact}<//>`,
    '/industries': html`<${React.Fragment}><${PageHero} eyebrow="Industries and domains" title=${html`Manufacturing and engineering first, <span className="grad-text">with deep domain know-how.</span>`} sub="Four industries, five domains, and a focus on India and the Middle East, with clients in Europe and the USA."/><${Industries} full=${true}/><${Tint}><${Journey}/><//><${Trust}/>${contact}<//>`,
    '/case-studies': html`<${React.Fragment}><${PageHero} eyebrow="Case studies" title=${html`Proven in our own group <span className="grad-text">before we offer it to you.</span>`} sub="Proman Group, a multi-division heavy-engineering equipment manufacturer, went through every phase first. Here is what was delivered in each one."/><${Proof}/><${Tint}><${PhaseDetail}/><//><${Clients}/>${contact}<//>`,
    '/company': html`<${React.Fragment}><${PageHero} eyebrow="Company" title=${html`Building intelligent enterprises. <span className="grad-text">Enabling sustainable growth.</span>`} sub="Fabrivia helps growing businesses connect processes, integrate technology and harness AI to build intelligent, scalable enterprises. A member of the Proman Group of Companies."/><${WhoWeAre}/><${Tint}><${FounderNote}/><${Company}/><//><${Story}/><${Tint}><${Principles}/><//><${WhyUs}/><${Tint}><${Commitments}/><//><${Clients}/><${Place}/>${contact}<//>`,
    '/privacy': html`<${Privacy}/>`
  };
  const page=pages[route]||pages['/'];
  return html`<div>
    <${Nav} route=${route}/>
    <main key=${route}>${page}
    </main>
    <${Footer}/>
    ${modal && html`<${ProductModal} p=${modal} close=${()=>setModal(null)} enquire=${enquire}/>`}
  </div>`;
}
createRoot(document.getElementById('root')).render(html`<${App}/>`);
