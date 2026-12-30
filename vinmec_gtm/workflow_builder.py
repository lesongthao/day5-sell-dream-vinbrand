"""Bộ sinh đồ thị Pilot Vinmec chuẩn pam.workflow v1 (9 bước / 8 cạnh, kiểm soát pháp lý y khoa)."""

from __future__ import annotations

from typing import Any


def _build_gate_nodes() -> list[dict[str, Any]]:
    """Tạo chặng nhập liệu, cổng pháp lý Luật 75/2025 & 15/2023 và cổng ngắn mạch if."""
    return [
        {
            "id": "ask-vm-brief",
            "type": "ask",
            "label": "1. Nhập chủ đề y khoa và cơ sở Vinmec",
            "position": {"x": 60, "y": 240},
            "config": {
                "fields": [
                    {
                        "key": "hospital_specialty",
                        "question": "Cơ sở và chuyên khoa Vinmec (mặc định: Vinmec Times City - Trung tâm Tim mạch)",
                        "required": True,
                    },
                    {
                        "key": "draft_message",
                        "question": "Thông điệp dự kiến cho bệnh nhân (mặc định: Tầm soát tim mạch định kỳ giúp phát hiện sớm nguy cơ tăng huyết áp và rối loạn nhịp tim.)",
                        "required": True,
                    },
                ]
            },
        },
        {
            "id": "text-vm-legal-gate",
            "type": "text",
            "label": "2. Cổng pháp lý Luật 75/2025 và 15/2023",
            "position": {"x": 360, "y": 240},
            "config": {
                "refs": [{"ref": "step:ask-vm-brief", "role": "Reference", "caption": "Đầu vào chủ đề y khoa cần tiền kiểm"}],
                "prompt": (
                    "Rà soát @[1. Nhập chủ đề y khoa và cơ sở Vinmec](step:ask-vm-brief) theo Luật Quảng cáo 75/2025/QH15 "
                    "và Luật Khám chữa bệnh 15/2023/QH15. Chặn tuyệt đối cam kết chữa khỏi 100%, trị tận gốc, hiệu quả tức thì, "
                    "thẻ [...] và nháp tiếng Anh. Nếu đạt 100%, trả DUY NHẤT 1 từ PASS; nếu có rủi ro pháp lý, trả DUY NHẤT 1 từ BLOCK "
                    "(không dấu ngoặc kép, không markdown, không dấu chấm, không giải thích)."
                ),
            },
        },
        {
            "id": "if-vm-legal-pass",
            "type": "if",
            "label": "3. Ngắn mạch 0 credit theo kết quả pháp lý",
            "position": {"x": 660, "y": 240},
            "config": {"op": "equals", "ref": "@step:text-vm-legal-gate", "value": "PASS"},
        },
    ]


def _build_media_and_dossier_nodes() -> list[dict[str, Any]]:
    """Tạo node sinh giọng đọc Eleven v4 và phiếu trình Hội đồng Y khoa duyệt tay."""
    return [
        {
            "id": "speech-vm-vo-vi",
            "type": "speech",
            "label": "5B. Giọng đọc tư vấn sức khỏe (Eleven v4)",
            "position": {"x": 1280, "y": 190},
            "config": {
                "prompt": "Tầm soát tim mạch định kỳ tại Hệ thống Y tế Vinmec giúp phát hiện sớm yếu tố nguy cơ và xây dựng kế hoạch chăm sóc sức khỏe cá nhân hóa cùng bác sĩ chuyên khoa.",
                "instructions": "Giọng đọc tiếng Việt ấm áp, điềm tĩnh, rõ ràng, tốc độ vừa phải như bác sĩ tư vấn sức khỏe, không thêm lời ngoài kịch bản.",
            },
        },
        {
            "id": "text-vm-hitl-dossier",
            "type": "text",
            "label": "6A. Lập phiếu trình Hội đồng Y khoa duyệt tay",
            "position": {"x": 1600, "y": 100},
            "config": {
                "refs": [
                    {"ref": "step:ask-vm-brief", "role": "Reference", "caption": "Thông tin cơ sở và chuyên khoa"},
                    {"ref": "step:text-vm-script-9x16", "role": "Reference", "caption": "Kịch bản đã soạn chuẩn 9:16"},
                ],
                "prompt": (
                    "Tạo phiếu trình duyệt ngắn gọn cho Hội đồng Y khoa Vinmec gồm 4 mục: Cơ sở chuyên khoa từ "
                    "@[1. Nhập chủ đề y khoa và cơ sở Vinmec](step:ask-vm-brief), Kịch bản duyệt từ "
                    "@[4A. Soạn kịch bản giáo dục sức khỏe 9:16](step:text-vm-script-9x16), "
                    "Trạng thái cổng pháp lý (PASS Luật 75/2025 và 15/2023) và Hướng dẫn bấm Chạy lại cục bộ nếu cần chỉnh sửa thuật ngữ."
                ),
            },
        },
    ]


def _build_production_nodes() -> list[dict[str, Any]]:
    """Tạo nhánh sản xuất khi đạt cổng pháp lý: kịch bản 9:16, ảnh Seedream 5.5, giọng đọc và phiếu duyệt."""
    script_and_image: list[dict[str, Any]] = [
        {
            "id": "text-vm-script-9x16",
            "type": "text",
            "label": "4A. Soạn kịch bản giáo dục sức khỏe 9:16",
            "position": {"x": 960, "y": 100},
            "config": {
                "refs": [{"ref": "step:ask-vm-brief", "role": "Reference", "caption": "Chủ đề y khoa đã vượt cổng pháp lý"}],
                "prompt": (
                    "Soạn 1 kịch bản video ngắn 9:16 dưới 45 từ tiếng Việt chuẩn mực y khoa cho "
                    "@[1. Nhập chủ đề y khoa và cơ sở Vinmec](step:ask-vm-brief). "
                    "Giọng điệu tận tâm, khách quan chuẩn bệnh viện quốc tế JCI, khuyến nghị thăm khám bác sĩ chuyên khoa, "
                    "không dùng thẻ [...], không dùng từ khẳng định chữa khỏi tuyệt đối."
                ),
            },
        },
        {
            "id": "image-vm-visual-9x16",
            "type": "image",
            "label": "5A. Sinh ảnh minh họa y khoa 9:16 (Seedream 5.5)",
            "position": {"x": 1280, "y": 20},
            "config": {
                "count": 1,
                "aspectRatio": "9:16",
                "prompt": (
                    "Ảnh dọc 9:16 phong cách bệnh viện quốc tế hiện đại, sạch sẽ, ánh sáng tự nhiên ban ngày cho chủ đề "
                    "@[4A. Soạn kịch bản giáo dục sức khỏe 9:16](step:text-vm-script-9x16). "
                    "Tông trắng và xanh ngọc y khoa điềm tĩnh, không chèn chữ lên ảnh, chừa vùng an toàn 14% trên, 26% dưới và 18% phải."
                ),
            },
        },
    ]
    return script_and_image + _build_media_and_dossier_nodes()


def _build_remediation_nodes() -> list[dict[str, Any]]:
    """Tạo nhánh chặn khi vi phạm pháp lý: sửa cục bộ và thẩm định chuyên sâu cho Pháp chế JCI."""
    return [
        {
            "id": "text-vm-safe-rewrite",
            "type": "text",
            "label": "4B. Sửa cục bộ câu chữ vi phạm (nhánh chặn)",
            "position": {"x": 960, "y": 380},
            "config": {
                "refs": [{"ref": "step:ask-vm-brief", "role": "Reference", "caption": "Nội dung bị cổng pháp lý chặn"}],
                "prompt": (
                    "Viết lại @[1. Nhập chủ đề y khoa và cơ sở Vinmec](step:ask-vm-brief) thành đúng 1 thông điệp giáo dục "
                    "sức khỏe tiếng Việt dưới 35 từ tuân thủ tuyệt đối Luật 75/2025/QH15 và Luật 15/2023/QH15, "
                    "loại bỏ mọi cam kết chữa khỏi hay hiệu quả tức thì."
                ),
            },
        },
        {
            "id": "agent-vm-medical-audit",
            "type": "agent",
            "label": "5C. Thẩm định chuyên sâu và lập biên bản chặn",
            "position": {"x": 1280, "y": 380},
            "config": {
                "prompt": (
                    "Đối chiếu @[1. Nhập chủ đề y khoa và cơ sở Vinmec](step:ask-vm-brief) và phương án sửa tại "
                    "@[4B. Sửa cục bộ câu chữ vi phạm (nhánh chặn)](step:text-vm-safe-rewrite). "
                    "Kiểm tra sự phù hợp với chuẩn truyền thông y khoa Vinmec, nêu rõ lý do dừng sinh ảnh/giọng ở 0 credit "
                    "và xuất phiếu chờ Pháp chế JCI xác nhận trước khi chạy lại."
                ),
            },
        },
    ]


def build_vinmec_pilot_workflow() -> dict[str, Any]:
    """Khởi tạo đồ thị Pilot 30 ngày cho Hệ thống Y tế Vinmec chuẩn lược đồ pam.workflow v1."""
    nodes = _build_gate_nodes() + _build_production_nodes() + _build_remediation_nodes()
    edges: list[dict[str, Any]] = [
        {"id": "ve-01", "source": "ask-vm-brief", "target": "text-vm-legal-gate"},
        {"id": "ve-02", "source": "text-vm-legal-gate", "target": "if-vm-legal-pass"},
        {"id": "ve-03", "source": "if-vm-legal-pass", "target": "text-vm-script-9x16", "port": "then"},
        {"id": "ve-04", "source": "if-vm-legal-pass", "target": "text-vm-safe-rewrite", "port": "else"},
        {"id": "ve-05", "source": "text-vm-script-9x16", "target": "image-vm-visual-9x16"},
        {"id": "ve-06", "source": "text-vm-script-9x16", "target": "speech-vm-vo-vi"},
        {"id": "ve-07", "source": "text-vm-script-9x16", "target": "text-vm-hitl-dossier"},
        {"id": "ve-08", "source": "text-vm-safe-rewrite", "target": "agent-vm-medical-audit"},
    ]
    return {
        "kind": "pam.workflow",
        "version": 1,
        "exportedAt": "2026-12-30T09:15:00.000Z",
        "workflow": {
            "name": "Day 5 - Vinmec Pilot 30 Ngày (Cổng Pháp Lý Y Khoa Fail-Closed & HITL)",
            "description": (
                "Đồ thị sản xuất nội dung giáo dục sức khỏe chuẩn JCI cho Hệ thống Y tế Vinmec: "
                "cổng pháp lý Luật 75/2025 và 15/2023 ngắn mạch 0 credit khi rủi ro, tách nhánh sinh ảnh 9:16 + giọng đọc Eleven v4 "
                "và lập phiếu trình Hội đồng Y khoa duyệt tay."
            ),
            "graph": {"nodes": nodes, "edges": edges},
        },
    }
