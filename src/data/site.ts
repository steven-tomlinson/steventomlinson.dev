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
  bookingUrl: '',
  description:
    'Software architect in Las Vegas with 30+ years of experience. I build new systems and improve the ones businesses depend on, using local AI tools that run on your own hardware, for a fixed price agreed up front.',
  // Microsoft Clarity project id (already in use on the old site). Empty disables it.
  clarityId: 'weqgr6h7hi',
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

export const liveWork = [
  { name: 'Wash.Vegas', url: 'https://wash.vegas', what: 'A Las Vegas marketplace for car detailing, solar panel cleaning and housekeeping' },
  { name: 'Pakana Components', url: 'https://pakanacomponents.com', what: 'Ready-made building blocks other developers license for blockchain sign-in and payments' },
  { name: 'Lumenals', url: 'https://www.lumenals.com', what: 'A free space game that runs in a Chrome tab with no install, built on WebGPU' },
  { name: 'Lumenals Store', url: 'https://store.lumenals.com', what: 'A demo of my self-hosted online store platform, built to replace hosted platforms such as Volusion' },
  { name: 'Musubi Press', url: 'https://musubipress.com', what: 'A recipe website' },
  { name: 'Retrovibes.art', url: 'https://retrovibes.art', what: 'A site for commissioning artwork' },
  { name: 'Faceplant', url: 'https://faceplant.store', what: 'An online store for vegan lip balm' },
];
