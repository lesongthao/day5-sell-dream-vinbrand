"""Trình biên dịch tài sản định lượng và hợp đồng bàn giao Day 5 (Vinmec GTM)."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from vinmec_gtm.brand_matrix import build_objection_playbook, evaluate_brand_matrix
from vinmec_gtm.pilot_playbook import (
    build_buying_center,
    build_pilot_exit_gates,
    build_pilot_schedule,
    build_product_feedback_roadmap,
    build_retention_loops,
)
from vinmec_gtm.roi_engine import RoiInput, build_expansion_waves, compute_unit_credits, simulate_monthly_roi
from vinmec_gtm.upstream_bridge import load_upstream_evidence
from vinmec_gtm.workflow_builder import build_vinmec_pilot_workflow
from vinmec_gtm.workflow_validator import validate_workflow_document


def _summarize_workflow(workflow_doc: dict[str, Any], error_count: int) -> dict[str, Any]:
    """Tạo bản tóm tắt nút và cạnh để giao diện web hiển thị sơ đồ đồ thị Pilot Vinmec."""
    nodes = workflow_doc["workflow"]["graph"]["nodes"]
    edges = workflow_doc["workflow"]["graph"]["edges"]
    return {
        "file": "assets/day5/vinmec-day5-pilot-workflow.json",
        "name": workflow_doc["workflow"]["name"],
        "node_count": len(nodes),
        "edge_count": len(edges),
        "validation_errors": error_count,
        "nodes": [
            {"id": n["id"], "type": n["type"], "label": n["label"], "x": n["position"]["x"], "y": n["position"]["y"]}
            for n in nodes
        ],
        "edges": edges,
    }


def _build_handoff_contract(
    matrix: dict[str, Any],
    upstream: dict[str, Any],
    pilot_roi: dict[str, Any],
    waves: list[dict[str, Any]],
) -> dict[str, Any]:
    """Đóng gói hợp đồng chuyển giao dữ liệu định lượng Day 5 sang Day 6 và chuỗi sau."""
    return {
        "schema": "day5-vinmec-gtm-contract/v1",
        "day": 5,
        "ui_style_code": "kit-07-mantine-v9-teal",
        "selected_brand_id": matrix["selected_brand_id"],
        "selected_brand_name": matrix["selected_brand_name"],
        "brand_weighted_score": matrix["rankings"][0]["weighted_score"],
        "upstream_source_mode": upstream["source_mode"],
        "pilot_summary": {
            "hospital": "Vinmec Times City",
            "specialties": ["Tim mạch", "Sản phụ khoa", "Nhi khoa"],
            "monthly_assets": pilot_roi["total_assets_month"],
            "monthly_credits": pilot_roi["dream_total_credits"],
            "workflow_credit_saving_pct": pilot_roi["workflow_credit_saving_pct"],
            "sla_reduction_pct": pilot_roi["sla_reduction_pct"],
        },
        "expansion_year1": {
            "wave1_monthly_credits": waves[0]["monthly_credits"],
            "wave4_monthly_credits": waves[-1]["monthly_credits"],
            "total_facilities_wave4": waves[-1]["hospitals"],
            "wave4_monthly_assets": waves[-1]["monthly_assets"],
        },
        "workflow_file": "assets/day5/vinmec-day5-pilot-workflow.json",
        "downstream_handoff": {
            "day6_viral_loop": (
                "Cung cấp ngữ cảnh mạng lưới 9 bệnh viện và 4 phòng khám Vinmec kèm nhu cầu duyệt chéo "
                "giữa Marketing, Pháp chế JCI và Bác sĩ chuyên khoa làm bài toán mở rộng lan truyền tự nhiên trong Day 6."
            ),
        },
    }


def build_all_artifacts(project_root: Path) -> dict[str, Any]:
    """Sinh toàn bộ báo cáo JSON, hợp đồng chuyển giao sang Day 6 và đồ thị Pilot Vinmec."""
    upstream = load_upstream_evidence(project_root)
    matrix = evaluate_brand_matrix()
    pilot_roi = simulate_monthly_roi(RoiInput(hospitals=1, assets_per_hospital_month=60), upstream)
    waves = build_expansion_waves(upstream)
    workflow_doc = build_vinmec_pilot_workflow()
    wf_errors = validate_workflow_document(workflow_doc)
    if wf_errors:
        raise ValueError(f"Đồ thị Vinmec Pilot không đạt chuẩn lược đồ: {wf_errors}")

    assets_dir = project_root / "assets" / "day5"
    data_dir = project_root / "data" / "day5"
    assets_dir.mkdir(parents=True, exist_ok=True)
    data_dir.mkdir(parents=True, exist_ok=True)
    (assets_dir / "vinmec-day5-pilot-workflow.json").write_text(
        json.dumps(workflow_doc, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    report: dict[str, Any] = {
        "schema": "day5-vinmec-gtm-report/v1",
        "day": 5,
        "selected_brand": matrix["selected_brand_name"],
        "upstream_source_mode": upstream["source_mode"],
        "upstream_evidence": upstream,
        "brand_matrix": matrix,
        "objections": build_objection_playbook(upstream),
        "buying_center": build_buying_center(),
        "pilot_schedule": build_pilot_schedule(),
        "pilot_exit_gates": build_pilot_exit_gates(upstream),
        "retention_loops": build_retention_loops(),
        "product_roadmap": build_product_feedback_roadmap(),
        "unit_credits": compute_unit_credits(upstream),
        "pilot_roi_baseline": pilot_roi,
        "expansion_waves": waves,
        "workflow_summary": _summarize_workflow(workflow_doc, len(wf_errors)),
    }
    contract = _build_handoff_contract(matrix, upstream, pilot_roi, waves)
    (data_dir / "day5_gtm_report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (data_dir / "day5_gtm_contract.json").write_text(json.dumps(contract, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return report


def main() -> None:
    """Điểm vào dòng lệnh biên dịch toàn bộ tài sản Day 5."""
    root = Path(__file__).resolve().parent.parent
    report = build_all_artifacts(root)
    print(
        f"[day5] Đã biên dịch chiến lược {report['selected_brand']} "
        f"(nguồn: {report['upstream_source_mode']}, "
        f"workflow: {report['workflow_summary']['node_count']} bước / {report['workflow_summary']['edge_count']} cạnh)."
    )


if __name__ == "__main__":
    main()
