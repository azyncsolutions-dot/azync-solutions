import { VoiceAgent } from './compositions/VoiceAgent';
import { AIAgent } from './compositions/AIAgent';
import { OutreachEngine } from './compositions/OutreachEngine';
import { WorkflowAutomation } from './compositions/WorkflowAutomation';
import { CRMPipeline } from './compositions/CRMPipeline';
import { ChatAgent } from './compositions/ChatAgent';
import { HeroCore } from './compositions/HeroCore';

const FPS = 30;
const WIDE = [1280, 720];
const NARROW = [640, 720];

/**
 * Every live animation on the site, played in-page by @remotion/player.
 * `variants` are composition sizes in px; `posterFrame` is the still shown
 * when the visitor prefers reduced motion.
 */
export const COMPOSITIONS = {
  hero: {
    component: HeroCore,
    durationInFrames: 20 * FPS,
    fps: FPS,
    variants: { square: [640, 640] },
    posterFrame: 2 * FPS,
  },
  voice: {
    component: VoiceAgent,
    durationInFrames: 12 * FPS,
    fps: FPS,
    variants: { wide: WIDE, narrow: NARROW },
    posterFrame: 10.8 * FPS,
  },
  agent: {
    component: AIAgent,
    durationInFrames: 12 * FPS,
    fps: FPS,
    variants: { narrow: NARROW },
    posterFrame: 6 * FPS,
  },
  outreach: {
    component: OutreachEngine,
    durationInFrames: 12 * FPS,
    fps: FPS,
    variants: { narrow: NARROW },
    posterFrame: 6.6 * FPS,
  },
  workflow: {
    component: WorkflowAutomation,
    durationInFrames: 12 * FPS,
    fps: FPS,
    variants: { wide: WIDE, narrow: NARROW },
    posterFrame: 9.8 * FPS,
  },
  crm: {
    component: CRMPipeline,
    durationInFrames: 12 * FPS,
    fps: FPS,
    variants: { wide: WIDE, narrow: NARROW },
    posterFrame: 7 * FPS,
  },
  chat: {
    component: ChatAgent,
    durationInFrames: 12 * FPS,
    fps: FPS,
    variants: { narrow: NARROW },
    posterFrame: 10.5 * FPS,
  },
};
