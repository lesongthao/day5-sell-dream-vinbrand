"""Kế hoạch chốt Pilot 30 ngày, vòng khóa giữ chân hằng tuần và hạng mục nâng cấp sản phẩm Dream."""

from __future__ import annotations

from typing import Any


def build_buying_center() -> list[dict[str, Any]]:
    """Bản đồ 4 nhóm ra quyết định tại Vinmec và thông điệp thuyết phục theo đúng KPI của từng bên."""
    return [
        {
            "role": "Giám đốc Marketing Vinmec (Champion)",
            "kpi": "Tăng gấp 3 lần sản lượng bản tin sức khỏe và chiến dịch gói khám theo mùa tại từng bệnh viện.",
            "fear": "Agency bàn giao chậm, chi phí sản xuất video ngắn tăng cao khi phủ đủ 9 bệnh viện và 4 phòng khám.",
            "dream_value": "Rút thời gian từ bản tóm tắt đến bản thảo đa kênh xuống dưới 15 phút với chi phí credit dự báo được.",
        },
        {
            "role": "Trưởng ban Pháp chế và Quản lý chất lượng JCI (Gatekeeper)",
            "kpi": "0 vi phạm Luật Quảng cáo 75/2025/QH15, Luật Khám chữa bệnh 15/2023/QH15 và duy trì chuẩn kiểm định JCI.",
            "fear": "AI sinh câu cam kết chữa khỏi bệnh, thổi phồng hiệu quả điều trị hoặc làm lộ thông tin ca bệnh.",
            "dream_value": "Cổng tiền kiểm Fail-Closed 0 credit chặn từ cấm, nhật ký kiểm toán từng bước và cô lập ngữ cảnh refs.",
        },
        {
            "role": "Giám đốc Chuyên môn / Hội đồng Y khoa (Approver)",
            "kpi": "Độ chính xác thuật ngữ y khoa và giảm tải thời gian bác sĩ phải biên tập lại câu chữ từ đầu.",
            "fear": "Bác sĩ mất hàng giờ đọc nháp kém chất lượng hoặc phải sửa các lỗi trình bày vụn vặt.",
            "dream_value": "Bác sĩ chỉ nhận thông báo Yêu cầu duyệt (HITL) ở đúng ca vùng xám chuyên khoa và bấm chạy lại cục bộ 1 bước.",
        },
        {
            "role": "Giám đốc CNTT và Chuyển đổi số (Technical Buyer)",
            "kpi": "An toàn dữ liệu nội bộ, kiểm soát chi phí theo phòng ban và không phát sinh gánh nặng bảo trì phức tạp.",
            "fear": "Chi phí mô hình AI bùng nổ không trần, chạy lặp lãng phí hoặc rò rỉ tài liệu nội bộ giữa các đơn vị.",
            "dream_value": "Cầu dao ngắt mạch 120 cr/ca, sổ cái lũy đẳng SHA-256 chống trừ trùng và chuẩn workflow JSON mở pam.workflow v1.",
        },
    ]


def build_pilot_schedule() -> list[dict[str, Any]]:
    """Lộ trình triển khai Pilot 30 ngày (4 tuần) tại Vinmec Times City cho 3 chuyên khoa trọng điểm."""
    return [
        {
            "week": "Tuần 1",
            "title": "Nạp chuẩn pháp lý Y khoa và Sổ tay thương hiệu",
            "deliverables": [
                "Chuyển hóa 20 quy tắc Luật 75/2025/QH15, Luật 15/2023/QH15 và danh mục từ cấm y khoa vào cổng Tầng 0.",
                "Đặt tệp /resources/brand/guidelines.md riêng cho Vinmec Times City và 3 chuyên khoa (Tim mạch, Sản phụ khoa, Nhi khoa).",
                "Nạp kiểm định tĩnh 0 credit đồ thị vinmec-day5-pilot-workflow.json (9 bước / 8 cạnh) không lỗi lược đồ.",
            ],
            "owner": "Solution Engineer Dream + Pháp chế Vinmec",
        },
        {
            "week": "Tuần 2",
            "title": "Hiệu chuẩn bộ chấm điểm với Hội đồng Y khoa",
            "deliverables": [
                "Chạy thử 15 kịch bản thực tế (10 ca chuẩn, 5 ca gài bẫy từ cấm chữa bệnh) để đối chiếu với Hội đồng Y khoa.",
                "Khóa bộ lọc chống rò nháp tiếng Anh (bài học Day 2 Probe 3) và kiểm tra cô lập refs giữa 3 chuyên khoa.",
                "Tinh chỉnh Rubric đạt đồng thuận Cohen's Kappa >= 0,85 trước khi cho sinh ảnh và giọng đọc.",
            ],
            "owner": "Hội đồng Y khoa + Đội vận hành Dream",
        },
        {
            "week": "Tuần 3",
            "title": "Sản xuất song song 30 ấn phẩm thực chiến",
            "deliverables": [
                "Sản xuất 30 bộ nội dung tư vấn sức khỏe và gói khám tổng quát (kịch bản 9:16, ảnh minh họa an toàn, giọng đọc Eleven v4).",
                "Áp dụng quy trình HITL Yêu cầu duyệt và nút Chạy lại cục bộ 1 node cho mọi chỉnh sửa từ bác sĩ.",
                "Ghi nhận tự động chi phí credit từng node, tỷ lệ sửa ở 0 credit và thời gian duyệt thực tế.",
            ],
            "owner": "Marketing Vinmec Times City + Bác sĩ phụ trách",
        },
        {
            "week": "Tuần 4",
            "title": "Nghiệm thu 4 cổng KPI và ký lộ trình mở rộng Sóng 2",
            "deliverables": [
                "Đối soát báo cáo 4 cổng nghiệm thu trước Ban Giám đốc Vinmec (Pháp lý, Chất lượng, SLA, ROI).",
                "Chốt bộ mẫu tái sử dụng cho 4 bệnh viện trọng điểm (Times City, Central Park, Đà Nẵng, Nha Trang).",
                "Ký hợp đồng năm với hạn mức credit phân bổ theo từng bệnh viện và ngưỡng cảnh báo ngân sách.",
            ],
            "owner": "Ban Giám đốc Vinmec + Enterprise Sales Dream",
        },
    ]


def _fmt_vi(value: float, decimals: int = 2) -> str:
    """Định dạng số theo chuẩn tiếng Việt (dấu phẩy thập phân, dấu chấm ngăn nghìn)."""
    return f"{value:,.{decimals}f}".replace(",", "_").replace(".", ",").replace("_", ".")


def build_pilot_exit_gates(upstream: dict[str, Any]) -> list[dict[str, Any]]:
    """4 cổng nghiệm thu định lượng bắt buộc sau 30 ngày Pilot để chuyển sang hợp đồng năm."""
    return [
        {
            "gate_id": "GATE-01",
            "metric": "An toàn pháp lý y khoa (Fail-Closed)",
            "target": "0 ấn phẩm vi phạm Luật 75/2025/QH15 hoặc Luật 15/2023/QH15 lọt tới bước xuất bản",
            "benchmark": f"Kế thừa Day 1 (12 quy tắc) và Day 3 Judge V2 đạt Kappa = {_fmt_vi(upstream['day3']['judge_v2_kappa'], 3)}",
        },
        {
            "gate_id": "GATE-02",
            "metric": "Độ đồng thuận chuyên môn Hội đồng Y khoa",
            "target": "Cohen's Kappa >= 0,85 giữa bộ chấm điểm tự động và bác sĩ phản biện trên 30 ấn phẩm Pilot",
            "benchmark": f"Chuẩn hiệu chuẩn thống kê Paired Bootstrap Day 3 (p = {_fmt_vi(upstream['day3']['paired_bootstrap_p_value'], 3)})",
        },
        {
            "gate_id": "GATE-03",
            "metric": "Rút ngắn thời gian phê duyệt (Approval SLA)",
            "target": "Giảm tối thiểu 65% thời gian chờ duyệt (từ 4,5 giờ công/ấn phẩm xuống <= 1,2 giờ)",
            "benchmark": "Tận dụng ngắn mạch 0 credit và hộp Yêu cầu duyệt cục bộ (Day 2 H02, H04)",
        },
        {
            "gate_id": "GATE-04",
            "metric": "Hiệu quả chi phí và kiểm soát credit",
            "target": "Tiết kiệm >= 80% chi phí so với thuê agency ngoài và >= 75% credit sửa lỗi nhờ định tuyến 3 tầng",
            "benchmark": f"Day 4 thực chứng tiết kiệm {_fmt_vi(upstream['day4']['credit_saving_pct'], 2)}% credit sửa lỗi kèm trần 120 cr/ca",
        },
    ]


def build_retention_loops() -> list[dict[str, Any]]:
    """4 vòng khóa giữ chân hằng tuần giúp đội ngũ Vinmec gắn chặt vận hành vào Dream."""
    return [
        {
            "loop_id": "RET-01",
            "cadence": "Hằng tuần (Thứ 2)",
            "name": "Kho quy chuẩn Y khoa sống (/resources/brand/guidelines.md)",
            "trigger": "Mỗi khi Pháp chế hoặc Hội đồng Y khoa sửa một thuật ngữ nhạy cảm trong hộp duyệt.",
            "stickiness": "Quy tắc mới tự cập nhật vào sổ tay workspace; càng dùng lâu bộ lọc càng chính xác và khó thay bằng công cụ rời.",
        },
        {
            "loop_id": "RET-02",
            "cadence": "Hằng ngày (Khi sinh media)",
            "name": "Hàng đợi Yêu cầu duyệt 1 chạm cho Bác sĩ chuyên khoa",
            "trigger": "Node ảnh/giọng dừng tại trạng thái Yêu cầu duyệt hoặc Cầu dao ngắt mạch chuyển vùng xám.",
            "stickiness": "Bác sĩ chỉ bấm duyệt hoặc chạy lại cục bộ 1 bước ngay trên link công việc thay vì rà email và file Word rời rạc.",
        },
        {
            "loop_id": "RET-03",
            "cadence": "Hằng tháng (Đầu kỳ)",
            "name": "Lịch dịch tễ và gói khám theo mùa nạp sẵn vòng lặp forEach",
            "trigger": "Lịch tiêm chủng cúm, sốt xuất huyết, khám tổng quát doanh nghiệp lặp lại theo quý ở 13 cơ sở.",
            "stickiness": "Nhân bản hàng loạt theo danh sách bệnh viện trong 1 lần chạy, đảm bảo địa chỉ và số hotline từng cơ sở luôn chuẩn.",
        },
        {
            "loop_id": "RET-04",
            "cadence": "Hằng tháng (Đối soát)",
            "name": "Báo cáo tiết kiệm credit và kiểm toán JCI tự động",
            "trigger": "Sổ cái lũy đẳng ghi nhận đầy đủ phiên bản đã chặn, đã sửa và người phê duyệt cuối cùng.",
            "stickiness": "Trở thành hồ sơ bằng chứng tuân thủ phục vụ thanh tra y tế và đánh giá tái chứng nhận JCI định kỳ.",
        },
    ]


def build_product_feedback_roadmap() -> list[dict[str, Any]]:
    """5 hạng mục nâng cấp sản phẩm Dream đề xuất trực tiếp từ các lỗ hổng thực đo ở Day 2."""
    return [
        {
            "id": "PROD-01",
            "evidence": "Day 2 H04 (Hộp duyệt mặc định chuyển tiếp)",
            "gap": "Node media hiện gắn huy hiệu Yêu cầu duyệt nhưng mặc định chuyển tiếp kết quả nếu không chặn tay.",
            "upgrade": "Bổ sung chế độ Hard-Stop HITL bắt buộc chữ ký duyệt từ vai trò Pháp chế/Bác sĩ trước khi mở khóa bước xuất bản.",
        },
        {
            "id": "PROD-02",
            "evidence": "Day 2 Probe 3 H08 (Rò nháp tiếng Anh ở lượt 3 forEach)",
            "gap": "Lượt chạy lặp trong forEach có thể lọt câu suy nghĩ nội bộ tiếng Anh vào văn bản đầu ra.",
            "upgrade": "Tích hợp bộ lọc làm sạch đầu ra Tầng 0 (0 credit) ngay trong tầng runtime của Dream trước khi bàn giao sang Eleven v4.",
        },
        {
            "id": "PROD-03",
            "evidence": "Day 2 Probe 4 H09 (Lệch /resources/brand/guidelines.md)",
            "gap": "Một workspace dùng chung một tệp guidelines.md dễ gây xung đột khi phục vụ nhiều đơn vị hoặc chuyên khoa.",
            "upgrade": "Hỗ trợ đa hồ sơ thương hiệu theo cấp thư mục (/resources/brand/<co-so>.md) chọn trực tiếp ở node ask.",
        },
        {
            "id": "PROD-04",
            "evidence": "Day 1 & Day 2 H05 (Nhãn AI Seedream 5.5 ở dải đáy 26% và ΔE00 = 11,621)",
            "gap": "Ảnh dọc 9:16 bị chèn chữ AI đè vùng giao diện TikTok/Reels và lệch màu nhận diện khi thiếu ảnh neo.",
            "upgrade": "Cho phép khóa bộ ảnh chuẩn bệnh viện/bác sĩ (Reference Lock) và chuyển nhãn công bố AI lên góc an toàn 14%.",
        },
        {
            "id": "PROD-05",
            "evidence": "Day 2 H03 (Khấu trừ ví số nguyên so với chi phí lẻ từng node)",
            "gap": "Quản trị viên chưa đặt được hạn mức cứng theo phòng ban hoặc xem cảnh báo sớm trước khi chạy đồ thị lớn.",
            "upgrade": "Bổ sung ước tính trần credit trước khi bấm Chạy và cầu dao ngân sách theo từng bệnh viện trong cùng tổ chức.",
        },
    ]
