// All portfolio content lives here. Edit this file to update the site.
import ldv from '../assets/projects/ldv.webp'
import emi from '../assets/projects/emi.webp'
import metameet from '../assets/projects/metameet.webp'
import chatbot from '../assets/projects/chatbot.webp'
import youtube from '../assets/projects/youtube.webp'
import tweetbot from '../assets/projects/tweetbot.webp'
import weather from '../assets/projects/weather.webp'

export const profile = {
  name: 'Akhil Tuluri',
  firstName: 'Akhil',
  role: 'Backend Developer',
  location: 'Andhra Pradesh, India',
  email: 'akhiltuluri123@gmail.com',
  phone: '+91 9666440579',
  resume: '/Akhil_Tuluri_Resume.pdf',
  calLink: 'akhiltuluri',
  current: 'Backend Developer at NextLevel Web',
  // Rotating words after "I build" in the hero
  builds: ['payment systems.', 'invoicing pipelines.', 'REST APIs.', 'cloud backends.'],
  tagline:
    "Backend developer working with Node.js, PostgreSQL, Redis and AWS. I design systems that move money and data reliably, and I care about the details that keep them running.",
  socials: {
    github: 'https://github.com/Akhil3236',
    linkedin: 'https://www.linkedin.com/in/akhil-tuluri-28973224a/',
    leetcode: 'https://leetcode.com/u/akhiltuluri/',
    x: 'https://x.com/TuluriYt',
  },
}

export const emailjsConfig = {
  serviceId: 'service_uaaugen',
  templateId: 'template_a28uipb',
  publicKey: 'cmrmIDZu0sDohj-WT',
}

export const about = {
  paragraphs: [
    "I’m a backend developer and a Computer Science student at NIT Srinagar (class of 2026). For over a year I’ve worked remotely for NextLevel Web in Amsterdam, building the payment and invoicing systems behind their stores: syncing orders from FluentCart and Mollie into Exact Online, with job queues, safe retries and automatic corrections when something fails.",
    'I also freelance on Upwork, helping international clients with architecture, third party API integrations and cloud deployment. Next, I want to go deeper into cloud computing and distributed systems, and keep building scalable, reliable systems that businesses depend on every day.',
  ],
  stats: [
    { value: '1+', label: 'Year of production backend work' },
    { value: '7', label: 'Custom WordPress plugins shipped' },
    { value: '20+', label: 'REST APIs built' },
  ],
  highlightsLabel: 'Achievements',
  highlights: [
    'NTSE Stage 1, top 1% of 500,000+ students in the state',
    'Junior ChessComp 2018 semi-finalist (200+ players)',
    'Regular DSA problem solver on LeetCode',
    'AWS Cloud Practitioner',
    'HackerRank Gold Badge',
  ],
}

export const experience = [
  {
    role: 'Backend Developer',
    company: 'NextLevel Web',
    location: 'Amsterdam, Netherlands (Remote)',
    period: 'Mar 2025 to Present',
    points: [
      'Designed and built a Node.js backend that syncs orders from FluentCart (WordPress) and Mollie payments into Exact Online for automated invoicing, using PostgreSQL, Redis, BullMQ job queues and Docker, deployed on Railway.',
      'Made the sync safe to retry with idempotency checks on every Exact Online write, shared OAuth token refresh to avoid duplicate requests, and automatic credit notes to correct failed invoices.',
      'Developed and documented seven custom WordPress plugins for FluentCart and Mollie, including a WP CLI tool that migrates subscriptions into Mollie, a donations and fundraising module, sequential payment references and an ActiveCampaign integration.',
      'Built an interactive release test checklist covering every sync scenario, used to verify and sign off each production rollout.',
    ],
    stack: ['Node.js', 'PostgreSQL', 'Redis', 'BullMQ', 'Docker', 'Mollie', 'Exact Online', 'WordPress'],
  },
  {
    role: 'Freelance Backend Developer',
    company: 'Upwork',
    location: 'Remote',
    period: 'Mar 2025 to Present',
    points: [
      'Work directly with international clients on backend projects, covering architecture, third party API integrations and deployment on Node.js and cloud infrastructure.',
      'Built a proof of concept AI gateway on Kong for a prospective client, to route and manage requests to LLM providers from one place.',
    ],
    stack: ['Node.js', 'Kong', 'Cloud', 'API integrations'],
  },
  {
    role: 'Backend Developer Intern',
    company: 'Pamsar Technologies',
    location: 'Pune, India',
    period: 'Sept 2024 to Mar 2025',
    points: [
      'Integrated Stripe payments (PaymentIntents, webhooks and the Customer API) with Node.js and Express, cutting checkout failures by about 30%.',
      'Built 20+ REST APIs with Node.js, Express and MongoDB for the admin panel, covering users, orders, roles and permissions.',
      'Added role based authentication, input validation and consistent error handling across services, reducing bugs reaching production.',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'Stripe'],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Ardent Pvt Limited',
    location: 'India',
    period: 'Dec 2024 to Feb 2025',
    points: [
      'Developed a complete authentication system with registration, login and role based access control for 100+ users using React and Node.js.',
      'Improved UI responsiveness by 30% by cutting page reloads and adding client side validation.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
]

export const education = [
  {
    title: 'B.Tech, Computer Science',
    place: 'National Institute of Technology Srinagar, J&K',
    period: 'Sept 2022 to July 2026',
  },
  {
    title: 'Intermediate (MPC), 91%',
    place: 'Sasi New Gen Junior College, Vellivennu, AP',
    period: 'July 2020 to Aug 2022',
  },
  { title: 'Secondary School (SSC)', place: 'Sasi Eng Medium High School, AP', period: '2019 to 2020' },
]

export const coursework = [
  'Data Structures and Algorithms',
  'Database Management Systems',
  'Operating Systems',
  'Artificial Intelligence',
  'Object Oriented Programming',
  'Software Engineering',
  'Web Technologies',
]

// Projects without a screenshot show `flow`: a small architecture diagram.
export const projects = [
  {
    title: 'Order to Invoice Sync',
    kind: 'NextLevel Web',
    flow: [
      { label: 'FluentCart + Mollie', sub: 'orders and payments' },
      { label: 'Sync service', sub: 'Node.js, BullMQ, Redis' },
      { label: 'Exact Online', sub: 'invoices, credit notes' },
    ],
    description:
      'Production backend that turns store orders and Mollie payments into Exact Online invoices automatically. Every write is idempotent, OAuth tokens refresh safely across workers, and failed invoices are corrected with automatic credit notes.',
    stack: ['Node.js', 'PostgreSQL', 'Redis', 'BullMQ', 'Docker', 'Railway'],
    featured: true,
  },
  {
    title: 'La Dolce Vita',
    kind: 'Client work',
    image: ldv,
    description:
      'Backend for an Italian fashion e-commerce platform with live shopping. Integrated Stripe payments, Midtrans delivery tracking and full admin logic for products, orders and inventory.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Stripe'],
    live: 'https://ladolcevita.payonlive.com',
    featured: true,
  },
  {
    title: 'Emi Bocquillon',
    kind: 'Client work',
    image: emi,
    description:
      'Built the backend and handled full deployment of the server, website and admin panel. Wrote the finance logic for project management: budget tracking, cost estimation and reporting.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Deployment'],
    live: 'https://www.emibocquillon.fr',
    featured: true,
  },
  {
    title: 'FitFuel',
    kind: 'Scalable e-commerce',
    flow: [
      { label: 'Next.js store', sub: 'cart and checkout' },
      { label: 'Node API', sub: 'EC2 + load balancer' },
      { label: 'Lambda + SQS', sub: 'emails and orders' },
    ],
    description:
      'A fitness supplements store built to learn how real e-commerce backends scale. Email verification and order processing run on AWS Lambda and SQS so checkout never waits, orders are tracked live over WebSockets, and it runs on EC2 behind a load balancer with CloudWatch.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Redis', 'AWS'],
  },
  {
    title: 'MetaMeet',
    kind: '3D collaboration',
    image: metameet,
    description:
      'A browser based virtual office where people move around as avatars across 10+ zones, chat and join Jitsi video calls. Socket.IO keeps avatars in sync at around 500 events per minute, with 50+ concurrent users at 60 FPS in WebGL.',
    stack: ['React', 'Three.js', 'Node.js', 'Socket.IO', 'MongoDB', 'JWT'],
    live: 'https://www.metameet.digital/',
    code: 'https://github.com/Akhil3236/Metameet',
  },
  {
    title: 'Kong AI Gateway',
    kind: 'Proof of concept',
    flow: [
      { label: 'Client apps', sub: 'one endpoint' },
      { label: 'Kong gateway', sub: 'route and manage' },
      { label: 'LLM providers', sub: 'multiple vendors' },
    ],
    description:
      'A proof of concept for a prospective client: an AI gateway on Kong that routes and manages requests to multiple LLM providers from one place.',
    stack: ['Kong', 'Docker', 'LLM APIs'],
  },
  {
    title: 'AI Chat Interface',
    kind: 'Product',
    image: chatbot,
    description:
      'A fast, type safe AI chat widget with real time messaging, instant responses and smooth motion, built with Next.js and TypeScript.',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Framer Motion'],
    live: 'https://web-ui-chatbot.onrender.com',
  },
  {
    title: 'YouTube Summarizer',
    kind: 'Chrome extension',
    image: youtube,
    description:
      'A Chrome extension that pulls video transcripts and generates AI summaries, so you get the key points without watching the whole video.',
    stack: ['React', 'Node.js', 'Express', 'Tailwind', 'Manifest V3'],
    code: 'https://github.com/Akhil3236/youtube-summarizer',
  },
  {
    title: 'Tweet Bot',
    kind: 'Automation',
    image: tweetbot,
    description:
      'An automated bot that fetches the latest tech news from NewsAPI and posts it daily at 8 AM via the Twitter API v2.',
    stack: ['Node.js', 'NewsAPI', 'Twitter API v2', 'Cron'],
    live: 'https://x.com/TuluriYt',
    code: 'https://github.com/Akhil3236/tweet-bot',
  },
  {
    title: 'Weather Now',
    kind: 'Web app',
    image: weather,
    description:
      'A clean, responsive weather app with real time conditions and forecasts from a public weather API.',
    stack: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    live: 'https://akhil3236.github.io/weather-app/',
    code: 'https://github.com/Akhil3236/weather-app',
    minor: true, // listed in the compact "Also built" row instead of a card
  },
]

// Everything on the desk. Used by the hero illustration's hotspots (x, y are
// coordinates in the 800 x 640 scene) and by the Setup section.
export const setup = [
  { id: 'monitor', name: 'Curved monitor', note: 'Main screen on a monitor arm. Terminal on the left, everything else on the right.', icon: 'monitor', x: 560, y: 160 },
  { id: 'laptop', name: 'MacBook', note: 'On a laptop stand, running the show through the big screen.', icon: 'laptop', x: 112, y: 500 },
  { id: 'keyboard', name: 'Portronics keyboard', note: 'Compact wireless keyboard with round keys.', icon: 'keyboard', x: 508, y: 522 },
  { id: 'mouse', name: 'Vertical mouse', note: 'Ergonomic grip, easier on the wrist on long days.', icon: 'mouse', x: 652, y: 540 },
  { id: 'controller', name: 'Gamepad', note: 'For breaks between deploys.', icon: 'gamepad', x: 176, y: 560 },
  { id: 'speaker', name: 'Smart speaker', note: 'Round speaker under the monitor.', icon: 'speaker', x: 548, y: 392 },
  { id: 'dock', name: '3-in-1 charging dock', note: 'Phone, watch and earbuds, with a clock. This one shows your real time.', icon: 'charging', x: 640, y: 460 },
  { id: 'glasses', name: 'Glasses and organizer', note: 'Desk organizer holding my glasses and keys.', icon: 'glasses', x: 140, y: 384 },
  { id: 'mat', name: 'Comic desk mat', note: 'Full size desk mat with a comic print.', icon: 'mat', x: 706, y: 586 },
]
