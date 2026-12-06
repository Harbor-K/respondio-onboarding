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

// After, Channels page: "Where do customers message you now?" One answer per app people know.
// WhatsApp is one answer and one card; its two Meta options come on the next screen.
export const APPS = [
  { value: 'whatsapp', name: 'WhatsApp', channel: 'whatsapp', description: 'Reply to WhatsApp messages from respond.io. Next, we help you pick how to connect.' },
  { value: 'messenger', name: 'Facebook Messenger', channel: 'messenger', description: CATALOG[2].description },
  { value: 'instagram', name: 'Instagram', channel: 'instagram', description: CATALOG[3].description },
  { value: 'tiktok', name: 'TikTok', channel: 'tiktok', description: CATALOG[1].description },
  { value: 'telegram', name: 'Telegram', channel: 'telegram', description: CATALOG[4].description },
  { value: 'line', name: 'LINE', channel: 'line', description: CATALOG[6].description },
  { value: 'viber', name: 'Viber', channel: 'viber', description: CATALOG[5].description },
  { value: 'wechat', name: 'WeChat', channel: 'wechat', description: CATALOG[7].description },
];
export const NO_APP = { value: 'none', name: 'None of these yet' };
// Channels that aren't an answer to the question still show under "All channels".
export const MORE_CHANNELS = [CATALOG[9]];

// After, Connect WhatsApp: "Do you reply to customers from the WhatsApp Business app now?"
// Each answer recommends one path.
export const SITUATIONS = [
  {
    value: 'app',
    name: 'Yes, I reply from the app',
    description: 'Keep my number and chats.',
    channel: 'whatsapp',
    path: 'coexistence',
  },
  {
    value: 'none',
    name: 'No, not on WhatsApp yet',
    description: 'I’ll use a new number.',
    channel: 'calls',
    path: 'api',
  },
];

// Meta's product names stay, but only as small grey text under plain words.
export const PATHS = {
  coexistence: {
    name: 'Keep using the app',
    short: 'Coexistence',
    tech: 'Meta calls this Coexistence',
    oneLine: 'Connect the number you use now.',
    compare: [
      { label: 'Number', value: 'Same number', good: true },
      { label: 'Old chats', value: 'They stay', good: true },
      { label: 'Reply from the phone app', value: 'Still works', good: true },
    ],
  },
  api: {
    name: 'Use a new number',
    short: 'API',
    tech: 'Meta calls this the WhatsApp Business Platform (API)',
    oneLine: 'Connect a new number that isn’t on WhatsApp.',
    compare: [
      { label: 'Number', value: 'New number needed', good: false },
      { label: 'Old chats', value: 'None (fresh start)', good: false },
      { label: 'Reply from the phone app', value: 'No, only in respond.io', good: false },
    ],
  },
};

// Iteration 1: the answer marks one way "Recommended" and says which answer it came from
// (a tester didn't know who "Recommended for you" was for).
export const RECOMMEND_BASIS = {
  app: 'Because you said “Yes, I reply from the app”',
  none: 'Because you said “No, not on WhatsApp yet”',
};

// Iteration 1: only the checks people can say yes to right now, in plain words. Version numbers,
// Meta's Business Agent and the 14-day rule confused a tester; they moved to GOOD_TO_KNOW.
// Each item has a one-line fix that shows while it isn't ticked.
export const REQUIREMENTS = {
  coexistence: [
    { id: 'update', label: 'I updated the WhatsApp Business app on my phone', fix: 'Just update it in the App Store or Google Play.' },
    { id: 'otp', label: 'My phone with this number is with me', fix: 'The code comes by SMS.' },
  ],
  api: [
    { id: 'removed', label: 'This number isn’t used on WhatsApp', fix: 'If you use it now, pick “Keep using the app”.' },
    { id: 'otp', label: 'My phone with this number is with me', fix: 'The code comes by SMS.' },
  ],
};

// Folded under "Good to know": only needed when something goes wrong.
export const GOOD_TO_KNOW = {
  coexistence: [
    'After you connect, open the phone app at least once every 2 weeks, or the connection can stop.',
    'If Meta Business AI (auto-reply) is on in the phone app, turn it off first.',
  ],
  api: ['Use your shop or company name for the profile, not a person’s name.'],
};

// Said before Meta's pop-up (a tester expected the WhatsApp app to open and wasn't sure it worked).
export const WHAT_HAPPENS = [
  'Meta’s window opens on top of this page. The WhatsApp app won’t open.',
  'Enter the 6-digit code from the SMS on your phone, and you’re done.',
];

// What Meta's mock shows, reused on the "connected" result.
export const META_FACTS = { business: 'My Online Shop', phone: '+65 •••• 4821' };

export const RESULTS = {
  failed: {
    title: 'WhatsApp isn’t connected yet',
    reason: 'The verification code from Meta wasn’t entered before it expired.',
    steps: ['Keep your phone with you.', 'Select Try again and enter the new code as soon as it arrives.'],
    actionLabel: 'Try again',
  },
  success: {
    title: 'WhatsApp is connected',
    reason: 'Last step: check that messages arrive in your Inbox.',
    actionLabel: 'Send a test message',
    secondaryLabel: 'I’ll do it later',
  },
};

export const ONBOARDING_TASKS = [
  { id: 'channels', title: 'Connect Channels to unify messaging and calls' },
  { id: 'lifecycle', title: 'Learn how Lifecycle helps turn potential buyers into customers' },
  { id: 'ai', title: 'Set up AI Agents to lighten your team’s workload' },
  { id: 'team', title: 'Invite teammates to collaborate on chats' },
];
