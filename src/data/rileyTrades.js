import { Fan, Droplets, Zap, House, Smile, Car } from 'lucide-react';

/**
 * Scripted sample calls for the Riley call demo, per trade. The visitor's business
 * name (or the trade's sample name) is put into Riley's greeting.
 * Each trade has three calls: urgent, routine and after hours.
 */
export const TRADES = [
  {
    id: 'hvac',
    label: 'HVAC',
    icon: Fan,
    sample: 'Northside Heating & Air',
    notify: 'Tech notified',
    calls: [
      { id: 'urgent', label: 'AC emergency', short: 'Emergency', urgent: true, slot: 'Today · 2:30 PM', ask: "Our AC stopped working and it's 94° inside.", answer: "I'll mark this urgent. A technician can be there at 2:30 today.", thanks: 'Perfect, thank you!' },
      { id: 'routine', label: 'Furnace tune-up', short: 'Tune-up', slot: 'Thu · 10:00 AM', ask: "I'd like a furnace tune-up before winter.", answer: 'Happy to help. Thursday at 10 AM is open. Shall I book it?', thanks: 'Yes, Thursday works.' },
      { id: 'afterhours', label: 'After-hours leak', short: 'After hours', urgent: true, slot: 'Tomorrow · 7:30 AM', ask: 'Water is leaking from my AC unit.', answer: "Switch it off at the thermostat. I'll book our first slot, 7:30 AM.", thanks: 'Great, thanks!' },
    ],
  },
  {
    id: 'plumbing',
    label: 'Plumbing',
    icon: Droplets,
    sample: 'Summit Plumbing Co.',
    notify: 'Plumber notified',
    calls: [
      { id: 'urgent', label: 'Burst pipe', short: 'Emergency', urgent: true, slot: 'Today · 1:15 PM', ask: 'A pipe just burst under my kitchen sink!', answer: 'Shut the valve under the sink. A plumber can be there by 1:15 today.', thanks: 'Okay, doing that now. Thanks!' },
      { id: 'routine', label: 'Water heater quote', short: 'Quote', slot: 'Wed · 9:00 AM', ask: 'My water heater is old. Can I get a quote?', answer: 'Of course. Wednesday at 9 AM is free for an estimate. Book it?', thanks: 'Yes, please.' },
      { id: 'afterhours', label: 'After-hours overflow', short: 'After hours', urgent: true, slot: 'Tomorrow · 7:00 AM', ask: "My toilet is overflowing and won't stop.", answer: "Turn the valve behind the toilet. I'll book our first slot, 7:00 AM.", thanks: 'Thank you!' },
    ],
  },
  {
    id: 'electrical',
    label: 'Electrical',
    icon: Zap,
    sample: 'BrightLine Electric',
    notify: 'Electrician notified',
    calls: [
      { id: 'urgent', label: 'Power outage', short: 'Outage', urgent: true, slot: 'Today · 3:00 PM', ask: 'Half my house just lost power.', answer: 'Check the breaker panel first. An electrician can come at 3:00 today.', thanks: 'Great, see you then.' },
      { id: 'routine', label: 'New outlets', short: 'Install', slot: 'Fri · 11:00 AM', ask: "I'd like two outlets added in my garage.", answer: 'Sure. Friday at 11 AM is open for that. Shall I book it?', thanks: 'Friday is perfect.' },
      { id: 'afterhours', label: 'Sparking outlet', short: 'After hours', urgent: true, slot: 'On-call · within 1 hour', ask: 'An outlet sparked and smells like burning.', answer: "Switch off that breaker. I'm alerting our on-call electrician now.", thanks: 'Thank you so much.' },
    ],
  },
  {
    id: 'roofing',
    label: 'Roofing',
    icon: House,
    sample: 'Peak Roofing',
    notify: 'Crew notified',
    calls: [
      { id: 'urgent', label: 'Storm leak', short: 'Leak', urgent: true, slot: 'Today · 4:00 PM', ask: "The storm damaged my roof and it's leaking.", answer: "I'll flag this urgent. A crew can tarp it today at 4 PM.", thanks: "Thank you, that's a relief." },
      { id: 'routine', label: 'Roof inspection', short: 'Inspection', slot: 'Mon · 10:00 AM', ask: 'I need a roof inspection before selling my house.', answer: 'Happy to help. Monday at 10 AM is open. Shall I book it?', thanks: 'Monday works.' },
      { id: 'afterhours', label: 'Wind damage', short: 'After hours', urgent: true, slot: 'Tomorrow · 7:30 AM', ask: 'Shingles blew off and rain is coming tonight.', answer: "I'll alert our on-call crew and book first light, 7:30 AM.", thanks: 'Perfect, thanks.' },
    ],
  },
  {
    id: 'dental',
    label: 'Dental',
    icon: Smile,
    sample: 'Bright Smile Dental',
    notify: 'Clinic notified',
    calls: [
      { id: 'urgent', label: 'Cracked tooth', short: 'Urgent', urgent: true, slot: 'Today · 11:30 AM', ask: 'I cracked a tooth and it really hurts.', answer: "I'm sorry. I can fit you in today at 11:30 for an urgent visit.", thanks: "Yes, I'll be there." },
      { id: 'routine', label: 'Cleaning', short: 'Cleaning', slot: 'Tue · 2:00 PM', ask: "I'd like to book a cleaning.", answer: 'Of course. Tuesday at 2 PM is free. Shall I book it?', thanks: 'Tuesday works.' },
      { id: 'afterhours', label: 'Lost crown', short: 'After hours', slot: 'Tomorrow · 8:00 AM', ask: 'My crown fell out. What should I do?', answer: "Keep it safe and avoid chewing there. I'll book 8:00 AM tomorrow.", thanks: 'Thank you!' },
    ],
  },
  {
    id: 'auto',
    label: 'Auto repair',
    icon: Car,
    sample: 'Precision Auto Care',
    notify: 'Shop notified',
    calls: [
      { id: 'urgent', label: 'Breakdown', short: 'Breakdown', urgent: true, slot: 'Today · 3:00 PM', ask: "My car won't start and I'm stuck at work.", answer: "I'll mark this urgent. Our tow partner can pick it up at 3 today.", thanks: 'That would be great.' },
      { id: 'routine', label: 'Oil & brakes', short: 'Service', slot: 'Sat · 9:00 AM', ask: 'I need an oil change and a brake check.', answer: 'Sure. Saturday at 9 AM is open. Shall I book it?', thanks: "Saturday's perfect." },
      { id: 'afterhours', label: 'Warning light', short: 'After hours', slot: 'Tomorrow · 8:00 AM', ask: 'My check engine light just came on.', answer: "If it isn't flashing, it's safe to drive. I'll book 8:00 AM tomorrow.", thanks: 'Great, thanks.' },
    ],
  },
];

export const DEFAULT_TRADE = 'hvac';
export const BUSINESS_NAME_MAX = 40;

const CALLERS = [
  { name: 'Maria J.', initials: 'MJ' },
  { name: 'Dan B.', initials: 'DB' },
  { name: 'Priya S.', initials: 'PS' },
];
const URGENT = { label: 'Urgent', tone: 'bg-red-50 text-red-600 ring-red-200' };
const ROUTINE = { label: 'Routine', tone: 'bg-blue-50 text-az-blue ring-blue-200' };

export const getTrade = (id) => TRADES.find((t) => t.id === id) || TRADES[0];

/** The demo scenarios for a trade, with Riley greeting callers as `businessName`. */
export const buildScenarios = (tradeId, businessName) => {
  const trade = getTrade(tradeId);
  const name = businessName || trade.sample;
  return trade.calls.map((c, i) => ({
    id: c.id,
    label: c.label,
    short: c.short,
    caller: CALLERS[i % CALLERS.length],
    priority: c.urgent ? URGENT : ROUTINE,
    slot: c.slot,
    lines: [
      ['riley', c.id === 'afterhours' ? `${name}, this is Riley. We're closed, but I can help right now.` : `${name}, this is Riley. How can I help?`],
      ['caller', c.ask],
      ['riley', c.answer],
      ['caller', c.thanks],
    ],
  }));
};
