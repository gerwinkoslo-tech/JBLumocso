import { Project, Experience, Education, Certification, Service } from "../types";

export const PersonalDetails = {
  name: "Jeremie B. Lumocso",
  title: "Virtual Assistant & Administrative Specialist",
  subTitle: "Bridging Process Administration with Operations & Logistics",
  email: "jeremielumocso@gmail.com",
  phone: "+63 985 834 4342",
  address: "Caballes Street, Guadalupe, Cebu City, Philippines",
  avatarUrl: "https://6a158b4e8f0ae823b4b44305.imgix.net/Media.jpg?w=1060&h=1215&rect=0,130,1060,1215&auto=format&fit=crop", // placeholder photo representing professional male avatar
  languages: ["English", "Filipino (Tagalog)", "Cebuano"],
  availability: "Immediately available for full-time & contract work",
  personalInfo: {
    age: "26",
    height: "5'5\"",
    weight: "75 kg",
    civilStatus: "Single",
    nationality: "Filipino",
    religion: "Mormon"
  },
  summary: "A dedicated and meticulous professional combining comprehensive administrative expertise, customer service excellence, and smart logistics planning skills to support enterprise and small business operations. Committed to upholding absolute efficiency, document accuracy, and operational data optimization."
};

export const Experiences: Experience[] = [
  {
    role: "Administrative Assistant",
    company: "Department of Social Welfare and Development (DSWD) Region 7",
    location: "Cebu City, Philippines",
    period: "March 2025 – September 2025",
    details: [
      "Assisted in comprehensive administrative and clerical operations, including strict filing systems, formal report documentation, and heavy database encoding.",
      "Conducted detailed data research and structured compilations to directly support regional social service programs and projects.",
      "Optimized document production pipeline using Microsoft Word and Excel to accelerate communication turnarounds with partner agencies.",
      "Rendered logistical and office support to ensure smooth, incident-free day-to-day operations inside a high-volume public department."
    ]
  },
  {
    role: "Virtual Assistant / Administrative Support",
    company: "Freelance & Remote Client Operations",
    location: "Remote",
    period: "May 2023 – December 2024",
    details: [
      "Provided high-touch administrative support to global clients, overseeing active calendars, inbox management, and deep file indexing.",
      "Managed critical calendar appointments, board meetings, and product events using Google Calendar and MS Outlook to eliminate scheduling overlaps.",
      "Oversaw daily professional email correspondence on behalf of executive leaders, ensuring structured and polite follow-ups.",
      "Executed high-speed, 100% accurate data entry across active client spreadsheets and customized SQL/Airtable data systems.",
      "Performed thorough market and competitive business research, compiling formatted briefing sheets for client strategy groups.",
      "Managed active customer relations across email, chat, and voice channels, maintaining a 98.7% satisfaction rating."
    ]
  },
  {
    role: "Service Crew",
    company: "Mang Inasal Restaurant",
    location: "SM Cebu, Philippines",
    period: "June 2019 – December 2019",
    details: [
      "Provided welcoming, prompt customer service in a high-volume venue, managing orders and delivering an engaging dining experience.",
      "Maintained strict visual cleanliness and health-code compliant organization in active guest-facing and food preparation areas.",
      "Handled rapid point-of-sale (POS) terminal transactions, credit processing, and daily cash reconciliations with zero-balance errors.",
      "Collaborated heavily with quick-service crew mates to optimize order preparation times during intense peak-hour rushes."
    ]
  }
];

export const Educations: Education[] = [
  {
    degree: "Bachelor of Secondary Education",
    field: "Major in Science",
    institution: "Cebu Normal University",
    location: "Cebu City, Philippines",
    period: "2021 – 2025"
  },
  {
    degree: "Senior High School Graduate",
    field: "Information Communication Technology (ICT) | TechVoc",
    institution: "Sta. Ana National High School",
    location: "Davao City, Philippines",
    period: "2016 – 2018"
  }
];

export const Certifications: Certification[] = [
  {
    title: "Web Development Masterclass",
    provider: "You Accel Career & Learning Network",
    completedDate: "November 23, 2024",
    verificationCode: "58120072-YA"
  },
  {
    title: "Introduction to Domain Names and Web Hosting",
    provider: "You Accel Career & Learning Network",
    completedDate: "February 2, 2025",
    verificationCode: "16047626-YA"
  },
  {
    title: "Learn HTML - For Beginners",
    provider: "You Accel Career & Learning Network",
    completedDate: "March 6, 2025",
    verificationCode: "40760441-YA"
  }
];

export const CoreSkills = [
  { name: "Administrative Support", level: 95 },
  { name: "Data Entry & Excel Sheets", level: 98 },
  { name: "Google Workspace & Office Admin", level: 95 },
  { name: "Web Hosting & DNS Config", level: 85 },
  { name: "HTML5 / CSS3 Layouts", level: 90 },
  { name: "Customer Support & Chat Ops", level: 92 },
  { name: "Document Styling & Formatting", level: 94 },
  { name: "Market & Online Research", level: 88 }
];

export const Projects: Project[] = [
  {
    id: "admin-flow",
    title: "AdminFlow System Suite",
    category: "Administrative Tool",
    description: "An automated data cleaning, directory formatting, and report compiler built using React and Tailwind CSS. It takes client contact raw entries, strips syntax errors, and structured-compiles them into clean, uploadable CSV and JSON streams, increasing administrative data prep speeds by 300%.",
    tags: ["React", "Tailwind CSS", "Local Storage", "CSV Engine"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    impact: "Boosts database formatting operations and reduces human entry errata by 99.4%.",
    demoUrl: "#calculator"
  },
  {
    id: "optima-scheduler",
    title: "Optima Meeting Facilitator",
    category: "Virtual Assistant Tool",
    description: "A front-end mockup showing a premium executive booking screen featuring interactive availability charts, auto timezone shifting, and template email drafting scripts for instant administrative confirmation.",
    tags: ["HTML5", "CSS3", "JavaScript", "Google Workspace Sync Concept"],
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=800&auto=format&fit=crop",
    impact: "Saves client scheduling time by automating back-and-forth coordinate mailers.",
    demoUrl: "#calculator"
  },
  {
    id: "dswd-records-mock",
    title: "DSWD Case File Register",
    category: "Government Work Simulator",
    description: "A fast, privacy-focused client lookup, demographic compiler, and reporting dashboard mock-up. Demonstrates quick search filters, pagination, entry statistics widgets, and file export protocols optimized for local high-volume processing.",
    tags: ["React", "Lucide Icons", "Mock Filtering", "Responsive UX"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    impact: "Showcases administrative speed, search indexing, and deep filing layouts.",
    demoUrl: "#calculator"
  }
];

export const Services: Service[] = [
  {
    id: "va-support",
    title: "Virtual Assistance & Office Management",
    description: "Full-scale administrative, bookkeeping coordination, and leadership-level support to keep daily goals simple, structured, and on schedule.",
    bulletPoints: [
      "Rigorous calendar coordination & event tracking across multiple timezones",
      "Executive inbox clearance, email filtering, and customer support channels",
      "Comprehensive cloud organization (Google Drive, Dropbox, MS OneDrive)"
    ],
    iconName: "CalendarRange"
  },
  {
    id: "data-processing",
    title: "Data Entry, Formatting & Microsoft Excel",
    description: "Surgical precision database entries, data cleaning spreadsheets, and advanced summaries formatted for client evaluation.",
    bulletPoints: [
      "Automated sheet templates, cleaning raw inputs, formatting corporate reports",
      "Fast documentation encoding from handwritten notes, transcripts, or scans",
      "Reliable lookup tables, charts development, and routine status compile updates"
    ],
    iconName: "Table"
  },
  {
    id: "web-dev",
    title: "Web Hosting Setup & Front-End Support",
    description: "Leveraging recent HTML/Web Dev certifications to launch static sites, register custom domains, and configure fast server hosting.",
    bulletPoints: [
      "Domain registrations, DNS mapping, record management (A, CNAME, MX)",
      "Polished, responsive landing page design using clean HTML5 & utility CSS",
      "Basic Shopify, WordPress, or Webflow layout repairs and copy adjustments"
    ],
    iconName: "Globe"
  },
  {
    id: "customer-comm",
    title: "Customer Support & Lead Engagement",
    description: "Exceptional verbal and written correspondence across email, online comments, live chat desks, and professional calls.",
    bulletPoints: [
      "24/7 client ticket resolution, onboarding support, and satisfaction audits",
      "Inbound inquiry screen and direct pipeline updates to executive leads",
      "Multi-channel client-first approach with outstanding English and regional languages"
    ],
    iconName: "MessageCircleHeart"
  }
];
