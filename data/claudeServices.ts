export interface TitledItem {
  title: string;
  description: string;
}

export const CLAUDE_METHOD: TitledItem[] = [
  { title: 'Embed', description: 'Forward-deployed engineers join your team to find where Claude can remove real work — not demo work.' },
  { title: 'Understand', description: 'We map workflows, data sources, access rules, and the success metrics a Claude system must hit.' },
  { title: 'Identify', description: 'We rank use cases by impact and feasibility, then pick the right pattern: RAG, agents, tool use, or document intelligence.' },
  { title: 'Build', description: 'We build on Claude with evaluation sets from day one, so prompts, retrieval, and tools are tested before rollout.' },
  { title: 'Integrate', description: 'We ship into your ERP, CRM, and internal tools with guardrails, access control, and observability in place.' },
  { title: 'Measure', description: 'We track accuracy, latency, cost, and business outcomes, and keep tuning the system as a managed service.' },
];

export const CLAUDE_PLATFORMS: TitledItem[] = [
  { title: 'Claude API', description: 'Direct access to Claude models for custom applications, agents, and integrations.' },
  { title: 'Claude Team & Enterprise', description: 'Rollout, enablement, and governance for teams using Claude day to day.' },
  { title: 'Amazon Bedrock', description: 'Claude inside your AWS account, with your VPC, IAM, and data residency controls.' },
  { title: 'Google Cloud Vertex AI', description: 'Claude on Google Cloud for teams standardised on GCP.' },
  { title: 'Microsoft Foundry', description: 'Claude for Azure and Microsoft 365–standardised organisations.' },
];

export const CLAUDE_OFFERINGS: TitledItem[] = [
  { title: 'Enterprise RAG & Knowledge Graphs', description: 'Grounded answers over your documents and systems, with citations and permission-aware retrieval.' },
  { title: 'Agentic Workflow Automation', description: 'Claude agents that use your tools (including via MCP) to complete multi-step business processes.' },
  { title: 'Legacy ERP / CRM Integration', description: 'Bringing Claude into the systems your operations already depend on.' },
  { title: 'Managed AI Operations & Evals', description: 'Ongoing evaluation, monitoring, cost control, and model upgrades after go-live.' },
];

export const DELIVERY_ACCELERATORS: TitledItem[] = [
  { title: 'Uniun — Knowledge & Graph-RAG Accelerator', description: 'Deployed into client document stores during engagements for long-context synthesis with Claude.' },
  { title: 'Searchex — Multilingual & Hinglish Search Framework', description: 'Hybrid retrieval and query rewriting with Claude for Indian and regional-language markets.' },
  { title: 'Agentic Assistant Practice', description: 'Our chatbot foundations, extended into production Claude assistants with tool use and guardrails.' },
  { title: 'Supply Chain Decision Support', description: 'Demand forecasting models paired with Claude-generated narrative reporting inside client ERPs.' },
  { title: 'Back-Office Workflow Automation (Payroll Studio)', description: 'Finance and HR document extraction, compliance checks, and workflow automation.' },
  { title: 'Operations Intelligence (Inventory)', description: 'Operational copilots and exception triage for manufacturing and distribution.' },
];
