// One place to change contact details, the booking link and offer prices.

export const site = {
  name: 'Steven Tomlinson',
  role: 'Software Architect',
  url: 'https://steventomlinson.dev',
  email: 'steven.tomlinson@gmail.com',
  location: 'Las Vegas, NV',
  github: 'https://github.com/steven-tomlinson',
  linkedin: 'https://www.linkedin.com/in/pakana/',
  // Paste a scheduling link here (for example a free Google Calendar appointment
  // schedule) and every "Book a call" button will offer it next to the contact form.
  // Leave empty and the buttons go to the contact form only.
  bookingUrl: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1ZsPWFqkxAAuj-gHcjff5TO7Xv9ssJ214cdrqu-HqUrGMJiziNBjjPRHoH6o46JobW2Td43lv3',
  // Lead intake on the droplet (vegas-sites-infrastructure services/leads) and its Cloudflare
  // Turnstile site key. Set both and the contact form saves leads there; leave either empty and
  // the form falls back to opening the visitor's email app.
  leadsEndpoint: 'https://forms.pakana.net/v1/leads',
  turnstileSiteKey: '0x4AAAAAAGmZP6jTYEjBgrkd',
  description:
    'Software architect in Las Vegas with 30+ years of experience. I build new systems and improve the ones businesses depend on, using local AI tools that run on your own hardware, for a fixed price agreed up front.',
  // Microsoft Clarity project id (already in use on the old site). Empty disables it.
  clarityId: 'weqgr6h7hi',
};

// Plain facts about Steven, reused by structured data, llms.txt and the home page FAQ.
// Written so search engines and AI answer engines can quote them as they stand.
export const profile = {
  summary:
    'Steven Tomlinson is a software architect in Las Vegas, Nevada, with 30+ years of experience. He builds new systems and improves the ones businesses depend on, often using local AI tools that run on the client\'s own hardware. He designed and built Pakana, construction payment software for Clark County, Nevada, and runs several live products of his own.',
  knowsAbout: [
    'Software architecture',
    'C# and .NET',
    'ASP.NET Core',
    'PostgreSQL',
    'SQL Server',
    'Local AI tools and AI assistants',
    'AI agents and MCP servers',
    'Stellar blockchain payments and escrow',
    'Construction payments and lien waivers',
    'Legacy system modernization',
    'Data migration',
    'Self-hosted software',
  ],
  faq: [
    {
      q: 'Who is Steven Tomlinson?',
      a: 'Steven Tomlinson is a software architect based in Las Vegas, Nevada, with 30+ years of experience building and running software. He builds new systems and improves existing business systems, often with local AI tools that run on the client\'s own hardware, and works for a fixed price agreed up front.',
    },
    {
      q: 'What has Steven Tomlinson built?',
      a: 'His own products include Pakana (construction payments and lien waivers, in testing), Pakana Components, Lumenals (a free browser space game) and its self-hosted store platform, and Wash.Vegas. Earlier he built systems for the Governor\'s Office of Hawaii, Hawaiian Airlines, banks and credit unions, and Las Vegas resorts, and worked on open-source porting of the VA\'s VistA health record (OpenVista).',
    },
    {
      q: 'What is Pakana?',
      a: 'Pakana (pakana.net) is construction payment software Steven Tomlinson designed and built for Clark County, Nevada. It keeps payment requests, lien notices, lien waivers and approvals in one workflow: the owner approves, a licensed professional releases the payment, and Pakana never holds the money. It is in testing and does not handle real money yet.',
    },
    {
      q: 'What services does Steven Tomlinson offer, and what do they cost?',
      a: 'Two small fixed-price offers for one problem: a Software Second Opinion for $195 (a 60-minute session and a one-page recommendation on one software decision) and an Application Architecture Sketch for $950 (a high-level design for one application or workflow). And four larger fixed-scope projects: a Software Health Check from $3,500, an AI Assistant Build from $12,000, a Blockchain Payments Integration from $8,000, and a Cut-the-Subscriptions Setup from $2,500. Larger projects start with a free 30-minute call and a one-page fixed-price quote.',
    },
    {
      q: 'What does "local AI tools" mean?',
      a: 'AI models and assistants that run on hardware you own or control, instead of sending your data to an outside AI service. Your data stays with you, and you are not tied to another monthly subscription.',
    },
    {
      q: 'Does Steven Tomlinson work remotely?',
      a: 'Yes. He is based in Las Vegas and works remotely with businesses anywhere in the US, on fixed-price projects or longer part-time and contract work.',
    },
  ],
};

// Experience line (Steven chose option B, 2026-12-02).
export const experienceLine =
  'From a TRS-80 and a cassette deck to Stellar and AI agents.';

export type Offer = {
  id: string;
  name: string;
  price: string; // "from" price
  priceValue: number; // for schema.org
  duration: string;
  summary: string;
  forWho: string[];
  youGet: string[];
  notIncluded?: string;
};

// Prices confirmed by Steven on 2026-12-03.
export const offers: Offer[] = [
  {
    id: 'architecture-review',
    name: 'Software Health Check',
    price: 'From $3,500',
    priceValue: 3500,
    duration: 'Two weeks',
    summary:
      'Your business runs on software that is slow, fragile or hard to change, and you want to know what to do about it. I look at it closely and give you a written report: what is wrong, what is risky, what to fix first and roughly what it will cost.',
    forWho: [
      'Owners or managers who depend on a system that keeps breaking or that nobody wants to touch',
      'Teams planning to replace or upgrade an older system and wanting a second opinion first',
      'Companies that inherited software from a developer or vendor who is no longer around',
    ],
    youGet: [
      'I review the code, the database and how it is hosted, and talk with the people who use it',
      'A plain-English report listing the problems, ranked by how risky and how expensive they are',
      'A step-by-step plan your own developers or a contractor can follow',
      'A 90-minute meeting where I walk you through it and answer questions',
    ],
  },
  {
    id: 'ai-agent-sprint',
    name: 'AI Assistant Build',
    price: 'From $12,000',
    priceValue: 12000,
    duration: 'Four weeks',
    summary:
      'Your staff spend hours on repetitive work: reading emails, copying data between systems, answering the same questions. I build an AI assistant that does that work inside the tools you already use, and that asks a person before it does anything important.',
    forWho: [
      'Businesses with a repetitive task that lives in email, spreadsheets or a ticket system',
      'Software companies that want AI tools such as Claude or ChatGPT to work with their product',
      'Teams that tried an AI tool, liked the demo, and could not get it working with their real data',
    ],
    youGet: [
      'A working AI assistant connected to your systems, tested on your real data',
      'Clear limits on what it may do, with a person approving anything that sends, pays or deletes',
      'It runs on your own accounts and servers, so you own it outright',
      'Written instructions and a handover session for whoever will look after it',
    ],
  },
  {
    id: 'stellar-integration',
    name: 'Blockchain Payments Integration',
    price: 'From $8,000',
    priceValue: 8000,
    duration: 'Three to four weeks',
    summary:
      'You want to accept or send payments, hold money in escrow, or require two people to approve a payment, using the Stellar network. I add that to the product you already have, without rebuilding it.',
    forWho: [
      'Products that need payments or escrow that both sides can check for themselves',
      'Businesses where a payment should need sign-off from more than one person',
      'Teams that want to try blockchain payments without hiring a specialist full time',
    ],
    youGet: [
      'Everything built and tested with test money first',
      'A written plan for accounts, approvals and how keys are kept safe, agreed before I write code',
      'A checklist for going live with real money, used only after you have reviewed it',
      'Handover to your developers',
    ],
    notIncluded:
      'Creating your own token or coin, or anything that needs a lawyer or a financial license. If you need one, I will tell you.',
  },
  {
    id: 'owned-growth-stack',
    name: 'Cut-the-Subscriptions Setup',
    price: 'From $2,500',
    priceValue: 2500,
    duration: 'About one week',
    summary:
      'You pay monthly for a CRM, an email newsletter service and website analytics. I replace them with free, open-source versions on a small server you own, so your customer list and numbers stay yours and the monthly bills shrink.',
    forWho: [
      'Small businesses paying for several online tools they only half use',
      'Owners who want their customer list on their own server, not someone else\'s',
      'Anyone comfortable paying a few dollars a month for a small server instead',
    ],
    youGet: [
      'Website visitor stats, a newsletter, and a simple customer and sales tracker, all set up',
      'Card payments through Stripe and email from your own domain, connected',
      'Automatic backups and updates, so it keeps running without attention',
      'A one-page guide and a recorded walkthrough',
    ],
  },
];

// Two small fixed-price offers (approved by Steven 2026-12-08): one decision or one
// application/workflow, requested by form, not booked or paid automatically.
export const quickOffers: Offer[] = [
  {
    id: 'software-second-opinion',
    name: 'Software Second Opinion',
    price: '$195 fixed',
    priceValue: 195,
    duration: '60-minute session',
    summary: 'You have a software quote, a build plan, or a launch decision and want someone independent to look it over. Bring one document or a short walkthrough and one question you need answered.',
    forWho: ['A business owner or team making one software decision'],
    youGet: ['A 60-minute conversation', 'A one-page recommendation: what looks sound, what is missing, and what I would do next'],
    notIncluded: 'Production access, a code audit, or implementation.',
  },
  {
    id: 'application-architecture-sketch',
    name: 'Application Architecture Sketch',
    price: '$950 fixed',
    priceValue: 950,
    duration: 'One application or workflow',
    summary: 'You know what one application or workflow needs to do, but you want a practical plan before anyone starts building. I work through that one problem with you and recommend a way to solve it.',
    forWho: ['A team deciding how to build or improve one application or workflow'],
    youGet: ['A kickoff call and a high-level diagram', 'A short proposal covering the main components, how they connect, tradeoffs, and what to build first'],
    notIncluded: 'A detailed specification, prototype, code, or review of the rest of your systems.',
  },
];

// Project network: the same links appear on every project site, so the sites link to each other.
// Keep in step with the README of steven-tomlinson/public-website (thefirm.codes).
export const network: { name: string; url: string; what: string }[] = [
  { name: 'steventomlinson.dev', url: 'https://steventomlinson.dev/', what: 'Software architect, 30+ years' },
  { name: 'thefirm.codes', url: 'https://thefirm.codes/', what: 'The Firm, consulting practice' },
  { name: 'pakana.net', url: 'https://pakana.net/', what: 'Construction payments and lien waivers' },
  { name: 'lumenals.com', url: 'https://lumenals.com/', what: 'Free space game in your browser' },
  { name: 'store.lumenals.com', url: 'https://store.lumenals.com/', what: 'Self-hosted store platform demo' },
];

// Oficio, the office helper (renamed from Pulso by Steven 2026-12-17). It will be published at
// oficio.pakana.net as part of the Pakana family. Until that site is up, the home page
// shows it as "coming soon" with no link. On launch day, set `live` to true and the
// name becomes a link to the site.
export const oficio = {
  name: 'Oficio',
  url: 'https://oficio.pakana.net',
  live: false,
  what: 'An office helper that runs on a small computer in your own office. It sorts your email and drafts replies, checks invoices and bills, and drafts your weekly posts. It asks you before it sends or pays anything, and it learns from your corrections, so it gets better every week.',
  // Founding offer. Price set by Steven 2026-12-31: $99 setup with the first month included, then $20 a
  // month, on a computer the customer provides (logged in section 3 of the shared page).
  // The setup fee is paid in full up front, for the first five businesses (Steven, 2026-12-31).
  // No online payment link yet: payment is requested after the setup call.
  founding: {
    spots: 'five',
    setup: '$99',
    setupValue: 99,
    monthly: '$20 a month',
    monthlyValue: 20,
    seller: 'Firm Solutions LLC',
  },
};

export const liveWork: { name: string; url: string; what: string; more?: string }[] = [
  { name: 'Pakana', url: 'https://pakana.net', what: 'Construction payments and lien waivers for Clark County, Nevada, where the software never holds the money (in testing)', more: '/pakana/' },
  { name: 'Wash.Vegas', url: 'https://wash.vegas', what: 'A Las Vegas marketplace for car detailing, solar panel cleaning and housekeeping' },
  { name: 'Pakana Components', url: 'https://pakanacomponents.com', what: 'Ready-made building blocks other developers license for blockchain sign-in and payments' },
  { name: 'Lumenals', url: 'https://www.lumenals.com', what: 'A free space game that runs in a Chrome tab with no install, built on WebGPU' },
  { name: 'Lumenals Store', url: 'https://store.lumenals.com', what: 'A demo of my self-hosted online store platform, built to replace hosted platforms such as Volusion' },
  { name: 'Musubi Press', url: 'https://musubipress.com', what: 'A recipe website' },
  { name: 'Retrovibes.art', url: 'https://retrovibes.art', what: 'A site for commissioning artwork' },
  { name: 'Faceplant', url: 'https://faceplant.store', what: 'An online store for vegan lip balm' },
];
