// Live Riley voice demo — visitors can talk to Riley in the browser.
export const RILEY_LIVE_URL = 'https://hvac-voice-agent-kappa.vercel.app/demo/';

// Main business phone line (shown on Contact page, footer, and in SEO structured data).
export const PHONE = { display: '+1 (929) 652-7430', tel: '+19296527430', schema: '+1-929-652-7430' };

// The same line on WhatsApp.
export const WHATSAPP_URL = 'https://wa.me/19296527430';

// Pages temporarily hidden from the site: removed from the navbar, footer, in-page links,
// sitemap and prerender, and their URLs redirect to Home. To bring a page back, delete it here.
export const HIDDEN_PAGES = ['/about', '/hire-us'];
export const isPageHidden = (path) => HIDDEN_PAGES.includes(path);

// Calendly booking page (embedded on /contact#book; all "Book a Call" buttons point there).
export const CALENDLY_URL = 'https://calendly.com/alishahzd025/30min';
