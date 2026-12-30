export interface BrandRanking {
  brand_id: string;
  brand_name: string;
  segment: string;
  scores: Record<string, number>;
  weighted_score: number;
  is_selected: boolean;
  wedge_reason: string;
  primary_pain: string;
}

export interface ObjectionItem {
  id: string;
  owner: string;
  objection: string;
  proof_source: string;
  rebuttal: string;
}

export interface BuyingRole {
  role: string;
  kpi: string;
  fear: string;
  dream_value: string;
}

export interface PilotWeek {
  week: string;
  title: string;
  deliverables: string[];
  owner: string;
}

export interface ExitGate {
  gate_id: string;
  metric: string;
  target: string;
  benchmark: string;
}

export interface RetentionLoop {
  loop_id: string;
  cadence: string;
  name: string;
  trigger: string;
  stickiness: string;
}

export interface ProductUpgrade {
  id: string;
  evidence: string;
  gap: string;
  upgrade: string;
}

export interface ExpansionWave {
  wave_id: string;
  period: string;
  scope: string;
  hospitals: number;
  monthly_assets: number;
  monthly_credits: number;
  monthly_saving_vnd: number;
  workflow_saving_pct: number;
  milestone: string;
}

export interface UnitCredits {
  legal_gate_cr: number;
  text_draft_cr: number;
  local_rewrite_cr: number;
  agent_audit_cr: number;
  seedream_image_cr: number;
  eleven_v4_voice_cr: number;
  naive_full_rerun_cr: number;
}

export interface WorkflowNodeSummary {
  id: string;
  type: string;
  label: string;
  x: number;
  y: number;
}

export interface WorkflowEdgeSummary {
  id: string;
  source: string;
  target: string;
  port?: string;
}

export interface Day5Report {
  schema: string;
  day: number;
  selected_brand: string;
  upstream_source_mode: string;
  upstream_evidence: {
    day1: {
      brand_name: string;
      sku_count: number;
      compliance_rules: number;
      live_net_credits: number;
      seedream_image_credits: number;
      eleven_v4_credits: number;
      live_image_delta_e00: number;
    };
    day2: {
      confirmed_hypotheses: number;
      probes_executed: number;
      probe_credits_spent: number;
      text_node_credits: number;
      agent_node_credits: number;
      agent_vs_text_cost_ratio: number;
      tool_trace: string;
    };
    day3: {
      benchmark_cases: number;
      judge_v2_kappa: number;
      paired_bootstrap_p_value: number;
      tier_routing_saving_pct: number;
    };
    day4: {
      backlog_processed: number;
      repaired_verified_pass: number;
      zero_credit_repaired: number;
      total_repair_credits: number;
      naive_rerun_credits: number;
      credit_saving_pct: number;
      circuit_breaker_cap_credits: number;
    };
  };
  brand_matrix: {
    weights: Record<string, number>;
    selected_brand_id: string;
    selected_brand_name: string;
    rankings: BrandRanking[];
  };
  objections: ObjectionItem[];
  buying_center: BuyingRole[];
  pilot_schedule: PilotWeek[];
  pilot_exit_gates: ExitGate[];
  retention_loops: RetentionLoop[];
  product_roadmap: ProductUpgrade[];
  unit_credits: UnitCredits;
  pilot_roi_baseline: {
    total_assets_month: number;
    dream_total_credits: number;
    naive_unoptimized_credits: number;
    workflow_credit_saving_pct: number;
    dream_cost_vnd: number;
    agency_cost_vnd: number;
    net_saving_vnd: number;
    saving_pct_vs_agency: number;
    hours_saved_month: number;
    sla_reduction_pct: number;
  };
  expansion_waves: ExpansionWave[];
  workflow_summary: {
    file: string;
    name: string;
    node_count: number;
    edge_count: number;
    validation_errors: number;
    nodes: WorkflowNodeSummary[];
    edges: WorkflowEdgeSummary[];
  };
}
