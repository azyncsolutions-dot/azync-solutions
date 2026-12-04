/**
 * Sofía, the AI real estate chat assistant (built on Botpress). She greets website visitors,
 * shows listings in a photo carousel (with video tours and an "I'm interested" button), books
 * viewings from the agent's live calendar and puts buyers in touch with the agent.
 */
export const SOFIA = {
  scriptUrl: 'https://cdn.botpress.cloud/webchat/v3.7/inject.js',
  // The live chat mounts inside whichever element on the page has this id.
  chatId: 'sofia-live-chat',
  botId: '7d61a694-56b5-498e-a051-4020be0de6f8',
  clientId: '68d97cfd-1247-428e-9aa0-c0d5a173bc5c',
  // Based on the bot's published webchat settings (files.bpcontent.cloud/2025/12/23/15/20251223151852-6MYP1G6T.js),
  // shown in English and AZync blue, and embedded in the page instead of a floating bubble.
  configuration: {
    version: 'v2',
    botName: 'Sofía',
    botDescription: 'Real estate assistant',
    website: {},
    email: {},
    phone: {},
    termsOfService: {},
    privacyPolicy: {},
    color: '#106DFF',
    variant: 'solid',
    headerVariant: 'glass',
    themeMode: 'light',
    fontFamily: 'inter',
    radius: 3,
    feedbackEnabled: false,
    footer: '[⚡ by Botpress](https://botpress.com/?from=webchat)',
    soundEnabled: false,
    proactiveMessageEnabled: false,
    composerPlaceholder: 'Type your message…',
  },
};

// What Sofía can do in the live chat.
export const SOFIA_OPTIONS = [
  { title: 'View properties', desc: 'Browse listings with photos, details and video tours' },
  { title: 'Book a viewing', desc: "Pick a time from the agent's live calendar" },
  { title: 'Talk to the agent', desc: 'Get put in touch with the agent directly' },
];

// Sample listings, as in the live bot.
export const SOFIA_LISTINGS = [
  { id: 'villa', art: 'villa', title: 'Luxury villa in Miami', meta: '4 bedrooms · 3 baths' },
  { id: 'apartment', art: 'tower', title: 'Modern apartment in New York', meta: '6 bedrooms · 5 baths' },
  { id: 'starter', art: 'cottage', title: 'Affordable home in New York', meta: 'Simple and practical' },
];

// Scripted demo conversation (src/components/demos/PropertyDemo.jsx).
export const SOFIA_SCRIPT = {
  role: 'Real estate assistant',
  greet: "Hi! I'm Sofía, the agent's assistant. How can I help you today?",
  pick: 'Please choose an option:',
  chips: { props: 'View properties 🏠', agent: 'Talk to the agent 📞', visit: 'Book a viewing 📅' },
  tour: 'Video tour',
  interested: "I'm interested",
  when: 'Great choice! When would you like to visit?',
  slots: { sat: 'Sat · 11:00 AM', mon: 'Mon · 5:30 PM' },
  booked: 'Viewing booked',
  bookedNote: 'Check your email for the details.',
  handoff: "Of course! I've let the agent know. She'll be in touch with you shortly.",
  composer: 'Type your message…',
  hint: 'Tap an option above',
};
