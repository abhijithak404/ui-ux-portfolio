import { Experience } from '../types';
import abhilash from '../Assets/Abhilash.jpeg';
import ashiqu from '../Assets/Ashiqu.jpeg';
import abhinand from '../Assets/abhinand.jpg';

/**
 * One source of truth for contact details. Keep these identical to the
 * resume, LinkedIn and Behance.
 */
export const PROFILE = {
  name: 'Abhijith AK',
  role: 'UI/UX Designer',
  location: 'Kozhikode, Kerala',
  email: 'abhijithak3@gmail.com',
  phoneDisplay: '+91 99468 09652',
  phoneHref: 'tel:+919946809652',
  linkedin: 'https://www.linkedin.com/in/abhijithak/',
  behance: 'https://www.behance.net/AbhijithAk',
  instagram: 'https://www.instagram.com/abhi.studio.ai',
  /** Opens a WhatsApp chat with a ready-to-send first message. */
  whatsapp: `https://wa.me/919946809652?text=${encodeURIComponent('Hi Abhijith, I saw your portfolio and would like to talk about a UI/UX role.')}`,
  /** Served from /public. Replace the file to update the resume everywhere. */
  resume: '/Abhijith-AK-UI-UX-Designer-Resume.pdf',
  resumeFileName: 'Abhijith-AK-UI-UX-Designer-Resume.pdf',
  portrait: '/abhijith-ak-portrait.webp',
  availability:
    'Open to remote, hybrid and on-site UI/UX roles in South India — Bangalore, Kerala, Hyderabad and Chennai. Cochin preferred.',
};

export const PROOF = [
  { value: '3+ years', label: 'designing web and mobile products' },
  { value: 'Sole designer', label: 'at Quadleo Techno Solutions' },
  { value: 'Multiple', label: 'shipped products' },
  { value: '100+ users', label: 'on BillerQ CRM' },
  { value: '4 live apps', label: 'on App Store and Google Play' },
];

export const SERVICES = [
  {
    title: 'Product UI/UX design',
    text: 'Research, user flows, wireframes, UI, prototyping and usability testing in Figma.',
    proof: 'ESSAR Healthcare HR, RKS Waste Management, 2nd Vahan',
  },
  {
    title: 'CRM & dashboard design',
    text: 'Multi-industry logins, individual dashboards, quotations, live staff tracking and project management.',
    proof: 'BillerQ CRM',
  },
  {
    title: 'Mobile app design',
    text: 'Role-based apps — Admin, Technician, Customer and BillerQ Lite — live on the App Store and Google Play.',
    proof: 'BillerQ apps, 2nd Vahan staff app',
  },
  {
    title: 'Prototypes & front end',
    text: 'AI-assisted working prototypes and web front end in HTML, CSS, JavaScript, React and Tailwind, using Claude and Antigravity.',
    proof: 'Websites for 2nd Vahan, ESSAR Health Care, Samaro Foods, Quadleo and KFCA 2026',
  },
];

export const PROCESS = [
  { title: 'Understand', text: 'Who the users are, what the business needs, and where the current flow slows people down.' },
  { title: 'Structure', text: 'User flows and wireframes before any visual design, so the logic is agreed first.' },
  { title: 'Design', text: 'Figma UI with consistent components, including empty, loading and error states.' },
  { title: 'Prototype & test', text: 'Clickable and working prototypes to find and fix confusion before development.' },
  { title: 'Build & ship', text: 'AI-assisted prototypes and front end, close work with developers, and design QA before release.' },
];

export const SKILLS = {
  design: [
    'UI/UX design', 'User research', 'User flows', 'Wireframing', 'Prototyping', 'Usability testing',
    'Design systems', 'Accessibility', 'Responsive web', 'Mobile apps',
  ],
  tools: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator'],
  ai: ['Claude', 'Antigravity'],
  build: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind'],
};

export const EXPERIENCE: Experience[] = [
  {
    role: 'UI/UX Designer',
    company: 'Quadleo Techno Solutions',
    location: 'Kozhikode',
    period: 'Mar 2024 – Present',
    note: 'Sole designer',
    points: [
      'Lead design across multiple shipped products. The largest is BillerQ CRM: 100+ users on web and four live mobile apps.',
      'Designed ESSAR Healthcare HR, RKS Waste Management and the 2nd Vahan used-vehicle platform end to end — admin web apps and role-based mobile apps — and designed and developed the essarhealthcare.ie and 2ndvahan.com websites.',
      'Build AI-assisted working prototypes and web front end (HTML, CSS, JavaScript, React, Tailwind) so what I design is what ships.',
      'Work directly with React and Flutter developers through handoff and design QA.',
    ],
  },
  {
    role: 'Freelance UI/UX Designer (part-time)',
    company: 'Independent / contract projects',
    period: 'Mar 2022 – Jan 2024',
    points: [
      'Designed client CRM, recruitment and logistics interfaces end to end — requirements, wireframes, prototypes and high-fidelity UI.',
    ],
  },
];

export const EARLIER_EXPERIENCE = [
  { role: 'Inventory Coordinator', company: 'Hyper Market, Hawalli, Kuwait', period: '2019 – 2022' },
  { role: 'Graphic Designer', company: 'Enzapps Software Solutions, Malappuram', period: '2017 – 2018' },
  { role: 'Graphic Designer', company: 'Fashion Runway International, Kozhikode', period: '2016 – 2017' },
];

export const EDUCATION = [
  { degree: 'Diploma in Advertising', institution: 'Image Creative Education, Kozhikode', period: '2015 – 2017' },
  { degree: 'Bachelor of Commerce (B.Com)', institution: 'Calicut University', period: '2012 – 2015' },
];

export const TESTIMONIALS = [
  {
    quote:
      'I had the opportunity to work closely with Abhijith, where he focused on UI/UX design and I handled frontend development. His designs consistently made development seamless, as they were well-structured, practical, and highly user-friendly. He brings a strong creative vision, attention to detail, and a collaborative mindset that makes working with him both productive and enjoyable.',
    author: 'Abhinand PK',
    role: 'React Developer',
    company: 'Quadleo Techno Solutions',
    image: abhinand,
  },
  {
    quote:
      'Abhijith AK is a highly talented UI/UX designer with a knack for creating simple, minimal, and user-friendly designs. His work carries a professional touch, ensuring a seamless experience for users while maintaining clean aesthetics. With a strong understanding of usability and functionality, he consistently delivers designs that are both visually appealing and intuitive. His ability to blend creativity with practicality makes him a valuable asset in any design team.',
    author: 'Ashiqu Ali',
    role: 'Flutter Developer',
    company: 'Quadleo Techno Solutions',
    image: ashiqu,
  },
  {
    quote:
      'I worked with Abhijith at Quadleo Techno Solutions, and he’s an excellent UI/UX designer. His designs are clean, intuitive, and strongly aligned with material design and mobile-first principles, making development smooth and efficient. As a Flutter developer, I really appreciate how practical and well-structured his prototypes are—there’s always clarity when translating them into code. He’s also a great collaborator, open to feedback, and genuinely focused on delivering the best user experience.',
    author: 'Abhilash P',
    role: 'Software Engineer',
    company: 'Ahex Technologies (previously Quadleo)',
    image: abhilash,
  },
];
