// Live Stripe Payment Links for the 50% deposit on each offer.
// Stripe account: thefirm.codes (Firm Solutions LLC). Created 2026-12-08.
// Keys match offer ids in site.ts.
export const depositLinks: Record<string, string> = {
  'architecture-review': 'https://book.stripe.com/7sY8wP36Vd36e7Cbdobsc07',
  'ai-agent-sprint': 'https://book.stripe.com/9B6bJ15f3bZ2aVq0yKbsc08',
  'stellar-integration': 'https://book.stripe.com/7sY4gz5f3d365B6gxIbsc09',
  'owned-growth-stack': 'https://book.stripe.com/fZu3cv8rfgfi7Je95gbsc0a',
};

// Older or shorter slugs that should still preselect the right offer on /start/?offer=...
export const offerAliases: Record<string, string> = {
  'agent-sprint': 'ai-agent-sprint',
  'growth-stack': 'owned-growth-stack',
};
