// Content for the stories, screens and prototype. Catalog copy is respond.io's (read from the app on 5 Dec 2026);
// the After copy is the proposal.
// WhatsApp requirements come from respond.io's help centre (see README, Task 1, Issue 1).

export const CATALOG = [
  { name: 'WhatsApp Business Platform (API)', channel: 'whatsapp', badge: 'Popular', badgeIcon: 'medal-star', description: 'Connect WhatsApp Business API via Facebook to enable seamless customer engagement and support.' },
  { name: 'TikTok', channel: 'tiktok', badge: 'Beta', badgeTone: 'info', description: 'Connect TikTok Business Messaging to engage with a whole new audience from TikTok.' },
  { name: 'Facebook Messenger', channel: 'messenger', badge: 'Popular', badgeIcon: 'medal-star', description: 'Connect Facebook Messenger to engage with your customers on the world\u2019s largest social media platform.' },
  { name: 'Instagram', channel: 'instagram', description: 'Connect Instagram to reply to private messages and build strong brand connections.' },
  { name: 'Telegram', channel: 'telegram', description: 'Connect Telegram Bot to provide real-time support when customers reach out.' },
  { name: 'Viber', channel: 'viber', description: 'Connect Viber Bot to enable customer support and engagement on Viber.' },
  { name: 'LINE', channel: 'line', description: 'Connect LINE Official Account to provide timely support to your customers on LINE.' },
  { name: 'WeChat', channel: 'wechat', description: 'Connect WeChat Official Account for customer engagement, brand promotion, and seamless communication.' },
  { name: 'WhatsApp Cloud API', channel: 'meta', description: 'Connect WhatsApp Cloud API and manage your messages easily in one centralized inbox.' },
  { name: 'Custom Channel', channel: 'custom', description: 'Connect any channels not natively available in respond.io to expand your messaging capabilities.' },
];

export const OTHER_CHANNELS = CATALOG.filter((c) => !c.name.startsWith('WhatsApp'));

// Screen 1: "How do you talk to customers right now?" Each answer recommends one path.
export const SITUATIONS = [
  {
    value: 'app',
    name: 'In the WhatsApp Business app',
    description: 'I already reply to customers from the app on my phone.',
    channel: 'whatsapp',
    path: 'coexistence',
  },
  {
    value: 'none',
    name: 'Not on WhatsApp yet',
    description: 'I don’t talk to customers on WhatsApp today.',
    channel: 'calls',
    path: 'api',
  },
];

export const PATHS = {
  coexistence: {
    name: 'Connect the app as it is',
    tech: 'Coexistence',
    keeps: 'Keeps your number and chats. You can still reply from the app.',
    reason: 'You chat with customers in the WhatsApp Business app, so we recommend this. Your number and chats stay as they are.',
  },
  api: {
    name: 'Connect a new number',
    tech: 'WhatsApp Business Platform (API)',
    keeps: 'Needs a number that isn’t in a WhatsApp app. Replies only from respond.io.',
    reason: 'You don’t use WhatsApp with customers yet, so we recommend a new number. Nothing on your phone changes.',
  },
};

// Requirements from respond.io's help centre (README, Task 1, Issue 1 [Docs]).
// Each item has a one-line fix that shows while it isn't ticked.
export const REQUIREMENTS = {
  coexistence: [
    { id: 'version', label: 'WhatsApp Business app is version 2.24.17 or later', fix: 'Update WhatsApp Business from the App Store or Google Play, then come back.' },
    { id: 'agent', label: 'No Meta Business Agent is turned on for this number', fix: 'Turn the Business Agent off first. Coexistence can’t start while it’s on.' },
    { id: 'open', label: 'You’ll open the app at least once every 14 days', fix: 'Coexistence needs the app in use. If you can’t, connect a new number instead.' },
    { id: 'otp', label: 'This number can get an SMS or a call', fix: 'Meta sends a code to this number. Keep the phone with you.' },
  ],
  api: [
    { id: 'removed', label: 'This number isn’t registered in a WhatsApp app', fix: 'Delete the account in WhatsApp on your phone first, or use another number.' },
    { id: 'otp', label: 'This number can get an SMS or a call', fix: 'Meta sends a code to this number. Keep the phone with you.' },
    { id: 'name', label: 'Your display name follows Meta’s rules', fix: 'Use your business name, not a person’s name or a generic word.' },
  ],
};

export const RESULTS = {
  failed: {
    title: 'WhatsApp isn’t connected yet',
    reason: 'The verification code from Meta wasn’t entered before it expired.',
    steps: ['Keep your phone with you.', 'Select Try again and enter the new code as soon as it arrives.'],
    actionLabel: 'Try again',
  },
  success: {
    title: 'WhatsApp is connected',
    reason: 'Send yourself a test message to see how a customer conversation arrives in your Inbox.',
    actionLabel: 'Send a test message',
    secondaryLabel: 'Back to checklist',
  },
};

export const ONBOARDING_TASKS = [
  { id: 'channels', title: 'Connect Channels to unify messaging and calls' },
  { id: 'lifecycle', title: 'Learn how Lifecycle helps turn potential buyers into customers' },
  { id: 'ai', title: 'Set up AI Agents to lighten your team’s workload' },
  { id: 'team', title: 'Invite teammates to collaborate on chats' },
];
