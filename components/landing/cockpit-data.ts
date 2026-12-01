export type CockpitScenarioId = 'proposal' | 'refund' | 'migration';
export type CameraPreset = 'isometric' | 'overview' | 'gate';

export interface StageDetail {
  id: number;
  code: string;
  name: string;
  shortLabel: string;
  system: string;
  latency: string;
  payload: string;
  isGate?: boolean;
}

export interface ScenarioSpec {
  id: CockpitScenarioId;
  label: string;
  breadcrumb: string;
  interceptLabel: string;
  interceptPayload: {
    action: string;
    amount: string;
    status: string;
  };
  approvalSummary: string;
  rejectionSummary: string;
  auditRecord: string;
  stages: StageDetail[];
}

export const COCKPIT_SCENARIOS: Record<CockpitScenarioId, ScenarioSpec> = {
  proposal: {
    id: 'proposal',
    label: 'Gate $24k proposal',
    breadcrumb: 'qwenton / sales-ops / enterprise-sow',
    interceptLabel: 'Sensitive action intercepted before execution',
    interceptPayload: {
      action: 'SEND_PROPOSAL',
      amount: '$24,000',
      status: 'AWAITING_APPROVAL',
    },
    approvalSummary:
      'Enterprise proposal dispatched via Gmail and CRM webhook under audit digest sha256:7f83b165.',
    rejectionSummary:
      'Outbound proposal halted at server firewall. Draft preserved in sandbox without external send.',
    auditRecord: 'sha256:7f83b165',
    stages: [
      {
        id: 0,
        code: '01',
        name: 'Inbound trigger',
        shortLabel: 'Webhook lead',
        system: 'Inbound webhook',
        latency: '34 ms',
        payload: '{ account: "Acme Corp", contact: "s.chen@acme.com", seats: 45 }',
      },
      {
        id: 1,
        code: '02',
        name: 'Agent step',
        shortLabel: 'Lead enrichment',
        system: 'Knowledge + CRM lookup',
        latency: '620 ms',
        payload: '{ fitScore: 94, arrEstimate: "$18M", territory: "Enterprise East" }',
      },
      {
        id: 2,
        code: '03',
        name: 'Sensitive action',
        shortLabel: 'Draft $24k SOW',
        system: 'Proposal compiler',
        latency: '380 ms',
        payload: '{ action: "SEND_PROPOSAL", amount: "$24,000", recipient: "s.chen@acme.com" }',
      },
      {
        id: 3,
        code: '04',
        name: 'Approval Firewall interception',
        shortLabel: 'Mutation halted',
        system: 'Server boundary policy',
        latency: 'Held',
        payload: '{ status: "AWAITING_APPROVAL", gateRule: "AMOUNT_OVER_5000", digest: "sha256:7f83b165" }',
        isGate: true,
      },
      {
        id: 4,
        code: '05',
        name: 'Human approval or rejection',
        shortLabel: 'One-click review',
        system: 'Web / Slack / Telegram',
        latency: 'Waiting',
        payload: '{ reviewer: "alex@qwenton.internal", role: "Sales Director", decision: "PENDING" }',
        isGate: true,
      },
      {
        id: 5,
        code: '06',
        name: 'Final execution',
        shortLabel: 'Gmail + CRM API',
        system: 'Gmail + REST webhook',
        latency: '110 ms',
        payload: '{ status: "DISPATCHED_AFTER_APPROVAL", confirmationId: "OPP-90214" }',
      },
    ],
  },
  refund: {
    id: 'refund',
    label: 'Hold $49 refund',
    breadcrumb: 'qwenton / support-ops / refund-triage',
    interceptLabel: 'Sensitive action intercepted before execution',
    interceptPayload: {
      action: 'PROCESS_REFUND',
      amount: '$49.00',
      status: 'AWAITING_APPROVAL',
    },
    approvalSummary:
      'Billing credit memo $49.00 posted via billing webhook and Gmail reply sent under digest sha256:4c12a890.',
    rejectionSummary:
      'Refund credit cancelled at firewall. Internal support draft retained for manual tier-2 follow-up.',
    auditRecord: 'sha256:4c12a890',
    stages: [
      {
        id: 0,
        code: '01',
        name: 'Inbound trigger',
        shortLabel: 'Support ticket',
        system: 'Support webhook',
        latency: '28 ms',
        payload: '{ ticketId: "8921", orderId: "ORD-4492", customer: "alex@northstar.io" }',
      },
      {
        id: 1,
        code: '02',
        name: 'Agent step',
        shortLabel: 'Policy retrieval',
        system: 'Knowledge Hub search',
        latency: '510 ms',
        payload: '{ matchedSection: "Refund Policy 4.2", confidence: 0.96 }',
      },
      {
        id: 2,
        code: '03',
        name: 'Sensitive action',
        shortLabel: 'Stage $49 credit',
        system: 'Billing REST endpoint',
        latency: '240 ms',
        payload: '{ action: "PROCESS_REFUND", amount: "$49.00", customer: "alex@northstar.io" }',
      },
      {
        id: 3,
        code: '04',
        name: 'Approval Firewall interception',
        shortLabel: 'Mutation halted',
        system: 'Financial boundary gate',
        latency: 'Held',
        payload: '{ status: "AWAITING_APPROVAL", gateRule: "REFUND_OVER_20", digest: "sha256:4c12a890" }',
        isGate: true,
      },
      {
        id: 4,
        code: '05',
        name: 'Human approval or rejection',
        shortLabel: 'Lead review',
        system: 'Web / Slack / Telegram',
        latency: 'Waiting',
        payload: '{ reviewer: "support-lead@qwenton.internal", decision: "PENDING" }',
        isGate: true,
      },
      {
        id: 5,
        code: '06',
        name: 'Final execution',
        shortLabel: 'Billing + Gmail',
        system: 'Billing webhook + Gmail',
        latency: '145 ms',
        payload: '{ status: "REFUND_PROCESSED_AFTER_APPROVAL", creditId: "cr_4492_ok" }',
      },
    ],
  },
  migration: {
    id: 'migration',
    label: 'Pause SQL migration',
    breadcrumb: 'qwenton / data-ops / schema-migration',
    interceptLabel: 'Sensitive action intercepted before execution',
    interceptPayload: {
      action: 'ALTER_TABLE',
      amount: '1,420 rows',
      status: 'AWAITING_APPROVAL',
    },
    approvalSummary:
      'Warehouse schema migration committed via MCP database tool under DBA audit digest sha256:9e04d712.',
    rejectionSummary:
      'Destructive DDL mutation blocked in sandbox. Production database schema left untouched.',
    auditRecord: 'sha256:9e04d712',
    stages: [
      {
        id: 0,
        code: '01',
        name: 'Inbound trigger',
        shortLabel: 'Change event',
        system: 'Webhook / Notion spec',
        latency: '18 ms',
        payload: '{ table: "customer_billing", event: "SCHEMA_UPDATE", rows: 1420 }',
      },
      {
        id: 1,
        code: '02',
        name: 'Agent step',
        shortLabel: 'Migration planner',
        system: 'Sandbox validator',
        latency: '410 ms',
        payload: '{ dryRun: "SUCCESS", nullChecks: "PASSED", constraints: "VERIFIED" }',
      },
      {
        id: 2,
        code: '03',
        name: 'Sensitive action',
        shortLabel: 'Execute DDL SQL',
        system: 'MCP database tool',
        latency: '190 ms',
        payload: '{ action: "ALTER_TABLE", target: "customer_billing", requiresDBA: true }',
      },
      {
        id: 3,
        code: '04',
        name: 'Approval Firewall interception',
        shortLabel: 'Mutation halted',
        system: 'DBA security barrier',
        latency: 'Held',
        payload: '{ status: "AWAITING_APPROVAL", gateRule: "DESTRUCTIVE_DDL_POLICY", digest: "sha256:9e04d712" }',
        isGate: true,
      },
      {
        id: 4,
        code: '05',
        name: 'Human approval or rejection',
        shortLabel: 'Lead DBA review',
        system: 'Web / Slack / Telegram',
        latency: 'Waiting',
        payload: '{ reviewer: "dba-lead@qwenton.internal", decision: "PENDING" }',
        isGate: true,
      },
      {
        id: 5,
        code: '06',
        name: 'Final execution',
        shortLabel: 'Database commit',
        system: 'MCP server endpoint',
        latency: '220 ms',
        payload: '{ status: "COMMITTED_AFTER_APPROVAL", jobId: "MIG-44108" }',
      },
    ],
  },
};
