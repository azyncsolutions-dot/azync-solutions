/**
 * Product films, auto-discovered from /products_video.
 *
 * To add a new film:
 *   1. Drop the .mp4 (or .webm) into /products_video — it shows up automatically.
 *   2. Run `npm run posters` to generate its poster, or put your own thumbnail at
 *      /products_video/posters/<same file name>.jpg|png|webp
 *   3. Optional: add a title/description below (otherwise the title comes from the file name).
 */
const files = import.meta.glob('/products_video/*.{mp4,webm,MP4,WEBM}', { eager: true, query: '?url', import: 'default' });
const posters = import.meta.glob('/products_video/posters/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' });

const VIDEO_META = {
  AZync_AI_Voice_Receptionist: {
    order: 1,
    tag: 'Voice AI',
    title: 'AI Voice Receptionist in Action',
    description: 'An after-hours HVAC call picked up on the first ring, transcribed live, triaged and booked as a job.',
    duration: '0:44',
  },
  AZync_Outreach_Engine: {
    order: 2,
    tag: 'Outreach automation',
    title: 'Cold Email That Runs Itself',
    description: 'Find and clean leads, let AI research every company and write, then send on autopilot with safe daily limits.',
    duration: '1:00',
  },
  'AZync-HVAC-Proposal-30s': {
    order: 3,
    tag: 'HVAC',
    title: 'The 11 PM Call Every HVAC Owner Misses',
    description: 'A 30-second look at why after-hours calls slip away, and how the AZync AI receptionist catches them.',
    duration: '0:30',
  },
  'AZync-Promo-60s-Voiceover': {
    order: 4,
    tag: 'Brand film',
    title: 'AZync in 60 Seconds',
    description: 'From missed calls and manual data entry to a pipeline that runs on autopilot. Narrated.',
    duration: '1:00',
    orientation: 'portrait',
  },
  Motion_Graphics_Showreel_Fiverr_1080p: {
    order: 5,
    tag: 'Motion design',
    title: 'Motion Graphics Showreel',
    description: 'Product videos, animated UI and kinetic typography, made in-house.',
    duration: '0:40',
  },
};

const baseName = (p) => p.split('/').pop().replace(/\.[^.]+$/, '');
const prettify = (s) =>
  s
    .replace(/[_-]+/g, ' ')
    .replace(/\b(1080p|720p|4k|\d+s)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

const posterByName = Object.fromEntries(Object.entries(posters).map(([p, url]) => [baseName(p), url]));

export const videos = Object.entries(files)
  .map(([path, src]) => {
    const id = baseName(path);
    const meta = VIDEO_META[id] || {};
    return {
      id,
      src,
      poster: posterByName[id] || null,
      title: meta.title || prettify(id),
      description: meta.description || '',
      tag: meta.tag || 'Product film',
      duration: meta.duration || null,
      orientation: meta.orientation || 'landscape',
      order: meta.order ?? 99,
    };
  })
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
