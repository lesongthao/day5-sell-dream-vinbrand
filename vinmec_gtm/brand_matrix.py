"""Ma trận đánh giá 5 thương hiệu Vingroup và bộ đối đáp phản đối cho Hệ thống Y tế Vinmec."""

from __future__ import annotations

from typing import Any

CRITERIA_WEIGHTS: dict[str, float] = {
    "recurring_volume": 0.25,
    "compliance_urgency": 0.25,
    "day14_transfer_fit": 0.20,
    "pilot_30d_speed": 0.15,
    "multi_site_expansion": 0.15,
}

BRAND_CANDIDATES: tuple[dict[str, Any], ...] = (
    {
        "brand_id": "vinmec",
        "brand_name": "Hệ thống Y tế Vinmec",
        "segment": "Y tế tư nhân chuẩn JCI (9 bệnh viện, 4 phòng khám)",
        "scores": {
            "recurring_volume": 95,
            "compliance_urgency": 98,
            "day14_transfer_fit": 96,
            "pilot_30d_speed": 90,
            "multi_site_expansion": 92,
        },
        "wedge_reason": (
            "Rủi ro pháp lý y khoa cao nhất (Luật Quảng cáo 75/2025/QH15 và Luật Khám chữa bệnh 15/2023/QH15), "
            "nhu cầu sản xuất bản tin giáo dục bệnh nhân hằng tuần dày đặc ở 9 bệnh viện và khớp trực tiếp kiến trúc cổng chặn 0 credit đã chứng minh ở Day 1 đến Day 4."
        ),
        "primary_pain": "Mất 5 đến 10 ngày chờ Hội đồng Chuyên môn và Pháp chế rà từng kịch bản tư vấn sức khỏe vì lo AI bịa đặt công dụng chữa bệnh.",
    },
    {
        "brand_id": "vinhomes",
        "brand_name": "Vinhomes",
        "segment": "Đại đô thị và bất động sản",
        "scores": {
            "recurring_volume": 74,
            "compliance_urgency": 82,
            "day14_transfer_fit": 76,
            "pilot_30d_speed": 72,
            "multi_site_expansion": 88,
        },
        "wedge_reason": "Chiến dịch rơi theo sóng mở bán dự án lớn thay vì nhịp tuần đều đặn; phụ thuộc nặng vào ảnh phối cảnh 3D kiến trúc thật thay vì sinh ảnh tạo sinh.",
        "primary_pain": "Độ chính xác phối cảnh công trình và tiến độ pháp lý từng phân khu đòi hỏi dựng 3D chuyên biệt.",
    },
    {
        "brand_id": "vincom",
        "brand_name": "Vincom Retail",
        "segment": "88 trung tâm thương mại toàn quốc",
        "scores": {
            "recurring_volume": 88,
            "compliance_urgency": 68,
            "day14_transfer_fit": 78,
            "pilot_30d_speed": 85,
            "multi_site_expansion": 90,
        },
        "wedge_reason": "Khối lượng nội dung khuyến mãi theo tuần cao nhưng biên độ rủi ro pháp lý thấp hơn Vinmec, khiến giá trị khác biệt của cổng kiểm định 0 credit ít cấp bách hơn ở bước mở cửa.",
        "primary_pain": "Cần địa phương hóa nhanh ấn phẩm sự kiện cuối tuần cho nhiều trung tâm thương mại cùng lúc.",
    },
    {
        "brand_id": "gsm",
        "brand_name": "Xanh SM (GSM)",
        "segment": "Di chuyển điện và giao vận",
        "scores": {
            "recurring_volume": 84,
            "compliance_urgency": 72,
            "day14_transfer_fit": 75,
            "pilot_30d_speed": 84,
            "multi_site_expansion": 82,
        },
        "wedge_reason": "Nhanh về tốc độ ra chiến dịch nhưng danh mục thông điệp hẹp (giá cước, mã giảm giá, mở tuyến) nên dễ bị so sánh trực tiếp với công cụ thiết kế mẫu giá rẻ.",
        "primary_pain": "Cần cập nhật liên tục thông điệp ưu đãi tài xế và khách hàng theo từng tỉnh thành.",
    },
    {
        "brand_id": "vinfast",
        "brand_name": "VinFast",
        "segment": "Ô tô và xe máy điện",
        "scores": {
            "recurring_volume": 82,
            "compliance_urgency": 80,
            "day14_transfer_fit": 79,
            "pilot_30d_speed": 70,
            "multi_site_expansion": 86,
        },
        "wedge_reason": "Chu kỳ phê duyệt hình ảnh xe chuẩn xác thân vỏ CGI kéo dài và đòi hỏi kiểm duyệt toàn cầu nghiêm ngặt, khó chốt triển khai 30 ngày gọn như nhánh truyền thông y khoa giáo dục của Vinmec.",
        "primary_pain": "Yêu cầu độ chính xác tuyệt đối về chi tiết cơ khí thân xe và thông số pin trên mọi góc máy.",
    },
)


def evaluate_brand_matrix() -> dict[str, Any]:
    """Tính điểm tổng hợp có trọng số cho 5 thương hiệu Vingroup và xếp hạng giảm dần."""
    ranked: list[dict[str, Any]] = []
    for item in BRAND_CANDIDATES:
        weighted = sum(item["scores"][key] * weight for key, weight in CRITERIA_WEIGHTS.items())
        ranked.append(
            {
                **item,
                "weighted_score": round(weighted, 2),
                "is_selected": False,
            }
        )
    ranked.sort(key=lambda row: row["weighted_score"], reverse=True)
    ranked[0]["is_selected"] = True
    return {
        "weights": CRITERIA_WEIGHTS,
        "selected_brand_id": ranked[0]["brand_id"],
        "selected_brand_name": ranked[0]["brand_name"],
        "rankings": ranked,
    }


def _fmt_vi(value: float, decimals: int = 2) -> str:
    """Định dạng số theo chuẩn tiếng Việt (dấu chấm ngăn nghìn, dấu phẩy thập phân)."""
    formatted = f"{value:,.{decimals}f}"
    return formatted.replace(",", "_").replace(".", ",").replace("_", ".")


def build_objection_playbook(upstream: dict[str, Any]) -> list[dict[str, Any]]:
    """Tổng hợp 4 phản đối lớn nhất từ ban lãnh đạo Vinmec và đối đáp bằng số liệu thực đo Day 1 đến Day 4."""
    d2 = upstream["day2"]
    d3 = upstream["day3"]
    d4 = upstream["day4"]
    return [
        {
            "id": "OBJ-01",
            "owner": "Trưởng ban Pháp chế và Quản lý chất lượng JCI",
            "objection": "AI tạo sinh rất dễ bịa đặt lời hứa chữa khỏi bệnh, vi phạm Luật Quảng cáo 75/2025/QH15 và làm ảnh hưởng uy tín chuẩn JCI.",
            "proof_source": f"Day 2 Probe 1 (H06, H10) và Day 3 Judge V2 (Kappa = {_fmt_vi(d3['judge_v2_kappa'], 3)})",
            "rebuttal": (
                "Dream không tin tưởng bộ lọc mặc định của mô hình. Hệ thống dựng cổng text + if Fail-Closed: "
                "cổng rà 1 credit chặn mọi từ khóa chữa khỏi/cam kết 100%, ngắn mạch nhánh sinh media ở 0 credit và kiểm định chéo đạt Kappa 1,000 (p = 0,001)."
            ),
        },
        {
            "id": "OBJ-02",
            "owner": "Giám đốc Chuyên môn / Hội đồng Y khoa",
            "objection": "Bác sĩ không có thời gian đọc hàng trăm bản nháp dài dòng hoặc phát hiện lỗi AI rò tiếng Anh, nhầm phác đồ giữa các chuyên khoa.",
            "proof_source": f"Day 2 Probe 2 (H07), Probe 3 (H08) và Day 4 (tiết kiệm {_fmt_vi(d4['credit_saving_pct'], 2)}%)",
            "rebuttal": (
                "Cơ chế refs tường minh cô lập hoàn toàn ngữ cảnh giữa Tim mạch, Sản khoa và Nhi khoa (Probe 2 xác nhận 0% rò rỉ theo cạnh). "
                "Tầng 0 tự lọc rò nháp tiếng Anh ở 0 credit và Cầu dao ngắt mạch chỉ đẩy đúng ca vùng xám cần chuyên môn vào hộp Yêu cầu duyệt (HITL)."
            ),
        },
        {
            "id": "OBJ-03",
            "owner": "Giám đốc Marketing Vinmec",
            "objection": "Nếu AI sinh sai giọng đọc hoặc sai bố cục khung dọc 9:16 thì chạy lại nhiều lần sẽ đội ngân sách credit không kiểm soát được.",
            "proof_source": (
                f"Day 1 ({_fmt_vi(upstream['day1']['live_net_credits'], 0)} cr/bộ) và "
                f"Day 4 ({_fmt_vi(d4['total_repair_credits'], 0)} cr so với {_fmt_vi(d4['naive_rerun_credits'], 0)} cr)"
            ),
            "rebuttal": (
                "Khi 1 bước lỗi, Dream cho chạy lại cục bộ đúng node đó (11 cr cho giọng Eleven v4, 17 cr cho viết lại kịch bản) thay vì chạy lại cả đồ thị 314 cr. "
                "Thực nghiệm Day 4 giảm 95,82% chi phí sửa lỗi và đặt trần cầu dao 120 cr/ca cùng sổ cái chống chạy trùng 0 cr."
            ),
        },
        {
            "id": "OBJ-04",
            "owner": "Giám đốc CNTT và Chuyển đổi số",
            "objection": "Mỗi bệnh viện trong hệ thống 9 cơ sở có gói khám và tên bác sĩ khác nhau, làm sao giữ đúng bản sắc Vinmec mà không bị lẫn nội dung chung của tập đoàn?",
            "proof_source": f"Day 2 Probe 4 ({d2['tool_trace']}, chênh lệch chi phí {_fmt_vi(d2['agent_vs_text_cost_ratio'], 2)}x)",
            "rebuttal": (
                "Mỗi bệnh viện/chuyên khoa gắn 1 tệp /resources/brand/guidelines.md chuẩn hóa. "
                "Đường chính dùng Node Viết (30 cr, 17,2 giây) cho sản xuất hàng loạt và chỉ bật Node Agent (88 cr) khi cần thẩm định tuân thủ chuyên sâu."
            ),
        },
    ]
