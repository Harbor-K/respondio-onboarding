// Content for the stories, screens and prototype. Copy is illustrative, not respond.io's.
// WhatsApp requirements come from respond.io's help centre (see README, Task 1, Issue 1).

export const CATALOG = [
  { name: 'WhatsApp Business Platform (API)', channel: 'whatsapp', badge: 'Popular', description: 'Connect WhatsApp Business API via Facebook to enable seamless customer conversations.' },
  { name: 'TikTok', channel: 'tiktok', badge: 'Beta', badgeTone: 'info', description: 'Connect TikTok Business Messaging to engage with a whole new audience.' },
  { name: 'Facebook Messenger', channel: 'messenger', badge: 'Popular', description: 'Connect Facebook Messenger to engage with your customers.' },
  { name: 'Instagram', channel: 'instagram', description: 'Connect Instagram to reply to private messages.' },
  { name: 'Telegram', channel: 'telegram', description: 'Connect a Telegram Bot to support customers in real time.' },
  { name: 'Viber', channel: 'viber', description: 'Connect a Viber Bot for customer support on Viber.' },
  { name: 'LINE', channel: 'line', description: 'Connect a LINE Official Account to reply on LINE.' },
  { name: 'WeChat', channel: 'wechat', description: 'Connect a WeChat Official Account.' },
  { name: 'WhatsApp Cloud API', channel: 'whatsapp', description: 'Connect WhatsApp Cloud API and manage messages in one inbox.' },
  { name: 'Custom Channel', channel: 'custom', description: 'Connect any channel not natively available in respond.io.' },
];

export const OTHER_CHANNELS = CATALOG.filter((c) => !c.name.startsWith('WhatsApp'));

export const WHATSAPP_PATHS = [
  {
    value: 'coexistence',
    title: 'I already chat with customers in the WhatsApp Business app',
    description: 'Connect the same number. You keep using the app on your phone, and new messages also arrive in respond.io.',
    facts: ['Keep your number and the app', 'Customers see no change'],
    pathName: 'WhatsApp Business app (Coexistence)',
  },
  {
    value: 'api',
    title: 'I’ll use a new number, or one that isn’t on WhatsApp yet',
    description: 'Connect it through the WhatsApp Business Platform (API). Best for teams that only reply from respond.io.',
    facts: ['Replies only from respond.io', 'Verify the number by SMS or call'],
    pathName: 'WhatsApp Business Platform (API)',
  },
];

export const REQUIREMENTS = {
  coexistence: [
    { id: 'version', label: 'WhatsApp Business app is version 2.24.17 or later', help: 'Update it from the App Store or Google Play first.' },
    { id: 'agent', label: 'No Meta Business Agent is set up on this number', help: 'Coexistence can’t be turned on while one is active.' },
    { id: 'phone', label: 'You’ll open the app on your phone at least every 14 days', help: 'Coexistence needs the app to stay in use.' },
  ],
  api: [
    { id: 'removed', label: 'This number isn’t used in a WhatsApp app', help: 'If it is, it stops working in the app once it’s connected here.' },
    { id: 'otp', label: 'You can get an SMS or call on this number', help: 'Meta sends a code to verify it.' },
    { id: 'name', label: 'Your display name matches your business', help: 'Meta can reject the names of people or generic words.' },
  ],
};

export const RESULTS = {
  coexistence: {
    failed: {
      title: 'WhatsApp couldn’t be connected',
      reason: 'Meta couldn’t link your WhatsApp Business app. The app on your phone may be older than version 2.24.17.',
      steps: ['Update WhatsApp Business on your phone.', 'Come back here and select Try again.'],
      actionLabel: 'Try again',
      secondaryLabel: 'Use a new number instead',
    },
  },
  api: {
    failed: {
      title: 'WhatsApp couldn’t be connected',
      reason: 'This number is still registered in a WhatsApp app, so Meta stopped the setup.',
      steps: ['Delete the account from WhatsApp on your phone, or use another number.', 'Come back here and select Try again.'],
      actionLabel: 'Try again',
      secondaryLabel: 'I use the WhatsApp Business app',
    },
  },
  success: {
    title: 'WhatsApp is connected',
    reason: 'New WhatsApp messages now arrive in your respond.io Inbox.',
    actionLabel: 'Send a test message',
    secondaryLabel: 'Back to checklist',
  },
};

export const FLOW_STEPS = ['Your WhatsApp', 'Check', 'Connect'];

export const ONBOARDING_TASKS = [
  { id: 'channels', title: 'Connect Channels to unify messaging and calls' },
  { id: 'lifecycle', title: 'Learn how Lifecycle helps turn potential buyers into customers' },
  { id: 'ai', title: 'Set up AI Agents to lighten your team’s workload' },
  { id: 'team', title: 'Invite teammates to collaborate on chats' },
];
