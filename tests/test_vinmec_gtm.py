"""Bộ kiểm thử đơn vị và kiểm định chéo lược đồ cho Day 5 (Chiến lược bán Dream cho Vinmec)."""

from __future__ import annotations

import importlib.util
import json
from pathlib import Path
import pytest

from vinmec_gtm.brand_matrix import CRITERIA_WEIGHTS, evaluate_brand_matrix
from vinmec_gtm.build_artifacts import build_all_artifacts
from vinmec_gtm.roi_engine import RoiInput, build_expansion_waves, simulate_monthly_roi
from vinmec_gtm.upstream_bridge import load_upstream_evidence
from vinmec_gtm.workflow_builder import build_vinmec_pilot_workflow
from vinmec_gtm.workflow_validator import validate_workflow_document

PROJECT_ROOT = Path(__file__).resolve().parent.parent


def test_brand_matrix_selects_vinmec_with_normalized_weights() -> None:
    """Trọng số ma trận phải có tổng bằng 1,0 và xếp Hệ thống Y tế Vinmec hạng nhất."""
    assert pytest.approx(sum(CRITERIA_WEIGHTS.values()), rel=1e-6) == 1.0
    matrix = evaluate_brand_matrix()
    assert matrix["selected_brand_id"] == "vinmec"
    assert len(matrix["rankings"]) == 5
    scores = [item["weighted_score"] for item in matrix["rankings"]]
    assert scores == sorted(scores, reverse=True)
    assert matrix["rankings"][0]["is_selected"] is True
    assert sum(1 for item in matrix["rankings"] if item["is_selected"]) == 1


def test_roi_engine_uses_real_day14_units_and_rejects_invalid_inputs() -> None:
    """Động cơ ROI phải tính đúng tiết kiệm dương theo đơn giá Day 1-4 và chặn tham số biên sai."""
    upstream = load_upstream_evidence(PROJECT_ROOT)
    pilot = simulate_monthly_roi(RoiInput(hospitals=1, assets_per_hospital_month=60), upstream)
    assert pilot["total_assets_month"] == 60
    assert pilot["dream_total_credits"] < pilot["naive_unoptimized_credits"]
    assert pilot["workflow_credit_saving_pct"] > 30.0
    assert pilot["net_saving_vnd"] > 0
    assert pilot["sla_reduction_pct"] > 60.0

    with pytest.raises(ValueError):
        simulate_monthly_roi(RoiInput(hospitals=0), upstream)
    with pytest.raises(ValueError):
        simulate_monthly_roi(RoiInput(defect_rate=1.2), upstream)


def test_expansion_waves_grow_monotonically_from_pilot_to_network() -> None:
    """Lộ trình mở rộng 4 sóng phải tăng dần sản lượng và ngân sách credit từ 1 lên 13 cơ sở."""
    upstream = load_upstream_evidence(PROJECT_ROOT)
    waves = build_expansion_waves(upstream)
    assert len(waves) == 4
    assert waves[0]["hospitals"] == 1
    assert waves[-1]["hospitals"] == 13
    credits = [w["monthly_credits"] for w in waves]
    assert credits == sorted(credits)
    assert credits[-1] > credits[0] * 10


def test_vinmec_workflow_passes_local_and_day2_cross_validator() -> None:
    """Đồ thị Pilot Vinmec phải đạt 0 lỗi ở cả bộ kiểm định cục bộ lẫn validator chuẩn Day 2."""
    doc = build_vinmec_pilot_workflow()
    assert validate_workflow_document(doc) == []
    assert len(doc["workflow"]["graph"]["nodes"]) == 9
    assert len(doc["workflow"]["graph"]["edges"]) == 8

    # Kiểm định chéo trực tiếp bằng bộ kiểm định lược đồ pam.workflow v1 của Day 2 nếu tồn tại liền kề
    day2_validator = PROJECT_ROOT.parent / "day2-inside-the-agent" / "harness" / "probe_validator.py"
    if day2_validator.exists():
        spec = importlib.util.spec_from_file_location("day2_probe_validator", day2_validator)
        assert spec is not None and spec.loader is not None
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        assert module.validate_probe_workflow(doc) == []


def test_workflow_validator_catches_cycles_and_missing_if_ports() -> None:
    """Bộ kiểm định tĩnh phải bắt được đồ thị lỗi có chu trình hoặc thiếu nhánh cổng if."""
    broken = build_vinmec_pilot_workflow()
    broken["workflow"]["graph"]["edges"].append(
        {"id": "bad-cycle", "source": "text-vm-hitl-dossier", "target": "ask-vm-brief"}
    )
    errors = validate_workflow_document(broken)
    assert any("chu trình" in err for err in errors)

    broken_if = build_vinmec_pilot_workflow()
    broken_if["workflow"]["graph"]["edges"] = [
        e for e in broken_if["workflow"]["graph"]["edges"] if e.get("port") != "else"
    ]
    errors_if = validate_workflow_document(broken_if)
    assert any("then và else" in err for err in errors_if)


def test_build_all_artifacts_produces_valid_json_outputs(tmp_path: Path) -> None:
    """Trình biên dịch phải sinh đủ báo cáo, hợp đồng bàn giao và tệp workflow trên thư mục sạch."""
    report = build_all_artifacts(tmp_path)
    assert report["selected_brand"] == "Hệ thống Y tế Vinmec"
    assert (tmp_path / "assets" / "day5" / "vinmec-day5-pilot-workflow.json").exists()
    contract = json.loads((tmp_path / "data" / "day5" / "day5_gtm_contract.json").read_text(encoding="utf-8"))
    assert contract["schema"] == "day5-vinmec-gtm-contract/v1"
    assert contract["selected_brand_id"] == "vinmec"
    assert contract["pilot_summary"]["monthly_credits"] == contract["expansion_year1"]["wave1_monthly_credits"]


def test_upstream_bridge_reads_real_day3_report_and_day4_full_rerun_key(tmp_path: Path) -> None:
    """Cầu nối dữ liệu phải đọc đúng khóa cases_total, credit_saving_pct từ Day 3 và naive_full_rerun_credits từ Day 4."""
    (tmp_path / "day1-skincare-playbook" / "data" / "cocoon").mkdir(parents=True)
    (tmp_path / "day2-inside-the-agent" / "data" / "day2").mkdir(parents=True)
    (tmp_path / "day3-branded-video-eval" / "data" / "day3").mkdir(parents=True)
    (tmp_path / "day4-self-correcting-pipeline" / "data" / "day4").mkdir(parents=True)
    day5_dir = tmp_path / "day5-sell-dream-vinbrand"
    day5_dir.mkdir(parents=True)

    (tmp_path / "day1-skincare-playbook/data/cocoon/pipeline_contract.json").write_text(
        json.dumps({"brand_profile": {"brand_name": "Cocoon Test"}, "skus": [1, 2, 3], "compliance_rules": [1] * 12}),
        encoding="utf-8",
    )
    (tmp_path / "day2-inside-the-agent/data/day2/day2_handoff_contract.json").write_text(
        json.dumps({"confirmed_hypotheses": ["H01"] * 10, "probe_execution": {"probes_executed": 4, "probe_credits_spent": 167.0}}),
        encoding="utf-8",
    )
    (tmp_path / "day3-branded-video-eval/data/day3/day3_eval_contract.json").write_text(
        json.dumps({"calibration_gate": {"judge_v2_kappa": 0.99, "paired_bootstrap_p_value": 0.002}}),
        encoding="utf-8",
    )
    (tmp_path / "day3-branded-video-eval/data/day3/eval_report.json").write_text(
        json.dumps({"summary_metrics": {"cases_total": 18, "credit_saving_pct": 81.25}}),
        encoding="utf-8",
    )
    (tmp_path / "day4-self-correcting-pipeline/data/day4/day4_self_correct_contract.json").write_text(
        json.dumps({"summary_metrics": {"naive_full_rerun_credits": 3333.0, "credit_saving_pct": 96.5}}),
        encoding="utf-8",
    )

    loaded = load_upstream_evidence(day5_dir)
    assert loaded["source_mode"] == "LIVE_DAY1_TO_DAY4_CONTRACTS"
    assert loaded["day3"]["benchmark_cases"] == 18
    assert loaded["day3"]["tier_routing_saving_pct"] == 81.25
    assert loaded["day4"]["naive_rerun_credits"] == 3333.0
