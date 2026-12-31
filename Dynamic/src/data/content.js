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
  role: 'Full Stack Developer',
  location: 'NIT Srinagar, Jammu and Kashmir',
  email: 'akhiltuluri123@gmail.com',
  phone: '+91 9666440579',
  resume: '/Akhil_Tuluri_Resume.pdf',
  calLink: 'akhiltuluri',
  roles: ['Full Stack Developer', 'Backend Engineer', 'CS Undergrad at NIT Srinagar'],
  tagline:
    'I build robust, scalable and user friendly web applications, from payment flows and REST APIs to polished React front ends.',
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
    "I'm a Full Stack Developer and Computer Science student at NIT Srinagar. I work across the stack with React, Node.js, Express and MongoDB, and I enjoy the backend most: payments, APIs, auth and the logic that keeps a product reliable.",
    "I like solving hard problems with clean, simple code and shipping things people actually use. I've built production backends for real clients and I'm always picking up new tools along the way.",
  ],
  stats: [
    { value: '6+', label: 'Months of experience' },
    { value: '10+', label: 'Projects built' },
    { value: '2+', label: 'Client products shipped' },
  ],
  certifications: ['AWS Cloud Practitioner', 'HackerRank Gold Badge', 'Full Stack Web Dev Bootcamp'],
}

export const experience = [
  {
    role: 'Backend Developer Intern',
    company: 'Pamsar Technologies',
    period: 'Oct 2025 to Feb 2026',
    points: [
      'Integrated Stripe payments (PaymentIntent, Webhooks, Customer API) with Node.js and Express for secure online transactions, reducing checkout failures by 30%.',
      'Built and optimized 20+ REST APIs with Node.js, Express and MongoDB for admin modules: users, orders, roles and permissions.',
      'Designed scalable backend architecture with cross functional teams, adding role based auth, input validation and standardized error handling.',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'Stripe'],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Ardent Pvt Limited',
    period: 'Dec 2024 to Feb 2025',
    points: [
      'Developed a complete authentication system with registration, login and role based access control for 100+ users using React and Node.js.',
      'Improved UI responsiveness by 30% by cutting page reloads and adding client side validation.',
      'Worked hands on with React components, REST APIs, Express routing and MongoDB integration.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
]

export const education = [
  { title: 'B.Tech, Computer Science and Engineering', place: 'NIT Srinagar', period: '2022 to Present' },
  { title: 'Intermediate (M.P.C)', place: 'Sasi New Gen Junior College, AP', period: '2020 to 2022' },
  { title: 'Secondary School (S.S.C)', place: 'Sasi Eng Medium High School, AP', period: '2019 to 2020' },
]

export const projects = [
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
    title: 'MetaMeet',
    kind: 'Product',
    image: metameet,
    description:
      'A real time 3D metaverse for virtual collaboration. Users create avatars, join immersive rooms and interact live over WebSockets.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
    live: 'https://www.metameet.digital/',
    code: 'https://github.com/Akhil3236/Metameet',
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
  },
]
