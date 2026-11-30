// ---------------------------------------------------------------------------
// All portfolio copy lives here. Edit this file to update site content —
// you shouldn't need to touch component code for text/data changes.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Ravichandran R',
  role: 'Backend Microservices Developer',
  location: 'Chennai, Tamil Nadu, India',
  tagline: 'Building scalable backend solutions with Java, Spring Boot & Microservices.',
  heroBlurb:
    'Backend developer with 2+ years of experience building enterprise banking applications, developing 30+ REST APIs, integrating enterprise systems, and supporting production applications.',
  email: 'ravichandranramathas@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ravichandran-r-831646206',
  github: 'https://github.com/ravichandranramathas',
  twitter: 'https://x.com/RaviChan239',
  whatsapp: 'https://wa.me/919360511588?text=' + encodeURIComponent('Hi Ravi, I came across your portfolio and would like to connect.'),
  resumeUrl: '/RAVICHANDRAN_R.pdf',
}

export const about = {
  body: `I'm a backend-focused engineer working across Java 8, Spring Boot, and microservices to build REST APIs that hold up under enterprise load. My day-to-day spans Kafka-driven processing, PostgreSQL-backed services, and integrations with enterprise systems — plus the testing (JUnit/Mockito) and GitLab CI/CD pipelines that keep releases reliable. Currently building backend microservices for SBI YONO 2.0 through Tata Consultancy Services, and supporting what I ship well past go-live.`,
}

export type Project = {
  name: string
  tag: string
  summary: string
  tech: string[]
  details?: string[]
}

export const experience = {
  company: 'Tata Consultancy Services',
  role: 'Backend Microservices Developer',
  period: 'Aug 2024 — Present',
  location: 'Chennai, India',
  program: 'SBI YONO 2.0 — Payments Track',
  programSummary:
    'Working on backend microservices for multiple banking journeys within SBI YONO 2.0, with 30+ REST APIs developed across payment, funding, cardless cash and loan closure capabilities.',
  projects: [
    {
      name: 'YONO Cash',
      tag: 'Cardless Cash',
      summary: 'Backend development for cardless cash withdrawal and deposit capabilities through YONO.',
      tech: ['Java', 'Spring Boot', 'Microservices', 'REST APIs'],
      details: [
        'Withdrawal and deposit flows without a physical card',
        'Built for high-availability banking journeys',
      ],
    },
    {
      name: 'Funding ePay',
      tag: 'Payment Gateway Integration',
      summary: 'Backend integration supporting account funding through other bank accounts using a payment gateway.',
      tech: ['Java', 'Spring Boot', 'REST APIs', 'Integration'],
      details: ['Cross-bank funding via payment gateway', 'Enterprise system integration'],
    },
    {
      name: 'Common Funding Module',
      tag: 'Shared Platform Capability',
      summary: 'Developed backend capabilities for a unified and reusable funding experience across multiple YONO journeys.',
      tech: ['Java', 'Spring Boot', 'Microservices', 'REST APIs'],
      details: ['Reusable across multiple journeys', 'Reduces duplicate funding logic platform-wide'],
    },
    {
      name: 'Secured Loan Closure',
      tag: 'Maker-Checker Workflow',
      summary: 'Backend development for a Maker-Checker based secured loan closure journey through the YONO Branch Portal.',
      tech: ['Java', 'Spring Boot', 'Microservices', 'REST APIs'],
      details: ['Maker-checker approval workflow', 'Branch portal facing'],
      products: ['Home Loan', 'Agri Loan', 'SME Loan', 'Auto Loan', 'Loan Against Deposits'],
    },
  ] as (Project & { products?: string[] })[],
}

export const contributions = [
  { label: '30+ REST APIs', note: 'Designed and shipped across payments and lending journeys' },
  { label: 'Microservices Development', note: 'Independently deployable services on a shared platform' },
  { label: 'Enterprise Integrations', note: 'Connecting core banking to external systems' },
  { label: 'Kafka-based Processing', note: 'Event-driven flows for async banking operations' },
  { label: 'Unit Testing', note: 'JUnit & Mockito coverage on every service' },
  { label: 'CI/CD Deployment', note: 'GitLab pipelines from commit to release' },
  { label: 'L2 Production Support', note: 'Post go-live stability for live banking journeys' },
  { label: 'Document Generation', note: 'Statement and report generation for banking flows' },
]

export const techStack = {
  Backend: ['Java 8', 'Spring Boot', 'Microservices', 'REST APIs', 'Techbone Framework', 'Hibernate / JPA', 'Node.js', 'Python'],
  'Messaging & Integration': ['Kafka', 'CCS', 'EIS', 'PRM', 'eMudhra'],
  'Database & Cache': ['PostgreSQL', 'GemFire', 'JVM Cache'],
  Testing: ['JUnit', 'Mockito', 'Swagger / OpenAPI', 'API Simulator'],
  DevOps: ['Git', 'GitLab', 'CI/CD', 'OpenShift', 'JFrog'],
  'Reporting & Monitoring': ['JasperReports', 'Apache PDFBox', 'OpenSearch', 'Grafana'],
  'Data & Visualization': ['Tableau', 'Informatica PowerCenter'],
}

export const secondaryExposure = ['JISA', 'Liferay CMS', 'Appnomics', 'Jile', 'CMF (AI Tool)']

export const production = {
  note: 'Supported applications after successful Go-Live and provided L2 production support for YONO Cash and Foreign Outward Remittance.',
  pipeline: ['GitLab', 'CI/CD', 'Release', 'Production', 'L2 Support'],
  stages: ['DEV', 'SIT', 'DAST', 'UAT', 'PT', 'PRE-PROD', 'PROD'],
}

export const codeQuality = ['Code Reviews', 'SonarQube', 'Fortify SAST', 'DAST', 'FI Review', 'ENTA Review', 'TAT Review', 'SGAB Review']

export type AcademicProject = {
  name: string
  summary: string
  venues?: string[]
  url?: string
}

export const academicProjects: AcademicProject[] = [
  {
    name: 'Agriculture Field Monitoring & Motor Control System',
    summary:
      'IoT-based smart agriculture project combining field monitoring, motor control, rain detection and machine learning for smart irrigation.',
    venues: ['IEEE Xplore', 'Google Scholar', 'Scopus'],
    url: 'https://ieeexplore.ieee.org/abstract/document/10550278',
  },
  {
    name: 'IoT-Based Smart Parking System',
    summary:
      'IoT-enabled parking management system designed to monitor parking-slot availability and improve parking efficiency.',
  },
]

export const certifications = [
  { name: 'Microsoft Certified: Azure Developer Associate', year: '2026' },
  { name: 'Salesforce Certified Platform Administrator', year: '2023' },
]

export const trailheadUrl = 'https://www.salesforce.com/trailblazer/rsec20206'

export const education = {
  degree: 'Bachelor of Engineering — Electronics & Communication Engineering',
  school: 'Sri Sairam Engineering College, Chennai',
  detail: '90.5% · 2024',
}

export const interests = [
  'Backend Development',
  'Microservices',
  'Enterprise Systems',
  'API Design',
  'Cloud & DevOps',
  'Distributed Systems',
]

export const languages = [
  { name: 'English', level: 'Full Professional Proficiency' },
  { name: 'Tamil', level: 'Native or Bilingual Proficiency' },
  { name: 'Hindi', level: 'Limited Working Proficiency' },
]

export const internships = [
  'Completed the one-month Internship program on Embedded Systems conducted by IETE Chennai centre',
  'Completed Virtual Internship on Salesforce Admin role conducted by SmartInternz',
]
