import { CaseStudy, Img } from '../types';

import billerqCable from '../Assets/BillerQ-CableTV_CRM.webp';
import billerqWater from '../Assets/BillerQ-WaterCRM.webp';
import billerqLite from '../Assets/billerq-lite.jpg';
import essar from '../Assets/ESSAR.webp';
import essarSite from '../Assets/essar-website.jpg';
import essarSiteSections from '../Assets/essar-website-sections.jpg';
import rks from '../Assets/RKS.webp';
import secondVahan from '../Assets/2ndvahan.webp';
import secondVahanSite from '../Assets/2ndvahan-website.jpg';
import secondVahanSiteSections from '../Assets/2ndvahan-website-sections.jpg';
import samaroCover from '../Assets/samaro-web-ui.jpg';
import samaro1 from '../Assets/samaro-ui-1.jpg';
import samaro2 from '../Assets/samaro-ui-2.jpg';
import quadleoCover from '../Assets/quadleo-web-ui.jpg';
import kfcaCover from '../Assets/kfca-awards.jpg';
import kfca1 from '../Assets/kfca-ui-1.jpg';
import kfca2 from '../Assets/kfca-ui-2.jpg';
import gamecoreCover from '../Assets/gamecore.webp';
import gamecore1 from '../Assets/gamecoe-img1.jpg';
import gamecore2 from '../Assets/gamecoe-img2.jpg';
import dopackCover from '../Assets/dopack.webp';
import dopack1 from '../Assets/DoPack-img1.webp';
import dopack2 from '../Assets/DoPack-img2.webp';
import edusparkCover from '../Assets/eduspark.webp';
import eduspark1 from '../Assets/eduspark-folio-img1.webp';
import eduspark2 from '../Assets/eduspark-folio-img2.jpg';

/**
 * PROJECT YEARS — CONFIRM BEFORE DEPLOYING.
 * Only KFCA (2026) and BillerQ (ongoing since Mar 2024) are certain.
 * The rest are estimates from file dates and mockup dates. Correct them here.
 */
const YEARS = {
  billerq: '2024 – present',
  essar: '2024 – 25',
  rks: '2024 – 25',
  secondVahan: '2025',
  samaro: '2026',
  quadleo: '2026',
  kfca: '2026',
  gamecore: '2025',
  dopack: '2025',
  eduspark: '2025',
};

const img = (src: string, alt: string, width: number, height: number, caption?: string): Img => ({
  src, alt, width, height, caption,
});

const SOLE = 'Sole UI/UX designer';
const QUADLEO_TEAM = 'Sole designer, working with Quadleo’s React and Flutter developers';

export const BILLERQ: CaseStudy = {
  slug: 'billerq-crm',
  kind: 'professional',
  title: 'BillerQ CRM',
  client: 'Quadleo Techno Solutions',
  what: 'Multi-industry service CRM',
  summary:
    'Service businesses — cable TV operators, water purifier dealers and field-service companies — need one place to run customers, billing, quotations and field staff.',
  contribution:
    'I designed the web dashboards for each industry and four role-based mobile apps: Admin, Technician, Customer and BillerQ Lite.',
  result: 'Live on web, Google Play and the App Store, used by 100+ users.',
  year: YEARS.billerq,
  platforms: ['Web', 'Android', 'iOS'],
  role: SOLE,
  team: QUADLEO_TEAM,
  users: '100+',
  status: 'Live',
  tags: ['CRM & dashboards', 'Mobile apps'],
  cover: img(
    billerqCable, 'BillerQ cable TV dashboard on a laptop and the BillerQ mobile app, designed by Abhijith AK', 2752, 1536,
    'Cable TV vertical — the operator’s web dashboard (collections, service requests, payments) next to the mobile app.',
  ),
  gallery: [
    img(
      billerqWater, 'BillerQ water purifier admin dashboard and mobile app, designed by Abhijith AK', 2752, 1536,
      'Water purifier vertical — the admin dashboard tracks service requests, payment collections and technician work; the mobile app gives the same overview on the move.',
    ),
  ],
  problem:
    'Each industry BillerQ serves runs on the same basics — customers, subscriptions or contracts, billing, complaints and field staff — but tracks them differently. Users range from office admins handling hundreds of customers to technicians in the field and customers paying a bill. The product had to cover all of them without becoming a maze of features, and stay simple for people who are not technical.',
  audience: [
    { name: 'Business owners & admins', need: 'See collections, pending dues, service requests and staff at a glance; manage customers and quotations.' },
    { name: 'Technicians & agents', need: 'Get assigned jobs, find the customer, update the job and collect payments quickly — often one-handed, outdoors.' },
    { name: 'Customers', need: 'Check subscriptions, pay bills and raise complaints without calling the office.' },
    { name: 'Small service businesses', need: 'A lighter billing app (BillerQ Lite) without the full CRM.' },
  ],
  myRole:
    'I am the only designer on BillerQ. I own the experience end to end: flows and wireframes, the Figma UI and component library, prototypes, and design QA with the developers. For web dashboards I also build front-end screens with an AI-assisted workflow (Claude, Antigravity; HTML/CSS/JavaScript, React, Tailwind).',
  process: [
    { title: 'Map each industry', text: 'Mapped billing, service and complaint lifecycles for each vertical with the team, and listed what was shared and what was industry-specific.' },
    { title: 'Flows & wireframes', text: 'Defined role-based flows for admins, technicians and customers before visual design — payments, complaints, quotations, job assignment.' },
    { title: 'Figma UI & components', text: 'Designed the dashboards and apps on one shared set of components so new industries reuse the same patterns.' },
    { title: 'Prototype, then build', text: 'Built clickable and AI-assisted working prototypes to check flows early, then front-end screens for the web dashboards.' },
  ],
  decisions: [
    {
      title: 'One product, a dashboard per industry',
      reason: 'A cable TV operator and a water purifier dealer track different numbers. A shared core with a dashboard per industry keeps one codebase and one component set, while each business only sees what matters to it.',
    },
    {
      title: 'Dense web for admins, simple mobile for the field',
      reason: 'Admins scan a lot of data at a desk, so the web dashboard is high-density and scannable. Technicians work outdoors with one hand, so their app uses large tap targets, high contrast and short task flows.',
    },
    {
      title: 'Status first, everywhere',
      reason: 'Most questions are “is it paid?” or “is it done?”. Clear Paid / Pending / Overdue and job-status tags appear on lists, cards and detail screens so nobody has to open a record to find out.',
    },
  ],
  system:
    'A Figma component library — colours, type scale, form controls, tables, status tags, cards and navigation — shared by the industry dashboards and all four apps, with empty, loading and error states defined for key screens.',
  testing:
    'Interactive prototypes for the key flows (payments, complaints, job assignment, invoicing) were reviewed with the team and refined before development. For BillerQ Lite I checked screen readability in bright outdoor conditions, where it is actually used.',
  outcome:
    'BillerQ is live at billerq.com, on Google Play and on the App Store, and is used by 100+ users across the web app and four mobile apps. It is Quadleo’s main product and still in active development, with me as its designer.',
  improve:
    'Measure task times — creating a quotation, closing a service job — before and after each redesign, so future changes can be backed by numbers rather than feedback alone. I would also document the component library as design tokens shared directly with the developers.',
  links: [
    { label: 'billerq.com', href: 'https://billerq.com', kind: 'web' },
    { label: 'BillerQ apps on Google Play', href: 'https://play.google.com/store/apps/details?id=com.quadleo.billerq', kind: 'android' },
  ],
  verticals: [
    { name: 'Cable TV & broadband', text: 'Subscriber management, recurring billing and payments, a complaints flow, and an agent app for collections and service requests.' },
    { name: 'Water purifier sales & service', text: 'Product sales, annual maintenance contracts (AMC), recurring billing and live technician dispatch.' },
    { name: 'Waste & general field service', text: 'Service requests, task assignment, schedules and live staff tracking on the same core.' },
  ],
  features: [
    { name: 'Industry logins & dashboards', text: 'Each industry signs in to its own dashboard with the numbers it cares about.' },
    { name: 'Quotation management', text: 'Create, send and track quotations and turn them into jobs or invoices.' },
    { name: 'Live staff tracking', text: 'See where field staff are and what each person is working on.' },
    { name: 'Project management', text: 'Plan and follow multi-step service work from request to completion.' },
  ],
  apps: [
    { name: 'Admin app', text: 'A mobile control panel for services, customers and technicians.' },
    { name: 'Technician app', text: 'Assigned jobs, service tracking and customer updates in the field.' },
    { name: 'Customer app', text: 'Subscriptions, bill payments and complaints in one place.' },
    { name: 'BillerQ Lite', text: 'A lightweight billing app for small service businesses.' },
  ],
  spotlight: {
    eyebrow: 'Inside BillerQ',
    title: 'BillerQ Lite',
    text: 'BillerQ Lite cuts the CRM down to what a small service business uses every day: recurring billing, customer records, payment tracking and invoices in a single mobile workflow. I designed it around a short invoice flow, clear Paid / Pending / Overdue tags, sharing invoices over WhatsApp or SMS, and large tap targets for use on the go.',
    image: img(
      billerqLite, 'BillerQ Lite onboarding and home screens, designed by Abhijith AK', 1920, 1280,
      'Business setup and the home screen with revenue, renewals and deliveries. Figures shown are sample data.',
    ),
  },
};

export const PROFESSIONAL_WORK: CaseStudy[] = [
  BILLERQ,
  {
    slug: 'essar-healthcare-hr',
    kind: 'professional',
    title: 'ESSAR Healthcare HR',
    client: 'ESSAR Health Care',
    what: 'Healthcare staffing & recruitment platform',
    summary:
      'A healthcare staffing agency in Ireland needed one system to match hospital staffing needs with qualified professionals — and to run recruitment, attendance, timesheets and invoicing.',
    contribution:
      'I designed the admin web app and the professionals’ mobile app, and designed and developed the essarhealthcare.ie website.',
    result: 'Live: admin web app, professionals’ mobile app and essarhealthcare.ie.',
    year: YEARS.essar,
    platforms: ['Web', 'Mobile app', 'Website'],
    role: SOLE,
    team: QUADLEO_TEAM,
    status: 'Live',
    tags: ['CRM & dashboards', 'Mobile apps', 'Websites'],
    cover: img(
      essar, 'ESSAR Healthcare HR admin dashboard and professionals’ mobile app, designed by Abhijith AK', 2752, 1536,
      'Admin dashboard with today’s shifts and timesheet submissions; the mobile app shows available shifts to healthcare professionals.',
    ),
    gallery: [],
    problem:
      'Staffing agencies juggle hospitals’ manpower requests, candidates’ documents, shift attendance, timesheet approval and invoicing — usually across spreadsheets and phone calls. Mistakes in attendance or documents become payroll and compliance problems.',
    audience: [
      { name: 'Agency admins', need: 'Post jobs, review applications, verify documents, approve timesheets and raise invoices.' },
      { name: 'Hospitals', need: 'Request staff and see who is assigned.' },
      { name: 'Healthcare professionals', need: 'Find and apply for jobs, mark attendance and submit timesheets from their phone.' },
      { name: 'Website visitors', need: 'Nurses and carers looking for work, and nursing homes, hospitals and clinics looking for staff.' },
    ],
    myRole:
      'Sole designer: role-based flows, wireframes, high-fidelity UI for the admin web app and professionals’ mobile app, interactive prototypes and developer handoff. I also designed and developed the public website, essarhealthcare.ie.',
    process: [
      { title: 'Research & workflow definition', text: 'Studied the staffing process, user roles and compliance needs to define flows for recruitment, job assignment, attendance and invoicing.' },
      { title: 'Wireframes & prototypes', text: 'Wireframed both apps, then built interactive prototypes for the key workflows.' },
      { title: 'High-fidelity UI & handoff', text: 'Designed the final UI on a reusable component set and handed it over with developer-ready assets.' },
    ],
    decisions: [
      { title: 'Role-based access from the start', reason: 'Admins, hospitals and professionals need very different screens. Designing per role keeps each person’s view short and protects sensitive staff data.' },
      { title: 'Step-by-step compliance flows', reason: 'Document verification and timesheet approval are where errors cost money, so they are broken into clear steps with status at each stage.' },
      { title: 'Mobile-first for professionals', reason: 'Nurses and other staff are on shift, not at a desk. Applying, attendance and timesheets are designed as short phone flows.' },
    ],
    spotlight: {
      eyebrow: 'Inside ESSAR',
      title: 'The essarhealthcare.ie website',
      text: 'I designed and developed essarhealthcare.ie, the agency’s public website. It speaks to two audiences at once: healthcare professionals looking for permanent jobs, agency shifts and training, and organisations — nursing homes, rehabilitation facilities, hospitals and clinics — looking for staff. The home page gives each audience its own path (Explore job opportunities, Find healthcare staff, Join with us), followed by services, live job openings and e-learning, with employee login and online payment one tap away. It is fully responsive, so nurses on shift can browse jobs from their phone.',
      image: img(
        essarSite, 'essarhealthcare.ie website home page on desktop and mobile, designed and developed by Abhijith AK', 2400, 1500,
        'Home page on desktop and mobile — separate calls to action for job seekers and for organisations hiring staff.',
      ),
      more: [
        img(
          essarSiteSections, 'essarhealthcare.ie website audience paths and services sections', 2400, 1500,
          'Two paths — “Find your next role” for professionals and “Hire qualified staff” for organisations — and the services section.',
        ),
      ],
    },
    system: 'A shared component set — tables, filters, status badges, forms and cards — used across the admin web app and the mobile app, with the website built on the same navy-and-gold brand.',
    testing: 'Interactive prototypes of the main workflows were reviewed and refined for clarity before development.',
    outcome: 'Live for ESSAR Health Care: the admin web app, the mobile app for healthcare professionals, and the public website at essarhealthcare.ie.',
    improve: 'Run short usability sessions with agency admins on timesheet approval — the highest-volume task — and track how long approvals take.',
    links: [{ label: 'essarhealthcare.ie', href: 'https://essarhealthcare.ie/', kind: 'web' }],
  },
  {
    slug: 'rks-waste-management',
    kind: 'professional',
    title: 'RKS Waste Management',
    client: 'RKS',
    what: 'Waste-collection operations platform',
    summary:
      'A waste-collection service needed to connect admins, customers, field agents and drivers so requests, assignments and pickups stop getting lost between them.',
    contribution:
      'I designed four connected apps: the admin web app, plus customer, agent and driver mobile apps.',
    result: 'Live: admin web app plus customer, agent and driver apps.',
    year: YEARS.rks,
    platforms: ['Web', 'Mobile apps ×3'],
    role: SOLE,
    team: QUADLEO_TEAM,
    status: 'Live',
    tags: ['CRM & dashboards', 'Mobile apps'],
    cover: img(
      rks, 'RKS Waste Management admin dashboard and mobile app, designed by Abhijith AK', 2752, 1536,
      'Admin web dashboard for monitoring operations, with the mobile app alongside.',
    ),
    gallery: [],
    problem:
      'Waste collection is time-sensitive and involves four groups who rarely see the same information: admins planning routes, customers waiting for a pickup, agents coordinating requests and drivers on the road.',
    audience: [
      { name: 'Admins', need: 'Monitor operations, assign tasks and manage data.' },
      { name: 'Customers', need: 'Request a collection and track its status.' },
      { name: 'Field agents', need: 'Coordinate and resolve customer requests.' },
      { name: 'Drivers', need: 'See pickup schedules, navigate and send real-time updates.' },
    ],
    myRole:
      'Sole designer for all four apps: role-based flows, wireframes, high-fidelity UI, interactive prototypes and handoff.',
    process: [
      { title: 'Research & workflow mapping', text: 'Mapped service requests, task assignment, collection schedules and real-time updates across all four roles.' },
      { title: 'Wireframes & prototypes', text: 'Wireframed each app and prototyped the hand-offs between them — request, assign, collect, confirm.' },
      { title: 'UI & optimisation', text: 'Refined the high-fidelity UI for quick task completion and consistent patterns across web and mobile.' },
    ],
    decisions: [
      { title: 'One status language across four apps', reason: 'A pickup moves through every app. Using the same statuses and colours everywhere means a customer, an agent and a driver all describe it the same way.' },
      { title: 'Driver app built around today’s schedule', reason: 'Drivers need the next pickup and directions, not menus. The schedule and navigation are the first screen.' },
      { title: 'Accessible, high-contrast mobile UI', reason: 'The apps are used outdoors by people with very different levels of tech comfort, so contrast, text size and tap targets came first.' },
    ],
    system: 'One component library shared by the admin web app and the three mobile apps, with role-specific screens built on it.',
    testing: 'Interactive prototypes for the main flows were reviewed and refined for clarity before development.',
    outcome: 'Live for RKS as a connected four-app suite: admin web app, customer app, agent app and driver app.',
    improve: 'Field-test the driver app on real routes and measure missed or late pickups before and after release.',
    links: [],
  },
  {
    slug: '2nd-vahan',
    kind: 'professional',
    title: '2nd Vahan',
    client: '2nd Vahan',
    what: 'Used-vehicle selling platform',
    summary:
      'A used-vehicle business needed one system for listings, inspections, approvals and sales — and an easy, trustworthy way for buyers to browse.',
    contribution:
      'I designed the admin web app and the staff and customer mobile apps, and designed and developed the 2ndvahan.com website.',
    result: 'Live at 2ndvahan.com, with the staff app on Google Play.',
    year: YEARS.secondVahan,
    platforms: ['Web', 'Website', 'Android'],
    role: SOLE,
    team: QUADLEO_TEAM,
    status: 'Live',
    tags: ['CRM & dashboards', 'Mobile apps', 'Websites'],
    cover: img(
      secondVahan, '2nd Vahan used-vehicle platform on laptop and mobile, designed by Abhijith AK', 2752, 1536,
      'The 2nd Vahan platform across web and mobile.',
    ),
    gallery: [],
    problem:
      'Selling used vehicles means inspections, approvals, pricing and dealer coordination behind the scenes, while buyers need clear, trustworthy vehicle information up front. Both had to work across web and mobile.',
    audience: [
      { name: 'Admins', need: 'Manage listings, users and transactions.' },
      { name: 'Staff', need: 'Inspect vehicles, approve listings and support sales from their phone.' },
      { name: 'Customers', need: 'Browse vehicles and contact dealerships with confidence.' },
      { name: 'Dealers visiting 2ndvahan.com', need: 'Understand what the software does, why it fits their business, and sign up or log in.' },
    ],
    myRole:
      'Sole designer: UX research, role-based flows, wireframes, prototypes, usability testing and high-fidelity UI for every platform; worked with developers on responsive, accessible components. I also designed and developed the 2ndvahan.com website.',
    process: [
      { title: 'UX research & flows', text: 'Studied dealership workflows and business rules to define journeys for listing, inspection, approval and enquiries.' },
      { title: 'Wireframes & prototypes', text: 'Wireframed all four surfaces and prototyped key workflows.' },
      { title: 'Testing & collaboration', text: 'Tested usability of the prototypes and worked with developers to build responsive, accessible components.' },
    ],
    decisions: [
      { title: 'Inspection as a guided checklist', reason: 'Staff inspect vehicles on site. A step-by-step checklist on mobile keeps reports complete and consistent.' },
      { title: 'Vehicle details structured for trust', reason: 'Buyers decide on facts. Key specs, condition and price are shown in a fixed order on every listing so vehicles are easy to compare.' },
      { title: 'Same data model on every platform', reason: 'A listing created by staff must look the same on the admin app and the customer app, so both share the same fields and states.' },
    ],
    spotlight: {
      eyebrow: 'Inside 2nd Vahan',
      title: 'The 2ndvahan.com website',
      text: 'I also designed and developed 2ndvahan.com, the website that sells the platform to used-vehicle dealers, resellers, brokers and showrooms in India. It leads with one clear promise — sell used vehicles faster — and two actions, Get Started and Dealer login, then walks visitors through the business from yard to sale to handover, why dealers switch, the features and the apps. The dark, yellow-accented style matches the 2nd Vahan brand, and every section works on a phone as well as on desktop.',
      image: img(
        secondVahanSite, '2ndvahan.com website home page on desktop and mobile, designed and developed by Abhijith AK', 2400, 1500,
        'Home page on desktop and mobile — the headline, Get Started and Dealer login are visible without scrolling.',
      ),
      more: [
        img(
          secondVahanSiteSections, '2ndvahan.com website about and why-us sections, designed and developed by Abhijith AK', 2400, 1500,
          'The yard → sale → handover story with an at-a-glance dashboard, and the “why 2ndVahan” section for dealers.',
        ),
      ],
    },
    system: 'Responsive, accessible UI components shared across the admin web app, mobile apps and the 2ndvahan.com website.',
    testing: 'Usability testing on prototypes of the key flows before development, then design QA with the developers.',
    outcome: 'Live at 2ndvahan.com; the staff app is published on Google Play.',
    improve: 'Track enquiry rates per listing to learn which vehicle details buyers rely on most, and adjust the listing layout to match.',
    links: [
      { label: '2ndvahan.com', href: 'https://2ndvahan.com', kind: 'web' },
      { label: 'Staff app on Google Play', href: 'https://play.google.com/store/apps/details?id=com.quadleo.secondvahanstaff', kind: 'android' },
    ],
  },
  {
    slug: 'samaro-foods',
    kind: 'professional',
    title: 'Samaro Foods',
    client: 'Samaro Foods',
    what: 'Food brand website',
    summary:
      'A tea and food products brand needed a website that shows its products clearly and loads fast on mobile networks.',
    contribution: 'I designed the site in Figma and built it in HTML, CSS and JavaScript.',
    result: 'Live at samarofoods.com.',
    year: YEARS.samaro,
    platforms: ['Website'],
    role: 'Designer & front-end developer',
    team: 'Solo',
    status: 'Live',
    tags: ['Websites'],
    cover: img(
      samaroCover, 'Samaro Foods website home page, designed and built by Abhijith AK', 1672, 941,
      'Home page — hero product, product range and brand story.',
    ),
    gallery: [
      img(samaro1, 'Samaro Foods website home page and product page', 1920, 1440, 'Home page with the product range, and a product page.'),
      img(samaro2, 'Samaro Foods website product highlights and about section', 1920, 1440, 'Product highlights, the about section with FAQ, and the footer.'),
    ],
    problem:
      'Product categories, imagery and brand story had to fit in a clean layout without clutter or heavy pages that load slowly on mobile.',
    audience: [
      { name: 'Shoppers & retailers', need: 'See the product range and what makes it different, quickly, on a phone.' },
      { name: 'The brand', need: 'A credible, consistent online presence.' },
    ],
    myRole: 'End to end: wireframes, visual design in Figma, and front-end build in HTML, CSS and JavaScript.',
    process: [
      { title: 'Brand discovery & wireframes', text: 'Moodboards and responsive wireframes focused on showing products clearly.' },
      { title: 'Design system', text: 'A small set of responsive components with consistent type, colour and spacing.' },
      { title: 'Build & optimise', text: 'Built the site in semantic HTML, CSS and vanilla JavaScript with optimised images.' },
    ],
    decisions: [
      { title: 'Content-first layout', reason: 'Products and imagery carry the brand, so the layout uses generous whitespace and few decorative elements.' },
      { title: 'No framework', reason: 'A brochure site does not need one. Plain HTML, CSS and JavaScript keep it light and fast on mobile.' },
      { title: 'Products grouped by range', reason: 'Visitors browse by product type, so the home page leads straight into the range.' },
    ],
    system: 'A compact set of responsive components — product cards, section headers, buttons and navigation.',
    testing: 'Checked across mobile and desktop browsers before launch.',
    outcome: 'Live at samarofoods.com.',
    improve: 'Add analytics to see which products get the most interest and give them more space on the home page.',
    links: [{ label: 'samarofoods.com', href: 'https://samarofoods.com', kind: 'web' }],
  },
  {
    slug: 'quadleo-website',
    kind: 'professional',
    title: 'Quadleo website',
    client: 'Quadleo Techno Solutions',
    what: 'Software company website',
    summary:
      'Quadleo needed a website that explains its CRM products and software services clearly to business buyers.',
    contribution: 'I designed and built the company website.',
    result: 'Live at quadleo.com.',
    year: YEARS.quadleo,
    platforms: ['Website'],
    role: 'Designer & front-end developer',
    team: 'Solo',
    status: 'Live',
    tags: ['Websites'],
    cover: img(
      quadleoCover, 'Quadleo Techno Solutions company website, designed and built by Abhijith AK', 1672, 941,
      'Company website home page.',
    ),
    gallery: [],
    problem:
      'Quadleo offers products like BillerQ alongside custom software and app work. The site had to explain that range without overwhelming visitors.',
    audience: [{ name: 'Business buyers', need: 'Understand what Quadleo builds and how to get in touch.' }],
    myRole: 'Information architecture, UI design and responsive front-end build.',
    process: [
      { title: 'Information architecture', text: 'Structured services, products and company information into a simple journey ending at contact.' },
      { title: 'Design & build', text: 'Designed the pages and built them as responsive components.' },
    ],
    decisions: [
      { title: 'Services as modular cards', reason: 'Each offering gets the same card structure so visitors can scan and compare.' },
      { title: 'Clear route to contact', reason: 'The goal of a services site is an enquiry, so every section leads towards contact.' },
      { title: 'Consistent with the brand', reason: 'Type, colour and imagery follow Quadleo’s identity so the site matches its products.' },
    ],
    system: 'Reusable section, card and navigation components.',
    testing: 'Checked responsiveness and links across devices before launch.',
    outcome: 'Live at quadleo.com.',
    improve: 'Add case-study pages for each product so visitors can see the work, not just the service list.',
    links: [{ label: 'quadleo.com', href: 'https://quadleo.com', kind: 'web' }],
  },
  {
    slug: 'kfca-awards-2026',
    kind: 'professional',
    title: 'Kerala Film Critics Association Awards 2026',
    client: 'Kerala Film Critics Association',
    what: 'Official awards event website',
    summary:
      'The 49th Kerala Film Critics Association Awards needed an official site for award categories, winners, jury and event details.',
    contribution: 'I designed and built the website.',
    result: 'Live at kfca49.com.',
    year: YEARS.kfca,
    platforms: ['Website'],
    role: 'Designer & front-end developer',
    team: 'Solo',
    status: 'Live',
    tags: ['Websites'],
    cover: img(
      kfcaCover, 'Kerala Film Critics Association Awards 2026 website, designed and built by Abhijith AK', 1672, 941,
      'Home page of the official awards site.',
    ),
    gallery: [
      img(kfca1, 'KFCA Awards 2026 website home page and award winners page', 1920, 1440, 'Home page and the 2026 award winners page.'),
      img(kfca2, 'KFCA Awards 2026 website venue, FAQ and full winners list', 1920, 1440, 'Venue, partners, FAQ and the full list of winners.'),
    ],
    problem:
      'A long list of categories, names and event details had to be easy to browse on phones, while the site still felt like a film awards event.',
    audience: [
      { name: 'Film fans & press', need: 'Find categories, winners and event details quickly.' },
      { name: 'The association', need: 'A credible official home for the awards.' },
    ],
    myRole: 'Visual design, information architecture and responsive front-end build.',
    process: [
      { title: 'Visual theme & structure', text: 'Defined a cinematic visual theme and organised categories, jury and event details into simple sections.' },
      { title: 'Responsive build', text: 'Built mobile-first components and optimised images for fast loading.' },
    ],
    decisions: [
      { title: 'Deep green and gold on warm cream', reason: 'Gives the site the feel of a heritage awards night while keeping body text dark on light, so it stays readable.' },
      { title: 'Winners as photo cards', reason: 'Dozens of winners are easier to scan as uniform photo cards grouped by category than as long text lists.' },
      { title: 'Mobile first', reason: 'Most visitors arrive from social links on their phones.' },
    ],
    system: 'Category cards, profile cards, section headers and navigation built as reusable components.',
    testing: 'Checked across mobile and desktop browsers before launch.',
    outcome: 'Live at kfca49.com as the official site for the 2026 awards.',
    improve: 'Add structured data for the event and winners so search engines can show them directly.',
    links: [{ label: 'kfca49.com', href: 'https://kfca49.com/', kind: 'web' }],
  },
];

const CONCEPT_ROLE = 'Concept project — self-initiated';

export const CONCEPTS: CaseStudy[] = [
  {
    slug: 'gamecore',
    kind: 'concept',
    title: 'GameCore',
    client: 'Self-initiated',
    what: 'Gaming gear shopping app',
    summary:
      'Gamers shopping for gear want a store that feels like gaming but is still quick to browse and buy from.',
    contribution: 'I designed the mobile shopping flow — onboarding, home, categories and product pages — in Figma.',
    result: 'Concept, published on Behance with the Figma file.',
    year: YEARS.gamecore,
    platforms: ['Mobile app'],
    role: CONCEPT_ROLE,
    team: 'Solo',
    status: 'Concept',
    tags: ['Concepts', 'Mobile apps'],
    cover: img(
      gamecoreCover, 'GameCore gaming e-commerce app onboarding and home screens, a concept by Abhijith AK', 1278, 1000,
      'Onboarding and the home screen with search, categories and featured products.',
    ),
    gallery: [
      img(gamecore1, 'GameCore onboarding screens', 1200, 800, 'Three onboarding screens — welcome, the product range, and delivery & support — with Skip and progress dots.'),
      img(gamecore2, 'GameCore home, product detail and category screens', 1200, 800, 'Home with search and categories, a product page with colour options and Add to Cart, and the category browser. Products, ratings and prices are illustrative.'),
    ],
    problem:
      'Gaming stores often lean so hard on style that prices, options and buttons get lost. The challenge was a bold look that never slows down the shopping journey.',
    audience: [{ name: 'Gamers', need: 'Find a controller, headset or keyboard fast and check out without friction.' }],
    myRole: 'Everything: flows, wireframes, visual design and prototype.',
    process: [
      { title: 'Flows', text: 'Mapped onboarding → browse → product → cart → checkout.' },
      { title: 'Visual direction', text: 'A dark, neon-accented style taken from gaming culture.' },
      { title: 'UI & prototype', text: 'High-fidelity screens and a clickable Figma prototype.' },
    ],
    decisions: [
      { title: 'Style in the background, clarity up front', reason: 'Neon and dark surfaces set the mood, but prices and buttons use high-contrast, plain styling so they stay readable.' },
      { title: 'Categories right under search', reason: 'Gamers usually know the type of gear they want, so categories (Xbox, audio, mouse, keyboard) sit at the top of home.' },
      { title: 'Skippable onboarding', reason: 'Three short intro screens set the brand, with Skip always visible for returning users.' },
    ],
    system: 'A dark-theme component set: product cards, category chips, buttons and navigation.',
    testing: 'Clickable Figma prototype of the main flow. Not tested with real users — that would be the next step.',
    outcome: 'Self-initiated concept. Not a shipped product.',
    improve: 'Test the checkout with a few gamers and check colour contrast of the neon accents against WCAG.',
    links: [
      { label: 'Figma file', href: 'https://www.figma.com/design/xYAbDBHJYt4YAUpDJHVPA3/GameCore?node-id=0-1', kind: 'figma' },
      { label: 'Behance', href: 'https://www.behance.net/gallery/232587929/Gamecore-Gaming-E-Commerce-App-UIUX-Design', kind: 'behance' },
    ],
  },
  {
    slug: 'dopack',
    kind: 'concept',
    title: 'DoPack',
    client: 'Self-initiated',
    what: 'Courier booking & tracking website',
    summary:
      'Sending a parcel usually means guessing the price, filling a long form and calling for updates.',
    contribution:
      'I designed a responsive courier website with a rate calculator, step-by-step booking with payment, and shipment tracking.',
    result: 'Concept, published on Behance with the Figma file.',
    year: YEARS.dopack,
    platforms: ['Website', 'Responsive'],
    role: CONCEPT_ROLE,
    team: 'Solo',
    status: 'Concept',
    tags: ['Concepts', 'Websites'],
    cover: img(
      dopackCover, 'DoPack courier booking website, a concept by Abhijith AK', 2526, 1976,
      'DoPack desktop and mobile screens.',
    ),
    gallery: [
      img(
        dopack1, 'DoPack desktop pages: home with rate calculator, booking form and review and payment', 2400, 2276,
        'Desktop: home page with rate calculator, the booking form, and review & payment. Statistics shown are illustrative sample data.',
      ),
      img(
        dopack2, 'DoPack mobile screens: home, service and pricing step, and shipment tracking', 2400, 1600,
        'Mobile: home, choosing Standard or Express delivery, and tracking a shipment by AWB number. Figures are illustrative.',
      ),
    ],
    problem:
      'Customers want to know the price before they commit, finish a booking without getting lost, and know where their parcel is without calling anyone.',
    audience: [
      { name: 'Individuals & small businesses', need: 'Book domestic or international deliveries and track them.' },
    ],
    myRole: 'Everything: flows, wireframes, visual design and responsive layouts for desktop and mobile.',
    process: [
      { title: 'Flows', text: 'Mapped check price → book → review & pay → track.' },
      { title: 'Wireframes', text: 'Desktop and mobile wireframes for the home page, booking steps and tracking.' },
      { title: 'UI & prototype', text: 'High-fidelity responsive screens and a Figma prototype.' },
    ],
    decisions: [
      { title: 'Rate calculator on the home page', reason: 'Price is the first question. Showing an estimate before booking builds trust and filters out surprises.' },
      { title: 'Booking as a short stepper', reason: 'Sender, receiver, parcel, service and payment are split into steps with a progress indicator and a full review before paying.' },
      { title: 'Tracking as one timeline', reason: 'A single AWB number shows route, package details and a dated status timeline — no phone calls needed.' },
    ],
    system: 'Form fields, steppers, toggles (Domestic / International), service cards and status timeline components.',
    testing: 'Clickable Figma prototype. Not tested with real users — that would be the next step.',
    outcome: 'Self-initiated concept. Not a shipped product.',
    improve: 'Test the booking stepper with first-time users and remove any field they find unnecessary.',
    links: [
      { label: 'Figma file', href: 'https://www.figma.com/design/0yRClX9rb1satfG7XVLfqA/Courier-Booking?node-id=0-1', kind: 'figma' },
      { label: 'Behance', href: 'https://www.behance.net/gallery/235973605/Courier-Service-Website-Booking-Tracking-Platform', kind: 'behance' },
    ],
  },
  {
    slug: 'eduspark',
    kind: 'concept',
    title: 'EduSpark',
    client: 'Self-initiated',
    what: 'Online learning app',
    summary:
      'Learners need to find the right course among many, stay on track and finish with a certificate — without the app getting in the way.',
    contribution: 'I designed course discovery, lessons, progress tracking, certificates and in-app chat in Figma.',
    result: 'Concept, with the Figma file.',
    year: YEARS.eduspark,
    platforms: ['Mobile app'],
    role: CONCEPT_ROLE,
    team: 'Solo',
    status: 'Concept',
    tags: ['Concepts', 'Mobile apps'],
    cover: img(
      edusparkCover, 'EduSpark online learning app screens, a concept by Abhijith AK', 1262, 988,
      'EduSpark home and course screens.',
    ),
    gallery: [
      img(eduspark1, 'EduSpark splash, home and search screens', 2400, 1600, 'Splash, home with featured courses and popular topics, and search with recommended classes. Content is illustrative.'),
      img(
        eduspark2, 'EduSpark chat, course chapters and category search screens', 1920, 1280,
        'Chat with mentors and a help bot, a course with chapters and progress, and searching by category. Content is illustrative.',
      ),
    ],
    problem:
      'Large course catalogues overwhelm people. The flow from discovery to certificate had to stay simple for learners of every level.',
    audience: [{ name: 'Students & professionals', need: 'Find free or paid courses, learn without distraction and track progress.' }],
    myRole: 'Everything: flows, wireframes, visual design and prototype.',
    process: [
      { title: 'Flows', text: 'Mapped discover → enrol → learn → certificate.' },
      { title: 'Wireframes', text: 'Wireframed discovery, course detail, lesson and progress screens.' },
      { title: 'UI & prototype', text: 'High-fidelity screens and a clickable Figma prototype.' },
    ],
    decisions: [
      { title: 'Browse by category first', reason: 'A category grid narrows a big catalogue faster than a long list.' },
      { title: 'Chapters with time and progress', reason: 'Each course shows chapters, durations and the current lesson so learners know where they are and how much is left.' },
      { title: 'Help inside the app', reason: 'A chat screen with mentors and a help bot answers questions without leaving the lesson.' },
    ],
    system: 'Course cards, chapter lists, progress indicators, category tiles and chat components.',
    testing: 'Clickable Figma prototype. Not tested with real users — that would be the next step.',
    outcome: 'Self-initiated concept. Not a shipped product.',
    improve: 'Test course discovery with a few learners and add accessibility checks for the colour palette.',
    links: [
      { label: 'Figma file', href: 'https://www.figma.com/design/Z4Aiv4TVx10JTa6Pp59Vu6/Untitled?node-id=0-1', kind: 'figma' },
    ],
  },
];

export const ALL_WORK: CaseStudy[] = [...PROFESSIONAL_WORK, ...CONCEPTS];

export const workPath = (c: CaseStudy) => (c.kind === 'concept' ? `/concepts/${c.slug}` : `/work/${c.slug}`);
