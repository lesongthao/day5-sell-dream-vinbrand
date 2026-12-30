"""Cầu nối đọc hợp đồng định lượng thật từ Day 1 đến Day 4 cho chiến lược bán hàng Day 5."""

from __future__ import annotations

import copy
import json
from pathlib import Path
from typing import Any

FALLBACK_DAY14_SNAPSHOT: dict[str, Any] = {
    "day1": {
        "brand_name": "Cocoon Vietnam",
        "sku_count": 3,
        "compliance_rules": 12,
        "live_net_credits": 314.0,
        "seedream_image_credits": 300.0,
        "eleven_v4_credits": 11.0,
        "text_smoke_gate_credits": 2.8,
        "live_image_delta_e00": 11.621,
    },
    "day2": {
        "confirmed_hypotheses": 10,
        "probes_executed": 4,
        "probe_credits_spent": 167.0,
        "legal_gate_credits": 1.0,
        "local_rewrite_credits": 17.0,
        "text_node_credits": 30.0,
        "agent_node_credits": 88.0,
        "agent_vs_text_cost_ratio": 2.93,
        "agent_vs_text_latency_ratio": 3.6,
        "cot_leak_snippet": "Hmm, need to be under 16 words...",
        "tool_trace": "Đã đọc /resources/brand/guidelines.md",
    },
    "day3": {
        "benchmark_cases": 12,
        "judge_v2_kappa": 1.0,
        "paired_bootstrap_p_value": 0.001,
        "tier_routing_saving_pct": 77.46,
    },
    "day4": {
        "backlog_processed": 8,
        "repaired_verified_pass": 7,
        "zero_credit_repaired": 5,
        "hitl_escalated": 1,
        "total_repair_credits": 105.0,
        "naive_rerun_credits": 2512.0,
        "credit_saving_pct": 95.82,
        "circuit_breaker_cap_credits": 120.0,
    },
}


def _load_json(path: Path) -> dict[str, Any] | None:
    """Đọc tệp JSON UTF-8 an toàn, trả về None nếu tệp không tồn tại hoặc lỗi cú pháp."""
    if not path.exists():
        return None
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return None


def _extract_day12(d1: dict[str, Any], d2: dict[str, Any]) -> tuple[dict[str, Any], dict[str, Any]]:
    """Trích xuất chỉ số chạy sống từ hợp đồng Day 1 và Day 2."""
    d1_tel = d2.get("upstream_day1", {}).get("live_telemetry", {})
    bd = d1_tel.get("credit_breakdown", {})
    day1_out = {
        "brand_name": d1.get("brand_profile", {}).get("brand_name", "Cocoon Vietnam"),
        "sku_count": len(d1.get("skus", [])) or 3,
        "compliance_rules": len(d1.get("compliance_rules", [])) or 12,
        "live_net_credits": float(d1_tel.get("net_credit_spent", 314.0)),
        "seedream_image_credits": float(bd.get("img_smoke_seedream", 300.0)),
        "eleven_v4_credits": float(bd.get("audio_smoke_vo", 11.0)),
        "text_smoke_gate_credits": float(bd.get("text_smoke_gate", 2.8)),
        "live_image_delta_e00": float(d1_tel.get("live_image_delta_e00", 11.621)),
    }
    p4 = d2.get("live_discoveries", {}).get("probe_04_workspace_brand_conflict", {})
    p3 = d2.get("live_discoveries", {}).get("probe_03_cot_leak", {})
    day2_out = {
        "confirmed_hypotheses": len(d2.get("confirmed_hypotheses", [])) or 10,
        "probes_executed": int(d2.get("probe_execution", {}).get("probes_executed", 4)),
        "probe_credits_spent": float(d2.get("probe_execution", {}).get("probe_credits_spent", 167.0)),
        "legal_gate_credits": 1.0,
        "local_rewrite_credits": 17.0,
        "text_node_credits": float(p4.get("text_credits", 30.0)),
        "agent_node_credits": float(p4.get("agent_credits", 88.0)),
        "agent_vs_text_cost_ratio": float(p4.get("cost_ratio_agent_vs_text", 2.93)),
        "agent_vs_text_latency_ratio": float(p4.get("latency_ratio_agent_vs_text", 3.6)),
        "cot_leak_snippet": str(p3.get("leaked_snippet", "Hmm, need to be under 16 words...")),
        "tool_trace": str(p4.get("tool_trace", "Đã đọc /resources/brand/guidelines.md")),
    }
    return day1_out, day2_out


def load_upstream_evidence(project_root: Path) -> dict[str, Any]:
    """Tải bằng chứng thật từ Day 1 đến Day 4 liền kề hoặc dùng bản chụp chuẩn khi chạy độc lập."""
    ws = project_root.parent
    d1 = _load_json(ws / "day1-skincare-playbook" / "data" / "cocoon" / "pipeline_contract.json")
    d2 = _load_json(ws / "day2-inside-the-agent" / "data" / "day2" / "day2_handoff_contract.json")
    d3 = _load_json(ws / "day3-branded-video-eval" / "data" / "day3" / "day3_eval_contract.json")
    d3_rep = _load_json(ws / "day3-branded-video-eval" / "data" / "day3" / "eval_report.json") or {}
    d4 = _load_json(ws / "day4-self-correcting-pipeline" / "data" / "day4" / "day4_self_correct_contract.json")

    snap = copy.deepcopy(FALLBACK_DAY14_SNAPSHOT)
    mode = "EMBEDDED_SNAPSHOT"

    if d1 and d2 and d3 and d4:
        mode = "LIVE_DAY1_TO_DAY4_CONTRACTS"
        snap["day1"], snap["day2"] = _extract_day12(d1, d2)
        cal = d3.get("calibration_gate", {})
        s3 = d3_rep.get("summary_metrics", {})
        snap["day3"] = {
            "benchmark_cases": int(s3.get("cases_total", d3.get("summary_metrics", {}).get("total_cases", 12))),
            "judge_v2_kappa": float(cal.get("judge_v2_kappa", s3.get("judge_v2_kappa", 1.0))),
            "paired_bootstrap_p_value": float(cal.get("paired_bootstrap_p_value", s3.get("bootstrap_p_value", 0.001))),
            "tier_routing_saving_pct": float(s3.get("credit_saving_pct", d3.get("credit_economics", {}).get("saving_pct", 77.46))),
        }
        s4, cb4 = d4.get("summary_metrics", {}), d4.get("circuit_breaker_policy", {})
        snap["day4"] = {
            "backlog_processed": int(s4.get("backlog_processed", 8)),
            "repaired_verified_pass": int(s4.get("repaired_verified_pass", 7)),
            "zero_credit_repaired": int(s4.get("zero_credit_repaired", 5)),
            "hitl_escalated": int(s4.get("hitl_escalated", 1)),
            "total_repair_credits": float(s4.get("total_repair_credits", 105.0)),
            "naive_rerun_credits": float(s4.get("naive_full_rerun_credits", s4.get("naive_rerun_credits", 2512.0))),
            "credit_saving_pct": float(s4.get("credit_saving_pct", 95.82)),
            "circuit_breaker_cap_credits": float(cb4.get("budget_cap_credits", 120.0)),
        }
    return {"source_mode": mode, **snap}
