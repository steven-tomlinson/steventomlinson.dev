// One place to change contact details, the booking link and offer prices.

export const site = {
  name: 'Steven Tomlinson',
  role: 'Systems Architect',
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
    'Systems architect in Las Vegas. Fixed-scope architecture reviews, AI agent builds, Stellar integrations and owned-infrastructure setups.',
  // Microsoft Clarity project id (already in use on the old site). Empty disables it.
  clarityId: 'weqgr6h7hi',
};

// Experience line. Alternatives are listed in the PR for Steven to pick from.
export const experienceLine =
  'Writing software since a TRS-80 and a cassette deck. Building for the web since Notepad and FTP.';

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

// PRICES PENDING STEVEN'S CONFIRMATION (03-steventomlinson-dev.md, "Offers").
export const offers: Offer[] = [
  {
    id: 'architecture-review',
    name: 'Architecture Review',
    price: 'From $3,500',
    priceValue: 3500,
    duration: 'One system, two weeks',
    summary:
      'I look at one system end to end and tell you, in writing, what will break first, what it will cost to fix, and in what order to fix it.',
    forWho: [
      'A system that grew faster than its design and now scares people to change',
      'A modernization or cloud exit you want to start without a rewrite',
      'A .NET, PostgreSQL or SQL Server estate nobody fully understands anymore',
    ],
    youGet: [
      'Code, data and infrastructure review, plus short interviews with the people who run it',
      'A findings report ranked by risk and by cost to fix',
      'A fix plan your team can execute, sequenced so nothing has to stop',
      'A 90-minute walkthrough of the results',
    ],
  },
  {
    id: 'ai-agent-sprint',
    name: 'AI Agent Build Sprint',
    price: 'From $12,000',
    priceValue: 12000,
    duration: 'Four weeks',
    summary:
      'A working AI agent or MCP integration connected to your real systems, with the boundaries, approvals and logs that let you trust it in production.',
    forWho: [
      'Teams with a repetitive workflow that already lives in email, spreadsheets or tickets',
      'Products that want to expose their data or actions to Claude and other agents over MCP',
      'Anyone whose AI pilot works in a demo but not against real data',
    ],
    youGet: [
      'A scoped agent or MCP server in your repository, with tests',
      'Explicit tool permissions and human approval on anything that sends, pays or deletes',
      'Deployment on your own infrastructure and a runbook for operating it',
      'A handoff session with the developers who will own it',
    ],
  },
  {
    id: 'stellar-integration',
    name: 'Stellar / Web3 Integration',
    price: 'From $8,000',
    priceValue: 8000,
    duration: 'Typically three to four weeks',
    summary:
      'Stellar added to a product you already have: wallets and sign-in, payments, Soroban contracts, and multisig accounts with signer rules that match how your business approves money.',
    forWho: [
      'Products that need payments, escrow or approvals that both sides can verify',
      'Teams on .NET or JavaScript who want Stellar without rebuilding their app',
      'Projects that need per-customer or per-project accounts with multiple signers',
    ],
    youGet: [
      'Integration built and tested on TestNet first',
      'Account, signer and key-handling design written down before any code',
      'Reusable components (I maintain a Blazor component library for this)',
      'A MainNet go-live checklist, used only after your review',
    ],
    notIncluded:
      'Token issuance and anything that needs securities, money-transmission or legal sign-off. I will tell you when you need counsel.',
  },
  {
    id: 'owned-growth-stack',
    name: 'Owned Growth Stack',
    price: 'From $2,500',
    priceValue: 2500,
    duration: 'About one week',
    summary:
      'For a small business paying too many monthly subscriptions: open-source analytics, newsletter and contact tools installed on a server you own, connected to Stripe and your domain email.',
    forWho: [
      'Owners paying for a CRM, an email platform and analytics they barely use',
      'Businesses that want their customer list and numbers on their own server',
      'Anyone already on a small VPS or willing to run one for about the cost of a lunch a month',
    ],
    youGet: [
      'Cookie-free analytics (Umami), a newsletter (listmonk) and a simple pipeline sheet or CRM',
      'Stripe payments and domain email (Resend or Cloudflare Email Routing) wired in',
      'Backups, memory limits and updates set up so the server stays healthy',
      'A one-page guide and a recorded walkthrough',
    ],
  },
];

export const liveWork = [
  { name: 'Wash.Vegas', url: 'https://wash.vegas', what: 'Local services marketplace with Stripe payouts to providers' },
  { name: 'Pakana Components', url: 'https://pakanacomponents.com', what: 'Blazor component library for Stellar identity and payments' },
  { name: 'Musubi Press', url: 'https://musubipress.com', what: 'Recipe publication on Cloudflare' },
  { name: 'Retrovibes.art', url: 'https://retrovibes.art', what: 'Art commissions site on Cloudflare' },
  { name: 'Faceplant', url: 'https://faceplant.store', what: 'Direct-to-consumer store for vegan lip balm' },
];
