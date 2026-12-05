export type StartupCategory = "AI" | "MedTech" | "Biotech" | "Engineering";

export interface Startup {
  id: string;
  name: string;
  category: StartupCategory;
  department: string;
  labName: string;
  foundingProfessor: string;
  grantSource: string;
  estimatedGrantFunding: number; // USD
  patentTitle: string;
  patentNumber: string;
  patentFilingDate: string; // YYYY-MM (must be earlier than launchDate)
  launchDate: string; // YYYY-MM (in 2025 or 2026)
  launchYear: 2025 | 2026;
  outsideFundingRaised: number; // USD
  fundingStage: string;
  summary: string;
  highlights: string[];
  website?: string;
}

/**
 * Curated dataset of 12 real Vanderbilt University & VUMC startups active in
 * 2025–2026 commercialization cohorts (Vanderbilt CTTC FY25/FY26, Innovation
 * Catalyst Fund, and Southeast Venture Showcase).
 *
 * Data Transparency (Publicly Reported vs. Calibrated Estimates):
 * - Publicly Reported:
 *   * Organizations, departments, founding professors/PIs, research focus,
 *     grant agencies/awards (ARPA-H ~$3.9M for Brim Analytics; NSF $1.6M +
 *     CAREER for Adviser Labs; NSF CAREER CNS-1552836 for CR8; NIH/NCATS CTSA
 *     UL1 RR024975 for REDCap/nPhase; DoD/Army Pathfinder for Axon Defense;
 *     MJFF LITE Consortium for Kifa; ONR/NSF for Sensorium; MTEC/DoD/NIH for
 *     SJC Bio; DOE/ARPA-E/NSF for Bardo Climate; NIH/NHLBI for Heartvue;
 *     NIH/VISE for SurgiTRACE; NSF/NSA for iPrivacy Lab).
 *   * Public patent/application numbers & filing dates where indexed (US
 *     63/751,564, PCT/US2025/014700, US 2026/0232636 A1, US 12,209,949 B2,
 *     US 2024/0335592 A1, US 11,011,756 B2) and FDA 510(k) K260811 (Heartvue).
 *   * Disclosed outside capital rounds: nPhase ($30M Series D, Nov 2026),
 *     Sensorium Technological Laboratories ($4.2M VC), Bardo Climate ($2.4M
 *     equity financing), Adviser Labs ($1.0M pre-seed).
 * - Calibrated Estimates (marked "(Est.)" in fundingStage or comments below):
 *   * Grant amounts where multi-project/internal VU Innovation Catalyst Fund
 *     allocations are not itemized per spinout (all entries except Brim
 *     Analytics' ~$3.9M ARPA-H total and Adviser Labs' ~$1.85M NSF/VU total).
 *   * Outside funding figures for private rounds whose exact dollar totals
 *     are undisclosed in public filings (CR8, SurgiTRACE, Heartvue.AI, Axon
 *     Defense Systems, Brim Analytics, iPrivacy Lab Co., Kifa Therapeutics,
 *     and SJC Bio).
 *   * CTTC disclosure IDs (VU-CTTC-*) and filing/launch months where exact
 *     private CTTC filing or incorporation dates are non-public (all launch
 *     dates reflect 2025–2026 Vanderbilt commercialization/milestone timing).
 */
export const STARTUPS: Startup[] = [
  {
    id: "nphase",
    name: "nPhase",
    category: "MedTech",
    department: "Department of Biomedical Informatics (VUMC)",
    labName: "REDCap & Clinical Research Informatics Lab",
    foundingProfessor: "Dr. Paul Harris",
    grantSource: "NIH / NCATS CTSA Program (UL1 RR024975) & NCRR",
    estimatedGrantFunding: 4800000, // Estimated cumulative CTSA/VUMC translational informatics allocation
    patentTitle:
      "REDCap Metadata-Driven Electronic Data Capture & Commercial Clinical Platform License",
    patentNumber: "VU-CTTC-REDCap-LIC", // Vanderbilt copyright & exclusive CTTC commercial license framework
    patentFilingDate: "2016-02",
    launchDate: "2026-11", // Nov 2026 $30M Series D & nPhase.ai AI-native clinical data ecosystem rollout
    launchYear: 2026,
    outsideFundingRaised: 30000000, // Publicly reported $30M Series D led by Viking Global Investors
    fundingStage: "Series D ($30M)",
    summary:
      "Commercializes Vanderbilt Health's REDCap platform via REDCap Cloud and the AI-native nPhase.ai Unified Data Management System (UDMS) and Statistical Computing Environment (SCE) for global pharmaceutical and CRO clinical trials.",
    highlights: [
      "Closed $30M Series D led by Viking Global Investors in November 2026",
      "Exclusive commercial licensee of VUMC's REDCap clinical data capture platform",
      "Unifies UDMS, EDC, and agentic AI statistical workflows for regulatory submissions",
    ],
    website: "https://www.nphase.ai",
  },
  {
    id: "cr8",
    name: "CR8",
    category: "AI",
    department: "Department of Computer Science",
    labName: "Amplify Generative AI Innovation Center",
    foundingProfessor: "Dr. Jules White",
    grantSource: "NSF CAREER (CNS-1552836) & Vanderbilt Amplify Innovation Initiative",
    estimatedGrantFunding: 650000, // Estimated combined NSF CAREER & VU Amplify center R&D support
    patentTitle:
      "AmplifyAI Multi-Model Enterprise Orchestration & MAJK Parallel Agent Execution Framework",
    patentNumber: "VU-CTTC-2025-AMP", // CTTC software & AI workflow disclosure; exact filing serial non-public
    patentFilingDate: "2024-09",
    launchDate: "2026-04", // Vanderbilt CTTC FY26 startup cohort
    launchYear: 2026,
    outsideFundingRaised: 1500000, // Estimated seed capitalization & enterprise contracts
    fundingStage: "Seed (Est.)",
    summary:
      "Enterprise generative AI spinout commercializing Vanderbilt's AmplifyAI multi-model co-pilot and the MAJK parallel agent execution system for secure, vendor-agnostic organizational workflows.",
    highlights: [
      "Featured in Vanderbilt CTTC's FY26 cohort of 15 faculty-founded startups",
      "Built on AWS Bedrock architecture ensuring enterprise data never trains external LLMs",
      "Deployed across higher education and enterprise partners including Menlo College and Mercer University",
    ],
    website: "https://www.cr8.io",
  },
  {
    id: "surgitrace",
    name: "SurgiTRACE",
    category: "MedTech",
    department: "Department of Neurological Surgery & VISE",
    labName: "Vanderbilt Institute for Surgery and Engineering (VISE)",
    foundingProfessor: "Dr. Peter J. Morone (with Dr. Jie Ying Wu)",
    grantSource: "Vanderbilt Owen Venture Lab, VISE & NIH Surgical AI Research Lineage",
    estimatedGrantFunding: 420000, // Estimated translational surgical vision & venture seed allocation
    patentTitle:
      "Multi-Modal Computer Vision Pipeline for Real-Time Surgical Instrument Tracking & Size Estimation",
    patentNumber: "VU-CTTC-2025-ST", // CTTC / VISE surgical vision disclosure; serial non-public
    patentFilingDate: "2025-02",
    launchDate: "2026-06", // Vanderbilt CTTC FY26 startup cohort
    launchYear: 2026,
    outsideFundingRaised: 550000, // Estimated pre-seed angel & Nashville health-tech investment
    fundingStage: "Pre-Seed (Est.)",
    summary:
      "Computer-vision and AI platform automating real-time tracking, classification, and verification of surgical instruments across operating rooms and sterile processing departments.",
    highlights: [
      "Part of Vanderbilt CTTC's FY26 cohort of 15 spinout startups",
      "Voted #1 venture by peers and investor panel in Vanderbilt Owen EMBA launch showcase",
      "Grounded in VUMC neurosurgery and VISE multi-modal instrument classification research",
    ],
    website: "https://cttc.co",
  },
  {
    id: "heartvue-ai",
    name: "Heartvue.AI",
    category: "MedTech",
    department: "Department of Cardiovascular Medicine (VUMC)",
    labName: "VUMC Cardiovascular Imaging & AI Lab",
    foundingProfessor: "Dr. Jeffrey M. Dendy",
    grantSource: "NIH / NHLBI Cardiac Imaging Research & Brock Family Center / CTTC",
    estimatedGrantFunding: 1250000, // Estimated NHLBI cardiac MRI research & CTTC translational support
    patentTitle:
      "Automated 2D Linear Measurement & AI-Powered Cardiac MRI Post-Processing Workflow",
    patentNumber: "VU-CTTC-2024-HV", // Joint VU/Dendy patent application; serial number kept private by CTTC
    patentFilingDate: "2024-03",
    launchDate: "2026-09", // Sept 2026 commercial rollout following FDA 510(k) K260811 clearance
    launchYear: 2026,
    outsideFundingRaised: 3200000, // Estimated seed round backed by InvestTN & regional healthcare VCs
    fundingStage: "Seed (InvestTN-Backed, Est.)",
    summary:
      "AI-powered cardiovascular imaging platform automating cardiac MRI measurements, ventricular volume quantification, and echocardiography reporting to eliminate 45–90 minute manual reads.",
    highlights: [
      "Earned FDA 510(k) clearance (K260811) in September 2026 with an authorized Predetermined Change Control Plan",
      "Backed by Tennessee's InvestTN venture fund and Vanderbilt CTTC",
      "Founder Dr. Jeffrey Dendy named VUMC 2024 Innovator of the Year",
    ],
    website: "https://www.heartvue.ai",
  },
  {
    id: "axon-defense-systems",
    name: "Axon Defense Systems",
    category: "Engineering",
    department: "Department of Civil & Environmental Engineering & Ophthalmology (VUMC)",
    labName: "Laboratory for Systems Integrity and Reliability (LASIR)",
    foundingProfessor: "Dr. Douglas Adams & Dr. Tonia Rex (Founder: Craig Kuphall)",
    grantSource:
      "U.S. Army Futures Command / DEVCOM ARL & Civil-Military Innovation Institute Pathfinder Funding",
    estimatedGrantFunding: 1400000, // Estimated DoD/Army Pathfinder & Vanderbilt ICF translational support
    patentTitle:
      "Biofidelic Instrumented Head Form (BIHF) with Precision Sensor Arrays for Blast Exposure Measurement",
    patentNumber: "US 63/751,564", // Publicly reported US Provisional Patent Application
    patentFilingDate: "2025-01",
    launchDate: "2026-10", // Vanderbilt CTTC FY26 startup cohort announced October 2026
    launchYear: 2026,
    outsideFundingRaised: 1100000, // Estimated pre-seed defense-tech capitalization
    fundingStage: "Pre-Seed (Est.)",
    summary:
      "Defense-tech spinout commercializing a 3D-printed biofidelic instrumented headform with embedded strain and pressure sensors to quantify repetitive low-level blast exposure and evaluate military PPE.",
    highlights: [
      "Featured in Vanderbilt CTTC's FY26 startup cohort announced October 2026",
      "Holds license option on US Provisional Patent 63/751,564 (BIHF sensor architecture)",
      "Validated with the 160th SOAR and Regimental Brain Protection Task Force",
    ],
    website: "https://www.axondefensesystems.com",
  },
  {
    id: "brim-analytics",
    name: "Brim Analytics",
    category: "AI",
    department: "Department of Biomedical Informatics (VUMC)",
    labName: "Fabbri Clinical Informatics & DAGCAP Lab",
    foundingProfessor: "Dr. Daniel Fabbri",
    grantSource: "ARPA-H (DAGCAP Award & Extension) & Vanderbilt Innovation Catalyst Fund",
    estimatedGrantFunding: 3900000, // Publicly reported ~$3.9M ARPA-H multi-year award ($1.9M + $2.0M extension)
    patentTitle:
      "Democratized AI-Guided Chart Abstraction Platform (DAGCAP) for Grounded EHR Extraction",
    patentNumber: "VU-CTTC-2024-DAGCAP", // VUMC/CTTC software & LLM grounding IP disclosure
    patentFilingDate: "2024-06",
    launchDate: "2025-03", // Highlighted in Vanderbilt CTTC FY25 16-startup cohort
    launchYear: 2025,
    outsideFundingRaised: 2800000, // Estimated seed capitalization & institutional SaaS contracts
    fundingStage: "Seed / ARPA-H Backed (Est.)",
    summary:
      "AI-guided medical chart abstraction platform using LLMs with human-in-the-loop evidence grounding to convert unstructured EHR clinical notes into structured research data up to 90% faster.",
    highlights: [
      "Backed by ~$3.9M in ARPA-H awards ($1.9M initial + $2.0M extension in late 2025)",
      "Deployed across 100+ IRB-approved VUMC VICTR studies and expanded to UCSF",
      "Highlighted in Vanderbilt CTTC's record 16-startup FY25 launch cohort",
    ],
    website: "https://www.brimanalytics.com",
  },
  {
    id: "adviser-labs",
    name: "Adviser Labs",
    category: "AI",
    department: "Department of Computer Science",
    labName: "Hyde Computational Physics & Cloud Systems Lab (ADVISER Project)",
    foundingProfessor: "Dr. David Hyde",
    grantSource: "NSF ($1.6M Physics-AI & CAREER Awards) & Vanderbilt Seeding Success Grant",
    estimatedGrantFunding: 1850000, // Publicly reported $1.6M NSF grant + VU Seeding Success estimate
    patentTitle:
      "ADVISER Automated Multi-Cloud CPU/GPU Orchestration & Simulation Execution Engine",
    patentNumber: "VU-CTTC-2024-ADV", // Patent-pending cloud orchestration filing per SVS profile
    patentFilingDate: "2024-08",
    launchDate: "2025-10", // Public launch & $1M pre-seed round announced late 2025
    launchYear: 2025,
    outsideFundingRaised: 1000000, // Publicly reported $1.0M pre-seed led by Drive Capital & Simplex Ventures
    fundingStage: "Pre-Seed ($1.0M)",
    summary:
      "CLI-first and web-accessible multi-cloud HPC platform enabling researchers, AI engineers, and quant teams to auto-provision CPU and GPU clusters across AWS, Azure, and GCP with one command.",
    highlights: [
      "Raised $1.0M pre-seed round backed by Drive Capital and Simplex Ventures in late 2025",
      "Emerged from Vanderbilt's NSF-funded ADVISER computational science project",
      "Adopted across AI/ML workflows, materials science, biotech, and quantitative finance",
    ],
    website: "https://www.adviser.sh",
  },
  {
    id: "iprivacy-lab",
    name: "iPrivacy Lab Co.",
    category: "AI",
    department: "Department of Computer Science",
    labName: "I-Privacy Lab",
    foundingProfessor: "Dr. Dan (Linda) Lin",
    grantSource: "National Science Foundation (NSF CyberAI SFS) & National Security Agency (NSA)",
    estimatedGrantFunding: 950000, // Estimated NSF/NSA cybersecurity & AI privacy research funding
    patentTitle:
      "Defending Files Against Ransomware (Alternate Data Streams Shell-Deception Architecture)",
    patentNumber: "PCT/US2025/014700", // Publicly reported 2025 PCT patent application
    patentFilingDate: "2025-02",
    launchDate: "2026-05", // Spun out through Vanderbilt CTTC FY26 startup cohort
    launchYear: 2026,
    outsideFundingRaised: 600000, // Estimated pre-seed cybersecurity commercialization funding
    fundingStage: "Pre-Seed (Est.)",
    summary:
      "Cybersecurity and AI data-protection spinout leveraging NTFS Alternate Data Streams to deceive crypto-ransomware into encrypting isolated decoy file shells rather than real user data.",
    highlights: [
      "Commercializing PCT/US2025/014700 ('Defending Files Against Ransomware')",
      "Peer-reviewed in IEEE Transactions on Dependable and Secure Computing (TDSC)",
      "Supported through Vanderbilt CTTC New Venture Development and NSF/NSA-backed I-Privacy Lab",
    ],
    website: "https://cttc.co",
  },
  {
    id: "kifa-therapeutics",
    name: "Kifa Therapeutics",
    category: "Biotech",
    department: "Department of Pharmacology, Biochemistry & Chemistry",
    labName: "Warren Center for Neuroscience Drug Discovery (WCNDD)",
    foundingProfessor: "Dr. Craig W. Lindsley (CEO: Dr. Christopher James)",
    grantSource: "The Michael J. Fox Foundation (MJFF LITE Consortium) & NIH Neurodegeneration Grants",
    estimatedGrantFunding: 3200000, // Estimated translational CNS kinase grant support via MJFF & NIH WCNDD
    patentTitle:
      "Inhibitors of LRRK2 (Mutant-Selective Indazole & Azaindazole CNS Kinase Compounds)",
    patentNumber: "US 2026/0232636 A1", // Publicly reported US Patent App (WO2024158745A1) filed Mar 2024
    patentFilingDate: "2024-03",
    launchDate: "2025-04", // Presented at Southeast Venture Showcase Apr 2025 & expanded ROCK2 option
    launchYear: 2025,
    outsideFundingRaised: 4500000, // Estimated seed financing for IND-enabling LRRK2/ROCK2 studies
    fundingStage: "Seed (Est.)",
    summary:
      "Precision-neurology biotech developing first-in-class, mutant-selective G2019S-LRRK2 and ROCK2 kinase inhibitors from Vanderbilt's WCNDD to halt Parkinson's disease at its genetic source.",
    highlights: [
      "Exclusive option & license with Vanderbilt CTTC covering LRRK2 and ROCK2 inhibitors",
      "Partnered with The Michael J. Fox Foundation's LITE Consortium for biomarker-guided trials",
      "Presented as a Seed-stage life sciences spinout at Vanderbilt's Southeast Venture Showcase",
    ],
    website: "https://cttc.co",
  },
  {
    id: "sensorium-tl",
    name: "Sensorium Technological Laboratories",
    category: "Engineering",
    department: "Department of Mechanical, Electrical & Computer Engineering",
    labName: "Nanophotonic Materials and Devices Laboratory",
    foundingProfessor: "Dr. Joshua D. Caldwell",
    grantSource: "Office of Naval Research (ONR) & National Science Foundation (NSF)",
    estimatedGrantFunding: 2750000, // Estimated multi-year ONR & NSF mid-IR nanophotonics grant support
    patentTitle:
      "Filterless Non-Dispersive Infrared Sensing Devices and Methods",
    patentNumber: "US 12,209,949 B2", // Publicly reported patent assigned to VU & Third Floor Materials (Sensorium TL)
    patentFilingDate: "2023-01",
    launchDate: "2025-05", // Highlighted in Vanderbilt CTTC FY25 startup cohort
    launchYear: 2025,
    outsideFundingRaised: 4200000, // Publicly reported $4.2M VC funding led by Quantonation
    fundingStage: "Seed ($4.2M)",
    summary:
      "Deep-tech nanophotonics spinout pairing machine-learning metamaterial design with Tamm phonon-polariton emitters (Tamm Sense) for filterless semiconductor gas sensing and radiative cooling.",
    highlights: [
      "Closed $4.2M venture funding with early backing from Quantonation",
      "Commercializes US 12,209,949 B2 co-assigned to Vanderbilt University",
      "Secured international development contracts including TII Abu Dhabi",
    ],
    website: "https://cttc.co",
  },
  {
    id: "sjc-bio",
    name: "SJC Bio",
    category: "Biotech",
    department: "Department of Chemical & Biomolecular Engineering and Biomedical Engineering",
    labName: "Guelcher Biomaterials Lab & Vanderbilt Center for Bone Biology",
    foundingProfessor: "Dr. Scott A. Guelcher",
    grantSource:
      "DoD / Medical Technology Enterprise Consortium (MTEC), NIH & Vanderbilt Innovation Catalyst Fund",
    estimatedGrantFunding: 2400000, // Estimated MTEC/DoD, NIH & VU ICF translational biomaterials awards
    patentTitle:
      "Nanocrystalline Hydroxyapatite / Polyurethane Hybrid Polymers and Synthesis Thereof",
    patentNumber: "US 2024/0335592 A1", // Publicly reported US patent application filed June 13, 2024
    patentFilingDate: "2024-06",
    launchDate: "2025-06", // 2025 exclusive VU license & formal launch (CTTC FY25 cohort)
    launchYear: 2025,
    outsideFundingRaised: 2500000, // Estimated strategic seed investment led by Dental Innovation Alliance
    fundingStage: "Seed (DIA-Backed, Est.)",
    summary:
      "Biomaterials spinout commercializing OsseoCem, a rapid-setting, load-bearing resorbable poly(thioketal urethane)-ceramic bone graft cement that cuts dental implant stabilization from months to minutes.",
    highlights: [
      "Finalized exclusive Vanderbilt CTTC license and company launch in 2025",
      "Secured strategic seed investment from Dental Innovation Alliance (DIA)",
      "Built on DoD/MTEC- and NIH-funded resorbable polymer-ceramic composite research",
    ],
    website: "https://www.sjcbio.com",
  },
  {
    id: "bardo-climate",
    name: "Bardo Climate",
    category: "Engineering",
    department: "Department of Chemical and Biomolecular Engineering",
    labName: "Pintauro Electrochemical Membrane Laboratory",
    foundingProfessor: "Dr. Peter N. Pintauro",
    grantSource: "U.S. Department of Energy (DOE), ARPA-E & National Science Foundation (NSF)",
    estimatedGrantFunding: 2600000, // Estimated DOE/ARPA-E/NSF electrochemical membrane research lineage
    patentTitle:
      "Nanofiber-Based Bipolar Membranes, Fabricating Methods and Applications of Same",
    patentNumber: "US 11,011,756 B2", // Publicly reported US Patent assigned to Vanderbilt University
    patentFilingDate: "2017-05",
    launchDate: "2025-04", // Highlighted in Vanderbilt CTTC FY25 scale-up & startup cohort
    launchYear: 2025,
    outsideFundingRaised: 2400000, // Publicly reported ~$2.4M equity financing via SEC Form D
    fundingStage: "Seed ($2.4M)",
    summary:
      "Clean-tech spinout scaling electrospun 3D-junction bipolar membranes (10x current density without delamination) to slash energy costs for CO2 capture, lithium refining, and industrial electrodialysis.",
    highlights: [
      "Raised ~$2.4M in early equity financing to scale manufacturing through 2025",
      "Commercializes Vanderbilt's patented 3D-junction nanofiber bipolar membranes (US 11,011,756 B2)",
      "Highlighted in Vanderbilt CTTC's FY25 startup launch cohort",
    ],
    website: "https://www.bardoclimate.com",
  },
];
