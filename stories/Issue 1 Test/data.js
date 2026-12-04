// Sample content for the Issue 1 Test stories. Copy is illustrative, not respond.io's.

export const WHATSAPP_REQUIREMENTS = [
  {
    id: 'app',
    label: 'Number removed from the WhatsApp Business app',
    help: 'A number still registered in the app can stop the Meta step.',
  },
  {
    id: 'otp',
    label: 'You can receive an SMS or call on this number',
    help: 'Meta sends a one-time code to verify it.',
  },
  {
    id: 'name',
    label: 'Display name follows Meta’s naming rules',
    help: 'It should match your business, not a person or a generic word.',
  },
];

// "Before": every channel shown with the same weight, as in the catalog reviewed in Task 1.
export const CATALOG_BEFORE = [
  { name: 'WhatsApp Business Platform (API)', initial: 'W', badge: 'Popular', badgeTone: 'popular', description: 'Connect a WhatsApp number through Meta.' },
  { name: 'TikTok', initial: 'T', badge: 'Beta', badgeTone: 'neutral', description: 'Reply to TikTok direct messages.' },
  { name: 'Facebook Messenger', initial: 'F', badge: 'Popular', badgeTone: 'popular', description: 'Connect a Facebook Page.' },
  { name: 'Telegram', initial: 'T', description: 'Connect a Telegram bot.' },
  { name: 'Viber', initial: 'V', description: 'Connect a Viber bot.' },
  { name: 'LINE', initial: 'L', description: 'Connect a LINE Official Account.' },
  { name: 'WhatsApp Cloud API', initial: 'W', description: 'Connect a WhatsApp number through Meta.' },
  { name: 'Custom Channel', initial: 'C', description: 'Connect any channel through the API.' },
];

// "After": one recommended start, the rest kept one click away.
export const RECOMMENDED_CHANNEL = {
  name: 'WhatsApp Business Platform (API)',
  initial: 'W',
  badge: 'Start here',
  badgeTone: 'recommended',
  description: 'Most teams start here. You’ll need a phone number you can verify.',
};

export const OTHER_CHANNELS = ['Facebook Messenger', 'Instagram', 'TikTok', 'Telegram', 'Viber', 'LINE', 'Email', 'Custom Channel'];
