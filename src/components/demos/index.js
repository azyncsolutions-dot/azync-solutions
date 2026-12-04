import VoiceDemo from './VoiceDemo';
import AgentDemo from './AgentDemo';
import OutreachDemo from './OutreachDemo';
import WorkflowDemo from './WorkflowDemo';
import CrmDemo from './CrmDemo';
import ChatDemo from './ChatDemo';
import PropertyDemo from './PropertyDemo';

// Interactive product demos, keyed by product id (see src/data/products.js).
export const DEMOS = {
  voice: VoiceDemo,
  agent: AgentDemo,
  outreach: OutreachDemo,
  workflow: WorkflowDemo,
  crm: CrmDemo,
  chat: ChatDemo,
  sofia: PropertyDemo,
};
