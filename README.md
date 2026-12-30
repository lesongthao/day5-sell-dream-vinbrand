# Day 5: Chiến lược bán, giữ chân và mở rộng Vita Dream cho Hệ thống Y tế Vinmec

Hệ thống phân tích chiến lược thương mại doanh nghiệp (GTM), kế hoạch triển khai Pilot 30 ngày, mô hình giữ chân và bộ mô phỏng ROI định lượng cho **Hệ thống Y tế Vinmec** trên **Vita Dream**, được xây dựng mới hoàn toàn từ đầu và nối mạch trực tiếp từ bằng chứng thực đo Day 1 đến Day 4.

## Nội dung bàn giao

1. **Cầu nối bằng chứng Day 1 đến Day 4 (`vinmec_gtm/upstream_bridge.py`):** Đọc trực tiếp hợp đồng định lượng từ Cocoon Day 1 (`314 cr` chạy sống, `12` quy tắc Luật 75/2025/QH15), Day 2 (`10/10` giả thuyết, `4/4` Probe `167 cr`), Day 3 (`Judge V2 Kappa = 1,000`, `p = 0,001`) và Day 4 (tiết kiệm `95,82%` chi phí sửa lỗi, trần cầu dao `120 cr`).
2. **Ma trận chọn thương hiệu Vingroup (`vinmec_gtm/brand_matrix.py`):** Chấm điểm 5 thương hiệu (`Vinmec`, `Vinhomes`, `Vincom Retail`, `Xanh SM`, `VinFast`) theo 5 tiêu chí trọng số; **Hệ thống Y tế Vinmec** xếp hạng nhất (`94,75/100`) nhờ nhu cầu kiểm định pháp lý y khoa nghiêm ngặt nhất (Luật 75/2025/QH15 và Luật Khám chữa bệnh 15/2023/QH15) trên mạng lưới 9 bệnh viện và 4 phòng khám chuẩn JCI.
3. **Kế hoạch Pilot 30 ngày và giữ chân (`vinmec_gtm/pilot_playbook.py`):** Bản đồ 4 nhóm ra quyết định (Marketing, Pháp chế JCI, Hội đồng Y khoa, CNTT), lộ trình 4 tuần tại Vinmec Times City (Tim mạch, Sản phụ khoa, Nhi khoa), 4 cổng nghiệm thu bắt buộc, 4 vòng khóa giữ chân hằng tuần và 5 hạng mục nâng cấp sản phẩm Dream rút từ kiểm toán Day 2.
4. **Động cơ ROI và lộ trình 4 sóng 12 tháng (`vinmec_gtm/roi_engine.py`):** Tính trực tiếp bằng đơn giá credit thực đo Day 1 đến Day 4 (`1 cr` cổng pháp lý, `17 cr` sửa cục bộ, `30 cr` Node Viết, `88 cr` Agent, `300 cr` Seedream 5.5, `11 cr` Eleven v4), mô phỏng mở rộng từ `1` cơ sở (60 ấn phẩm/tháng) lên toàn mạng lưới `13` cơ sở (1.235 ấn phẩm/tháng ở Sóng 4).
5. **Đồ thị Pilot chuẩn `pam.workflow` v1 (`assets/day5/vinmec-day5-pilot-workflow.json`):** 9 bước / 8 cạnh, 0 lỗi kiểm định tĩnh (đạt cả validator cục bộ lẫn validator chuẩn Day 2), sẵn sàng nạp kiểm chứng trên `dream.vita.day`.
6. **Hợp đồng chuyển giao Day 6 (`data/day5/day5_gtm_contract.json`)** và ứng dụng web tương tác 4 tab (`web/`).

## Kiểm thử và đóng gói cục bộ

```powershell
python -X utf8 -B -m vinmec_gtm.build_artifacts
python -X utf8 -B -m pytest -v
cd web
npm ci
npm run build
```
