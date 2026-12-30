"""Động cơ tính toán ROI, ngân sách credit và lộ trình mở rộng 4 sóng 12 tháng cho Vinmec."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any

VND_PER_CREDIT = 120.0
AGENCY_UNIT_COST_VND = 1_850_000.0
INTERNAL_REVIEW_HOURS_BEFORE = 4.5
INTERNAL_REVIEW_HOURS_AFTER = 1.2


@dataclass(frozen=True)
class RoiInput:
    """Tham số đầu vào mô phỏng ngân sách sản xuất nội dung y khoa Vinmec."""

    hospitals: int = 1
    assets_per_hospital_month: int = 60
    visual_ratio: float = 0.5
    voice_ratio: float = 0.65
    defect_rate: float = 0.25
    gray_zone_rate: float = 0.12


PILOT_ROI_INPUT = RoiInput(
    hospitals=1,
    assets_per_hospital_month=60,
    visual_ratio=0.45,
    voice_ratio=0.60,
    defect_rate=0.25,
    gray_zone_rate=0.12,
)


def compute_unit_credits(upstream: dict[str, Any]) -> dict[str, float]:
    """Trích xuất bảng đơn giá credit thực đo từ bằng chứng sống Day 1 đến Day 4."""
    d1 = upstream["day1"]
    d2 = upstream["day2"]
    return {
        "legal_gate_cr": float(d2["legal_gate_credits"]),
        "text_draft_cr": float(d2["text_node_credits"]),
        "local_rewrite_cr": float(d2["local_rewrite_credits"]),
        "agent_audit_cr": float(d2["agent_node_credits"]),
        "seedream_image_cr": float(d1["seedream_image_credits"]),
        "eleven_v4_voice_cr": float(d1["eleven_v4_credits"]),
        "naive_full_rerun_cr": float(d1["live_net_credits"]),
    }


def _validate_roi_input(params: RoiInput) -> None:
    """Kiểm tra biên hợp lệ cho số cơ sở, sản lượng và các tỷ lệ phần trăm."""
    if params.hospitals < 1 or params.assets_per_hospital_month < 1:
        raise ValueError("Số cơ sở và số ấn phẩm mỗi tháng phải lớn hơn hoặc bằng 1.")
    for ratio_name, ratio_val in (
        ("visual_ratio", params.visual_ratio),
        ("voice_ratio", params.voice_ratio),
        ("defect_rate", params.defect_rate),
        ("gray_zone_rate", params.gray_zone_rate),
    ):
        if not 0.0 <= ratio_val <= 1.0:
            raise ValueError(f"Tham số {ratio_name} phải nằm trong đoạn [0, 1].")


def simulate_monthly_roi(params: RoiInput, upstream: dict[str, Any]) -> dict[str, Any]:
    """Tính chi phí credit, chi phí quy đổi VND và mức tiết kiệm so với vận hành không có cổng Day 4."""
    _validate_roi_input(params)
    units = compute_unit_credits(upstream)
    total_assets = params.hospitals * params.assets_per_hospital_month

    base_script_cr = total_assets * (units["legal_gate_cr"] + units["text_draft_cr"])
    visual_cr = total_assets * params.visual_ratio * units["seedream_image_cr"]
    voice_cr = total_assets * params.voice_ratio * units["eleven_v4_voice_cr"]
    defective_assets = total_assets * params.defect_rate
    t1_rewrite_cr = defective_assets * 0.375 * units["local_rewrite_cr"]
    gray_zone_agent_cr = total_assets * params.gray_zone_rate * units["agent_audit_cr"]

    dream_total_cr = round(base_script_cr + visual_cr + voice_cr + t1_rewrite_cr + gray_zone_agent_cr, 1)
    naive_repair_cr = round(
        base_script_cr + visual_cr + voice_cr + defective_assets * units["naive_full_rerun_cr"] + total_assets * units["agent_audit_cr"],
        1,
    )
    credit_saving_pct = round(((naive_repair_cr - dream_total_cr) / naive_repair_cr) * 100.0, 2) if naive_repair_cr > 0 else 0.0
    dream_cost_vnd = round(dream_total_cr * VND_PER_CREDIT)
    agency_cost_vnd = round(total_assets * AGENCY_UNIT_COST_VND)
    cost_saving_vnd = agency_cost_vnd - dream_cost_vnd
    cost_saving_pct_vs_agency = round((cost_saving_vnd / agency_cost_vnd) * 100.0, 2) if agency_cost_vnd > 0 else 0.0
    hours_saved_month = round(total_assets * (INTERNAL_REVIEW_HOURS_BEFORE - INTERNAL_REVIEW_HOURS_AFTER), 1)
    sla_reduction_pct = round(
        ((INTERNAL_REVIEW_HOURS_BEFORE - INTERNAL_REVIEW_HOURS_AFTER) / INTERNAL_REVIEW_HOURS_BEFORE) * 100.0,
        1,
    )

    return {
        "total_assets_month": total_assets,
        "dream_total_credits": dream_total_cr,
        "naive_unoptimized_credits": naive_repair_cr,
        "workflow_credit_saving_pct": credit_saving_pct,
        "dream_cost_vnd": dream_cost_vnd,
        "agency_cost_vnd": agency_cost_vnd,
        "net_saving_vnd": cost_saving_vnd,
        "saving_pct_vs_agency": cost_saving_pct_vs_agency,
        "hours_saved_month": hours_saved_month,
        "sla_reduction_pct": sla_reduction_pct,
        "credit_breakdown": {
            "script_and_gate_cr": round(base_script_cr, 1),
            "visual_seedream_cr": round(visual_cr, 1),
            "voice_eleven_v4_cr": round(voice_cr, 1),
            "tier1_local_rewrite_cr": round(t1_rewrite_cr, 1),
            "gray_zone_agent_cr": round(gray_zone_agent_cr, 1),
        },
    }


def build_expansion_waves(upstream: dict[str, Any]) -> list[dict[str, Any]]:
    """Lập thang mở rộng 4 sóng trong 12 tháng từ 1 bệnh viện Times City lên toàn mạng lưới Vinmec."""
    wave_specs = [
        (
            "WAVE-1",
            "Tháng 1 đến 3 (Pilot và Khóa chuẩn)",
            "Vinmec Times City (3 chuyên khoa: Tim mạch, Sản phụ khoa, Nhi khoa)",
            PILOT_ROI_INPUT,
            "Chốt sổ tay pháp lý Y khoa 75/2025, vận hành hộp Yêu cầu duyệt cho Hội đồng Y khoa và đạt 4/4 cổng nghiệm thu Pilot.",
        ),
        (
            "WAVE-2",
            "Tháng 4 đến 6 (Nhân rộng 4 bệnh viện trọng điểm)",
            "Times City, Central Park, Đà Nẵng, Nha Trang (4 bệnh viện lớn)",
            RoiInput(hospitals=4, assets_per_hospital_month=75, visual_ratio=0.50, voice_ratio=0.65, defect_rate=0.20, gray_zone_rate=0.10),
            "Nhân bản đồ thị chuẩn sang 4 đầu cầu, khóa cách ly ngữ cảnh refs theo từng chuyên khoa và lịch tiêm chủng địa phương.",
        ),
        (
            "WAVE-3",
            "Tháng 7 đến 9 (Phủ toàn mạng lưới 13 cơ sở)",
            "9 bệnh viện đa khoa quốc tế và 4 phòng khám Vinmec (Zalo OA, TikTok, màn hình sảnh)",
            RoiInput(hospitals=13, assets_per_hospital_month=65, visual_ratio=0.55, voice_ratio=0.70, defect_rate=0.16, gray_zone_rate=0.08),
            "Kết nối xuất bản đa kênh 9:16 và 16:9, chuẩn hóa kho tài sản bác sĩ chính hãng giúp giảm trượt hình ảnh Seedream 5.5.",
        ),
        (
            "WAVE-4",
            "Tháng 10 đến 12 (Du lịch Y tế đa ngôn ngữ)",
            "Toàn hệ thống Vinmec kèm nhánh khách quốc tế (Anh, Hàn, Nhật) tại Phú Quốc, Nha Trang, Đà Nẵng",
            RoiInput(hospitals=13, assets_per_hospital_month=95, visual_ratio=0.60, voice_ratio=0.80, defect_rate=0.14, gray_zone_rate=0.08),
            "Bản địa hóa đa ngôn ngữ bằng vòng lặp forEach và giọng Eleven v4 có kiểm định thuật ngữ y khoa bản địa.",
        ),
    ]
    waves: list[dict[str, Any]] = []
    for wave_id, period, scope, roi_in, milestone in wave_specs:
        sim = simulate_monthly_roi(roi_in, upstream)
        waves.append(
            {
                "wave_id": wave_id,
                "period": period,
                "scope": scope,
                "hospitals": roi_in.hospitals,
                "monthly_assets": sim["total_assets_month"],
                "monthly_credits": sim["dream_total_credits"],
                "monthly_saving_vnd": sim["net_saving_vnd"],
                "workflow_saving_pct": sim["workflow_credit_saving_pct"],
                "milestone": milestone,
            }
        )
    return waves
