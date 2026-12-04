import { PhoneCall, Bot, Send, Workflow, SquareKanban, MessagesSquare, House } from 'lucide-react';

// Each product is paired with an interactive demo in src/components/demos (same id).
// `variant` is the demo layout used on large screens; smaller screens always use the narrow layout.
// `span` places the card in the 6-column bento grid (xl and up); `wideFrom: 'md'` uses the wide
// layout from tablet width up (for full-width cards). `live` adds the product's live-demo link.
export const products = [
  {
    id: 'voice',
    variant: 'wide',
    span: 'xl:col-span-4',
    icon: PhoneCall,
    eyebrow: 'Voice AI agent',
    title: 'Riley, the AI Voice Receptionist',
    description:
      'Answers every call on the first ring, day or night. Riley triages emergencies, books the job and texts your on-call tech the details.',
    tags: ['24/7 answering', 'Emergency triage', 'Auto-booking', 'SMS dispatch'],
    cta: { label: 'Explore Riley', to: '/riley' },
    live: 'riley',
  },
  {
    id: 'agent',
    variant: 'narrow',
    span: 'xl:col-span-2',
    icon: Bot,
    eyebrow: 'Autonomous AI agent',
    title: 'AI Agents That Do the Work',
    description: 'Give it a goal in plain English. It plans the steps and works across your CRM, inbox and calendar until the task is done.',
    tags: ['Multi-step', 'Tool use', 'Your stack'],
    cta: { label: 'Build your agent', to: '/contact' },
  },
  {
    id: 'sofia',
    variant: 'wide',
    wideFrom: 'md',
    span: 'md:col-span-2 xl:col-span-6',
    icon: House,
    eyebrow: 'AI chat assistant · Real estate',
    title: 'Sofía, the AI Real Estate Assistant',
    description:
      'Greets every visitor on your website, shows listings with photos and video tours, books viewings and puts serious buyers straight in touch with the agent.',
    tags: ['Property showcase', 'Video tours', 'Viewing booking', 'Agent handoff'],
    cta: { label: 'Explore Sofía', to: '/sofia' },
    live: 'sofia',
  },
  {
    id: 'outreach',
    variant: 'narrow',
    span: 'xl:col-span-2',
    icon: Send,
    eyebrow: 'Outreach automation',
    title: 'AI Outreach Engine',
    description: 'Finds and verifies leads, researches each company, writes a personal email and sends it within safe daily limits.',
    tags: ['Lead cleaning', 'AI research', 'Autopilot sends'],
    cta: { label: 'Start outreach', to: '/contact' },
  },
  {
    id: 'workflow',
    variant: 'wide',
    span: 'xl:col-span-4',
    icon: Workflow,
    eyebrow: 'Workflow automation',
    title: 'Lead Routing on Autopilot',
    description:
      'AI scores every new lead from forms, ads and calls in seconds. Hot leads get booked, warm leads get nurtured, and your team gets alerted.',
    tags: ['AI lead scoring', 'Instant routing', 'SMS + email drips', 'Team alerts'],
    cta: { label: 'Automate a workflow', to: '/contact' },
  },
  {
    id: 'crm',
    variant: 'wide',
    span: 'xl:col-span-4',
    icon: SquareKanban,
    eyebrow: 'CRM automation',
    title: 'The Self-Driving Sales Pipeline',
    description:
      'Leads move from new to booked on their own as AI texts, calls and qualifies them. Your pipeline and revenue update in real time.',
    tags: ['GoHighLevel', 'Pipelines', 'Funnels', 'Auto follow-up'],
    cta: { label: 'Upgrade your CRM', to: '/contact' },
  },
  {
    id: 'chat',
    variant: 'narrow',
    span: 'xl:col-span-2',
    icon: MessagesSquare,
    eyebrow: 'Chat & SMS agent',
    title: 'Speed-to-Lead Chat Agent',
    description: 'Replies to website visitors in seconds, qualifies them and books the estimate straight into your calendar.',
    tags: ['Instant replies', 'Qualification', 'Booking'],
    cta: { label: 'Add to your site', to: '/contact' },
  },
];
