import heroHighway from "@/assets/hero-highway.jpg";
import heroBridge from "@/assets/hero-bridge.jpg";
import heroBuilding from "@/assets/hero-building.jpg";
import verticalRoads from "@/assets/vertical-roads.jpg";
import verticalBridges from "@/assets/vertical-bridges.jpg";
import verticalBuildings from "@/assets/vertical-buildings.jpg";
import verticalUtilities from "@/assets/vertical-utilities.jpg";
import projectInterchange from "@/assets/project-interchange.jpg";
import projectHospital from "@/assets/project-hospital.jpg";
import projectWater from "@/assets/project-water.jpg";
import projectLogistics from "@/assets/project-logistics-render.jpg";
import cultureTeam from "@/assets/culture-team.jpg";

export const company = {
  name: "HASEY Engineering & Construction",
  short: "HASEY",
  years: 24,
  address: "HASEY House, Mombasa Road, Nairobi, Kenya",
  phone: "+254 700 000 000",
  email: "info@hasey.co.ke",
  procurement: "procurement@hasey.co.ke",
  careers: "careers@hasey.co.ke",
};

export type MediaKind = "photo" | "render";

export const heroSlides = [
  {
    image: heroHighway,
    kind: "photo" as MediaKind,
    eyebrow: "Roads & Highways",
    headline: "One of the leading engineering & contracting firms in Kenya",
    body: "Twenty-four years of delivering national infrastructure on programme, on budget and to specification.",
    cta: { label: "About Company", to: "/about" as const },
  },
  {
    image: heroBridge,
    kind: "photo" as MediaKind,
    eyebrow: "Bridge Engineering",
    headline: "Engineering certainty across every crossing we build",
    body: "Deep foundations, precast decks and staged river diversions delivered by in-house engineering teams.",
    cta: { label: "Our Verticals", to: "/verticals/bridge-engineering" as const },
  },
  {
    image: heroBuilding,
    kind: "photo" as MediaKind,
    eyebrow: "Structural & Buildings",
    headline: "Building the institutions East Africa depends on",
    body: "Hospitals, campuses, civic and industrial facilities delivered from substructure to commissioning.",
    cta: { label: "View Projects", to: "/projects" as const },
  },
];

export const stats = [
  { label: "Projects Delivered", value: 186, suffix: "+" },
  { label: "Total Workforce", value: 2400, suffix: "+" },
  { label: "Plant & Machinery", value: 540, suffix: "+" },
  { label: "Registered Vendors", value: 1250, suffix: "+" },
  { label: "LTI-Free Days", value: 1460, suffix: "+" },
];

export type Vertical = {
  slug: string;
  name: string;
  image: string;
  summary: string;
  scope: string[];
  capabilities: string[];
  equipment: string[];
};

export const verticals: Vertical[] = [
  {
    slug: "roads-highways",
    name: "Roads & Highways",
    image: verticalRoads,
    summary:
      "Trunk roads, urban corridors, interchanges and rural access networks — earthworks through to final wearing course.",
    scope: [
      "Bulk earthworks and mass haul optimisation",
      "Sub-base, base course and asphalt concrete surfacing",
      "Drainage, culverts and slope protection",
      "Road furniture, signage and line marking",
    ],
    capabilities: [
      "In-house materials laboratory and QA testing",
      "Traffic management and staged construction under live traffic",
      "Pavement design review and value engineering",
    ],
    equipment: ["Asphalt plants (2 × 160 t/h)", "Pavers and tandem rollers", "Graders, excavators, tipper fleet"],
  },
  {
    slug: "bridge-engineering",
    name: "Bridge Engineering",
    image: verticalBridges,
    summary:
      "River crossings, flyovers and pedestrian structures with in-house temporary-works and post-tensioning capability.",
    scope: [
      "Bored and driven piled foundations",
      "Pier, abutment and bearing installation",
      "Precast and in-situ post-tensioned decks",
      "Bridge rehabilitation and strengthening",
    ],
    capabilities: [
      "Temporary works design and independent checking",
      "River diversion and cofferdam construction",
      "Load testing and structural monitoring",
    ],
    equipment: ["Piling rigs", "Launching gantries", "Post-tensioning stressing equipment"],
  },
  {
    slug: "structural-building-construction",
    name: "Structural & Building Construction",
    image: verticalBuildings,
    summary:
      "Commercial, institutional, healthcare and industrial buildings delivered under traditional and design–build contracts.",
    scope: [
      "Substructure and reinforced concrete frames",
      "Envelope, cladding and roofing systems",
      "MEP coordination and fit-out",
      "Testing, commissioning and handover",
    ],
    capabilities: [
      "BIM-led design coordination and clash detection",
      "Fast-track programme delivery",
      "Facilities defects-liability management",
    ],
    equipment: ["Tower and mobile cranes", "System formwork", "Concrete batching plants"],
  },
  {
    slug: "urban-infrastructure-utilities",
    name: "Urban Infrastructure & Utilities",
    image: verticalUtilities,
    summary:
      "Water, sewerage, stormwater and wet utility networks delivered inside congested urban environments.",
    scope: [
      "Water transmission and distribution mains",
      "Sewerage reticulation and pumping stations",
      "Stormwater drainage and outfalls",
      "Trenchless crossings and service diversions",
    ],
    capabilities: [
      "Utility survey and clash resolution",
      "Pressure testing, chlorination and commissioning",
      "Community liaison and traffic diversion planning",
    ],
    equipment: ["Trenchers and shoring systems", "Dewatering plant", "Pipe-jacking equipment"],
  },
];

export const supportUnits = [
  {
    name: "QHSSE",
    detail:
      "Quality, Health, Safety, Security and Environment governance across every site, certified to ISO 9001 and ISO 45001.",
  },
  { name: "Project Services", detail: "Planning, cost control, estimating, contracts administration and document control." },
  { name: "Human Capital", detail: "Recruitment, technical training, apprenticeships and workforce welfare." },
  { name: "Finance & IT", detail: "Treasury, financial reporting, ERP systems and site digitalisation." },
  { name: "Supply Chain Management", detail: "Procurement, vendor prequalification, logistics and plant management." },
  { name: "Strategy & Business Development", detail: "Market analysis, bid strategy, partnerships and client relations." },
];

export type Project = {
  slug: string;
  title: string;
  vertical: string;
  client: string;
  location: string;
  status: "Completed" | "In progress" | "Tender stage";
  value: string;
  dates: string;
  image: string;
  kind: MediaKind;
  scope: string[];
  description: string;
};

export const projects: Project[] = [
  {
    slug: "northern-corridor-interchange",
    title: "Northern Corridor Interchange",
    vertical: "Roads & Highways",
    client: "Kenya National Highways Authority",
    location: "Nairobi, Kenya",
    status: "Completed",
    value: "KES 4.2B",
    dates: "2022 – 2025",
    image: projectInterchange,
    kind: "photo",
    scope: ["Three-level grade-separated interchange", "6.4 km of dual carriageway", "Drainage and utility relocation"],
    description:
      "A three-level interchange delivered under live traffic, sequenced across eleven traffic phases with no unplanned closures of the corridor.",
  },
  {
    slug: "nyando-river-bridge",
    title: "Nyando River Bridge & Approach Roads",
    vertical: "Bridge Engineering",
    client: "County Government",
    location: "Kisumu County, Kenya",
    status: "Completed",
    value: "KES 1.8B",
    dates: "2022 – 2024",
    image: verticalBridges,
    kind: "photo",
    scope: ["1.2 km bridge structure", "14.6 km of approach roads", "Staged river diversion"],
    description:
      "Piled foundations installed through a flood-prone crossing while maintaining community access. Opened three weeks ahead of programme.",
  },
  {
    slug: "county-referral-hospital",
    title: "County Referral Hospital",
    vertical: "Structural & Building Construction",
    client: "Ministry of Health",
    location: "Nakuru, Kenya",
    status: "Completed",
    value: "KES 2.6B",
    dates: "2021 – 2024",
    image: projectHospital,
    kind: "photo",
    scope: ["24,000 m² clinical facility", "Theatre and imaging suites", "Medical gas and MEP fit-out"],
    description:
      "A 320-bed referral facility delivered under design–build, including specialist theatre environments and full commissioning.",
  },
  {
    slug: "regional-water-treatment-works",
    title: "Regional Water Treatment Works",
    vertical: "Urban Infrastructure & Utilities",
    client: "Regional Water Services Board",
    location: "Machakos, Kenya",
    status: "In progress",
    value: "KES 3.1B",
    dates: "2024 – 2027",
    image: projectWater,
    kind: "photo",
    scope: ["120,000 m³/day treatment works", "28 km transmission main", "Two pumping stations"],
    description:
      "Treatment capacity upgrade combining civil works, process mechanical installation and operator training.",
  },
  {
    slug: "industrial-logistics-hub",
    title: "Industrial Logistics Hub",
    vertical: "Structural & Building Construction",
    client: "Private developer",
    location: "Athi River, Kenya",
    status: "Tender stage",
    value: "KES 2.0B",
    dates: "2026 – 2028",
    image: projectLogistics,
    kind: "render",
    scope: ["42,000 m² distribution facility", "Cold-chain warehousing", "Estate roads and yard"],
    description:
      "BIM-led design coordination for a distribution and cold-chain facility currently at tender stage.",
  },
];

export type NewsPost = {
  slug: string;
  title: string;
  category: "Contract Wins" | "Company News" | "Press Release" | "Safety";
  date: string;
  image: string;
  excerpt: string;
  body: string[];
};

export const news: NewsPost[] = [
  {
    slug: "hasey-awarded-regional-water-works",
    title: "HASEY awarded regional water treatment works",
    category: "Contract Wins",
    date: "2026-07-14",
    image: projectWater,
    excerpt: "A KES 3.1B contract covering treatment capacity upgrade, transmission mains and two pumping stations.",
    body: [
      "HASEY Engineering & Construction has been awarded the contract for the regional water treatment works upgrade, covering civil, process mechanical and commissioning scope.",
      "Works commence with site establishment and utility surveys, with treatment capacity to be delivered in two commissioning phases.",
    ],
  },
  {
    slug: "1460-lti-free-days",
    title: "Group records 1,460 LTI-free days across active sites",
    category: "Safety",
    date: "2026-06-02",
    image: cultureTeam,
    excerpt: "Four consecutive years without a lost-time incident across the group's active project portfolio.",
    body: [
      "The milestone covers all active sites and reflects sustained investment in induction, permit-to-work discipline and leading-indicator reporting.",
      "The QHSSE unit will extend digital induction to all subcontracted labour during the coming quarter.",
    ],
  },
  {
    slug: "northern-corridor-interchange-open",
    title: "Northern Corridor Interchange opens to traffic",
    category: "Press Release",
    date: "2026-04-22",
    image: projectInterchange,
    excerpt: "The three-level interchange was delivered across eleven traffic phases with no unplanned corridor closures.",
    body: [
      "The interchange is now fully open, completing a corridor upgrade that reduces peak crossing times through the junction.",
      "Delivery required staged temporary works and continuous coordination with the highways authority and county traffic police.",
    ],
  },
  {
    slug: "apprenticeship-intake-2026",
    title: "HASEY opens 2026 technical apprenticeship intake",
    category: "Company News",
    date: "2026-03-08",
    image: heroBridge,
    excerpt: "120 places across surveying, plant operation, steel fixing and site engineering disciplines.",
    body: [
      "The programme combines classroom instruction with supervised site rotation across the group's four delivery units.",
      "Applications are open to Kenyan technical college graduates and are administered by the Human Capital unit.",
    ],
  },
];

export const historyTimeline = [
  { year: "2002", event: "HASEY is founded in Nairobi as a civil works contractor with a team of eleven." },
  { year: "2007", event: "First trunk road contract delivered; in-house materials laboratory established." },
  { year: "2011", event: "Bridge Engineering unit formed with piling and post-tensioning capability." },
  { year: "2015", event: "ISO 9001 certification achieved; plant fleet passes 200 units." },
  { year: "2019", event: "Building Construction unit delivers first major healthcare facility." },
  { year: "2022", event: "ISO 45001 certification achieved; workforce passes 2,000." },
  { year: "2026", event: "Portfolio surpasses 186 delivered projects across four delivery units." },
];

export const leadership = [
  { name: "Hassan E. Yusuf", title: "Group Chief Executive Officer", bio: "Civil engineer with 30 years in East African infrastructure delivery and founder of the group." },
  { name: "Amina Wanjiru", title: "Chief Operating Officer", bio: "Leads the four delivery units, plant management and programme assurance." },
  { name: "David Ochieng", title: "Director, Bridge Engineering", bio: "Chartered structural engineer specialising in post-tensioned and long-span structures." },
  { name: "Grace Mutiso", title: "Director, QHSSE", bio: "Accountable for group quality, safety, security and environmental performance." },
  { name: "Samuel Kariuki", title: "Chief Financial Officer", bio: "Oversees treasury, reporting, ERP systems and contract commercial governance." },
  { name: "Fatuma Ali", title: "Director, Human Capital", bio: "Leads recruitment, technical training and the group apprenticeship programme." },
];

export const board = [
  { name: "Dr. Peter Njoroge", title: "Chairman, Non-Executive" },
  { name: "Hassan E. Yusuf", title: "Group Chief Executive Officer" },
  { name: "Eng. Lucy Kamau", title: "Non-Executive Director" },
  { name: "Ahmed Farah", title: "Non-Executive Director" },
  { name: "Catherine Otieno", title: "Independent Director, Audit Chair" },
];

export const certifications = [
  { name: "ISO 9001:2015 — Quality Management", body: "Certification body", number: "KE-10482", expiry: "2027-05-31" },
  { name: "ISO 45001:2018 — Occupational Health & Safety", body: "Certification body", number: "KE-22017", expiry: "2027-09-30" },
  { name: "ISO 14001:2015 — Environmental Management", body: "Certification body", number: "KE-31905", expiry: "2028-01-31" },
  { name: "NCA 1 — Roads & Civil Works", body: "National Construction Authority", number: "NCA/1/12345", expiry: "2027-06-30" },
];

export const clients = [
  "KeNHA",
  "KURA",
  "KeRRA",
  "Ministry of Health",
  "Nairobi City County",
  "Water Services Board",
  "Kenya Railways",
  "Athi Developers",
  "East Africa Cement",
  "Coastal Ports Authority",
];

export const publications = [
  { title: "HASEY Capability Statement 2026", size: "4.2 MB PDF" },
  { title: "Sustainability & ICV Report 2025", size: "2.8 MB PDF" },
  { title: "QHSSE Policy Handbook", size: "1.4 MB PDF" },
  { title: "Annual Review 2025", size: "6.1 MB PDF" },
];

export const jobs = [
  { title: "Senior Site Agent — Roads", location: "Machakos", type: "Full time", closing: "2026-09-01" },
  { title: "Structural Engineer", location: "Nairobi", type: "Full time", closing: "2026-08-22" },
  { title: "QHSSE Officer", location: "Kisumu", type: "Full time", closing: "2026-08-30" },
  { title: "Quantity Surveyor", location: "Nairobi", type: "Full time", closing: "2026-09-12" },
  { title: "Plant Operator — Paver", location: "Athi River", type: "Contract", closing: "2026-08-18" },
];

export { cultureTeam, verticalRoads, verticalBridges, verticalBuildings, verticalUtilities };
