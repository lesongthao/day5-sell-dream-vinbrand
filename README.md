# Day 5: Chiến lược bán, giữ chân và mở rộng Dream cho VinFast

Bản trình bày tương tác trả lời đề bài Day 5: *"How would you sell Dream to VinFast / VinMec / Vincom / Vinhomes / GSM (pick one) and make sure they come back and keep expanding their usage on Dream?"*

## Đường dẫn nộp bài
- **Trang trực tuyến (GitHub Pages):** `https://lesongthao.github.io/day5-sell-dream-vinbrand/`
- **Tệp Workflow mẫu nhập vào Vita Dream:** `https://lesongthao.github.io/day5-sell-dream-vinbrand/vinfast_pilot_workflow.json`

## Cấu trúc nội dung 4 tab
1. **Chọn thương hiệu:** Ma trận 5 thương hiệu Vingroup chọn **VinFast** làm mũi nhọn, ghép nối nỗi đau với tính năng có sẵn trên Dream và 4 phản đối lớn nhất kèm bằng chứng Day 2 đến Day 4.
2. **Chốt Pilot 30 ngày:** Bản đồ 4 nhóm ra quyết định, lộ trình triển khai 4 tuần cho chiến dịch VF 3/VF 5 và 4 cổng nghiệm thu bắt buộc để chuyển sang hợp đồng năm.
3. **Quay lại và Mở rộng:** 4 vòng khóa giữ chân hằng tuần, thang mở rộng 4 sóng trong 12 tháng (`25.000` lên `240.000` credit/tháng) và 5 hạng mục nâng cấp sản phẩm từ kết quả kiểm toán Day 2.
4. **Mô phỏng ROI và Workflow:** Bộ kéo tham số ước tính credit/chi phí theo đơn giá thực đo Day 2 (`300 cr` Seedream 5.5, `1.000 cr` Veo 3.1 Lite, `12,8 cr` Eleven v4) và bản xem trước đồ thị `vinfast_pilot_workflow.json` gồm 10 node chuẩn `pam.workflow` v1.

## Chỉnh sửa nhanh và tự cập nhật lên đúng đường dẫn đã nộp
1. Mở [day5Data.ts](web/src/data/day5Data.ts) để cập nhật số liệu, lập luận, kịch bản Pilot hoặc lộ trình mở rộng.
2. Chạy kiểm thử build cục bộ:
   ```powershell
   cd web
   npm ci
   npm run build
   ```
3. Đẩy lên nhánh `main` để GitHub Actions tự cập nhật trang trực tuyến:
   ```powershell
   git add .
   git commit -m "Update Day 5 pitch content"
   git push
   ```

## Dòng tóm tắt nộp bài gợi ý (mục Comments)
`Picked VinFast as the wedge brand to localize VF 3/VF 5 campaigns across 63 provinces: structured a 30-day Pilot with 4 quantitative exit gates grounded in Day 2-4 Vita Dream telemetry, 4 behavioral retention loops, a 12-month 4-wave expansion ladder (25k to 240k credits/month), an interactive ROI simulator, and an importable pam.workflow v1 JSON.`
