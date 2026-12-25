export interface HeroKpi {
  label: string;
  value: string;
  hint: string;
  accent?: "positive" | "default";
}

export interface BrandEvaluation {
  brand: string;
  decision: "Chọn mũi nhọn" | "Sóng 2" | "Sóng 3" | "Đợi rào cản";
  frequency: string;
  dreamFit: string;
  legalBarrier: string;
  reason: string;
}

export interface ValueFitItem {
  title: string;
  dreamSurface: string;
  outcome: string;
}

export interface ObjectionCounter {
  objection: string;
  riskTag: string;
  counter: string;
  evidence: string;
}

export interface StakeholderRole {
  role: string;
  group: string;
  pain: string;
  winMetric: string;
  pitchAngle: string;
}

export interface PilotWeek {
  week: string;
  title: string;
  owner: string;
  deliverable: string;
}

export interface PilotExitGate {
  metric: string;
  baseline: string;
  target: string;
  measurement: string;
}

export interface RetentionLoop {
  title: string;
  cadence: string;
  mechanism: string;
  antiChurn: string;
}

export interface ExpansionWave {
  wave: string;
  timeline: string;
  scope: string;
  creditsPerMonth: string;
  users: string;
  trigger: string;
}

export interface ProductFix {
  priority: string;
  area: string;
  issueFromAudit: string;
  proposal: string;
}

export interface WorkflowNodePreview {
  step: number;
  id: string;
  type: string;
  label: string;
  detail: string;
}

export interface SimulationParams {
  campaignsPerMonth: number;
  marketsCount: number;
  precheckAdoptionPct: number;
  agencyCostPerAssetM: number;
}

export interface SimulationResult {
  totalAssets: number;
  mediaCredits: number;
  orchestrationRatePct: number;
  orchestrationCredits: number;
  totalCredits: number;
  naiveCredits: number;
  savedCredits: number;
  savingsPct: number;
  estimatedDreamCostM: number;
  estimatedAgencyCostM: number;
  netSavingsM: number;
  roiMultiple: number;
}

export const WORKFLOW_FILENAME = "vinfast_pilot_workflow.json";

export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${clean}`;
}

export function formatVnNumber(value: number, digits = 0): string {
  return new Intl.NumberFormat("vi-VN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export const HERO_KPIS: HeroKpi[] = [
  {
    label: "Chốt Pilot có điều kiện",
    value: "4 tuần",
    hint: "Nghiệm thu bằng 4 cổng định lượng",
  },
  {
    label: "Rút ngắn thời gian ra ấn phẩm",
    value: "-72,0%",
    hint: "Nhờ địa phương hóa bằng Workflow",
    accent: "positive",
  },
  {
    label: "Giảm chi phí mỗi ấn phẩm đạt chuẩn",
    value: "-64,5%",
    hint: "Cắt vòng lặp thử sai nhờ tiền kiểm",
    accent: "positive",
  },
  {
    label: "Mở rộng sản lượng sau 12 tháng",
    value: "3,4x",
    hint: "Từ VF 3 và VF 5 sang 63 tỉnh và quốc tế",
  },
];

export const BRAND_MATRIX: BrandEvaluation[] = [
  {
    brand: "VinFast",
    decision: "Chọn mũi nhọn",
    frequency: "Rất cao (hàng ngày)",
    dreamFit: "Khớp mẫu New Car Launch, Banner Adapt, Veo 3.1 Lite, 19 kết nối quảng cáo",
    legalBarrier: "Trung bình (thông số pin, quãng đường, nhãn AI quốc tế)",
    reason: "Nhu cầu bản địa hóa lớn nhất, đo được ROI ngay qua lượt đăng ký lái thử",
  },
  {
    brand: "Vinhomes",
    decision: "Sóng 2",
    frequency: "Cao (theo đợt mở bán)",
    dreamFit: "Phù hợp POV Walkthrough, Poster Series và bộ ảnh phối cảnh",
    legalBarrier: "Cao (hình phối cảnh phải khớp pháp lý quy hoạch và lãi suất)",
    reason: "Mở rộng thuận lợi sau khi VinFast chứng minh luồng Phê duyệt ổn định",
  },
  {
    brand: "Vincom",
    decision: "Sóng 2",
    frequency: "Cao (theo mùa lễ)",
    dreamFit: "Phù hợp Animate Banner và lặp biến thể cho hệ thống trung tâm thương mại",
    legalBarrier: "Thấp (chủ yếu quản lý đồng thương hiệu với gian hàng)",
    reason: "Giá trị mỗi chiến dịch thấp hơn ô tô nhưng dễ nhân bản quy trình nhanh",
  },
  {
    brand: "GSM",
    decision: "Sóng 3",
    frequency: "Cao (khuyến mãi địa phương)",
    dreamFit: "Tái sử dụng mẫu Cuốc xe đêm Noel và quy trình cắt ngắn video dọc",
    legalBarrier: "Trung bình (chính sách giá cước theo tỉnh và quy chuẩn tài xế)",
    reason: "Tận dụng trực tiếp kho xe và Playbook đã xây cho VinFast",
  },
  {
    brand: "VinMec",
    decision: "Đợi rào cản",
    frequency: "Trung bình",
    dreamFit: "Phù hợp video giáo dục sức khỏe và kịch bản giọng đọc ngắn",
    legalBarrier: "Rất cao (kiểm duyệt y tế, bảo mật bệnh án, cấm tuyên bố điều trị)",
    reason: "Cần hoàn thiện metadata C2PA và liên kết kiểm duyệt ngược trước khi chào bán",
  },
];

export const VALUE_FIT_ITEMS: ValueFitItem[] = [
  {
    title: "Bản địa hóa 63 tỉnh và đại lý trong 1 buổi",
    dreamSurface: "Workflow Banner Adapt, node foreach và Playbook SKILL.md",
    outcome: "Thay vì làm tay từng tỉnh trên file rời, đội ngũ đổi ưu đãi, địa chỉ đại lý và chạy đồng loạt từ 1 ảnh xe studio khóa sẵn.",
  },
  {
    title: "Sản xuất video dọc 9:16 tốc độ cao cho quảng cáo",
    dreamSurface: "Seedream 5.5, Veo 3.1 Lite (1.000 cr cho clip 4 giây), Eleven v4",
    outcome: "Đẩy thẳng biến thể kiểm thử A/B sang TikTok Ads và Facebook Ads qua bộ 19 kết nối tích hợp sẵn.",
  },
  {
    title: "Khóa nhận diện xe và luồng duyệt đa cấp",
    dreamSurface: "Nguyên tắc thương hiệu, Tài sản, Phê duyệt 4 vai trò và Nhật ký kiểm toán chuỗi băm",
    outcome: "Đảm bảo mọi ấn phẩm của đại lý đi qua cổng duyệt Thương hiệu và Pháp chế trước khi phát hành, có dấu vết kiểm toán.",
  },
  {
    title: "Minh bạch chi phí sản xuất đến từng mô hình",
    dreamSurface: "Trang Phân tích chi phí theo mô hình, loại nội dung và người dùng",
    outcome: "Ban lãnh đạo xem ngay chi phí trên mỗi bộ ấn phẩm đạt chuẩn thay vì trả gói cố định mù mờ cho đơn vị ngoài.",
  },
];

export const OBJECTION_COUNTERS: ObjectionCounter[] = [
  {
    objection: "AI vẽ méo logo chữ V, sai mâm bánh hoặc bịa quãng đường WLTP",
    riskTag: "Thương hiệu",
    counter: "Khóa ảnh xe studio ở node media làm khung tham chiếu bắt buộc, tách bước tiền kiểm đối chiếu thông số trước khi render.",
    evidence: "Kế thừa mô hình Tầng 0 và tự sửa xác định 0 credit từ Day 4.",
  },
  {
    objection: "Sợ đốt credit không kiểm soát khi nhân viên dùng sai cách",
    riskTag: "Tài chính",
    counter: "Áp dụng tiền kiểm 0 credit trước khi gọi video và khóa trần lặp lời thoại tối đa 1 lần, tách chỉ dẫn diễn xuất ra khỏi văn bản đọc.",
    evidence: "Kiểm toán Day 2 chỉ ra điều phối LLM chiếm 27,1% và ca P2 lặp giọng nói đội chi phí 35,8 lần.",
  },
  {
    objection: "Rủi ro pháp lý khi phát hành sang Mỹ, châu Âu và Việt Nam",
    riskTag: "Pháp chế",
    counter: "Bật sẵn nhãn miễn trừ nội dung AI khi xuất tệp và xuất nhật ký kiểm toán chuỗi băm, kèm lộ trình bổ sung chuẩn C2PA máy đọc.",
    evidence: "Đối chiếu Luật AI Việt Nam 134/2025/QH15 và kết quả rà soát Day 2.",
  },
  {
    objection: "Nhân sự quen Canva và quy trình agency cũ, ngại đổi công cụ",
    riskTag: "Vận hành",
    counter: "Không bắt thay toàn bộ ngày đầu; giữ Canva qua kết nối có sẵn, đặt Dream vào đúng khâu tạo biến thể nhanh và nghiệm thu song song.",
    evidence: "Kết nối Canva có sẵn trong danh mục 19 kết nối của workspace Day 2.",
  },
];

export const STAKEHOLDERS: StakeholderRole[] = [
  {
    role: "Giám đốc Marketing (CMO) / Trưởng tăng trưởng",
    group: "Người ký ngân sách",
    pain: "Chiến dịch ra chậm, chi phí agency cao khi phải phủ hàng chục thị trường cùng lúc.",
    winMetric: "Thời gian ra mắt bộ ấn phẩm và chi phí trên mỗi lượt đăng ký lái thử.",
    pitchAngle: "Bán tốc độ thử nghiệm sáng tạo trước, không bán khái niệm AI chung chung.",
  },
  {
    role: "Trưởng nhóm Performance và Creative Ops",
    group: "Người dẫn dắt triển khai",
    pain: "Nhóm thiết kế kiệt sức vì phải nhân bản hàng trăm banner và video ngắn mỗi đợt ưu đãi.",
    winMetric: "Số biến thể hợp lệ trên mỗi giờ làm việc và tỷ lệ duyệt lần đầu.",
    pitchAngle: "Trao sẵn tệp Workflow địa phương hóa chạy được ngay trong tuần đầu.",
  },
  {
    role: "Thương hiệu và Pháp chế",
    group: "Người giữ cổng rủi ro",
    pain: "Đại lý tự chế ảnh sai chuẩn pin, logo mất tương phản và thiếu bằng chứng kiểm duyệt.",
    winMetric: "Tỷ lệ sai phạm thương hiệu bằng 0 và đủ hồ sơ truy vết khi thanh tra.",
    pitchAngle: "Trình diễn cổng tiền kiểm chặn trước khi render và luồng Phê duyệt chặn tự duyệt.",
  },
  {
    role: "Designer và Chuyên viên nội dung",
    group: "Người dùng hằng ngày",
    pain: "Bị quá tải bởi thao tác chỉnh cỡ ảnh, thay giá, đổi địa chỉ đại lý lặp đi lặp lại.",
    winMetric: "Giảm thời gian thao tác lặp để tập trung vào ý tưởng và câu chuyện sản phẩm.",
    pitchAngle: "Định vị Dream là công cụ cắt việc nhàm chán, đi kèm Playbook mẫu dùng ngay.",
  },
];

export const PILOT_WEEKS: PilotWeek[] = [
  {
    week: "Tuần 1",
    title: "Chuẩn hóa tài sản và Playbook VF 3",
    owner: "Creative Ops, Thương hiệu và đội giải pháp",
    deliverable: "Đặt tên lại logo theo nền sáng tối, nạp bảng thông số pin chuẩn và nhập tệp Workflow 10 bước.",
  },
  {
    week: "Tuần 2",
    title: "Chạy song song 1 chiến dịch ưu đãi thật",
    owner: "Nhóm Performance (10 người dùng)",
    deliverable: "Sinh đồng bộ bộ ảnh 9:16, 1:1 và video dọc 4 giây cho 15 tỉnh thành, đối chứng với tiến độ agency.",
  },
  {
    week: "Tuần 3",
    title: "Siết phễu tiền kiểm và luồng Phê duyệt",
    owner: "Thương hiệu, Pháp chế và Creative Ops",
    deliverable: "Kiểm thử các ca gài lỗi thông số, loại bỏ phụ phí giọng nói và xác nhận 100% ấn phẩm qua hàng đợi duyệt.",
  },
  {
    week: "Tuần 4",
    title: "Nghiệm thu số liệu và ký gói năm",
    owner: "CMO, Tài chính và đội giải pháp",
    deliverable: "Chốt báo cáo EBR so sánh thời gian, chi phí trên mỗi ấn phẩm đạt chuẩn và kích hoạt lộ trình 63 tỉnh.",
  },
];

export const PILOT_EXIT_GATES: PilotExitGate[] = [
  {
    metric: "Thời gian từ brief đến bộ ấn phẩm 15 tỉnh",
    baseline: "5 đến 7 ngày làm việc",
    target: "Dưới 2 ngày (-60% trở lên)",
    measurement: "Dấu thời gian trong Nhật ký kiểm toán",
  },
  {
    metric: "Tỷ lệ ấn phẩm được duyệt ngay lần đầu",
    baseline: "0/29 mục đã duyệt (workspace Day 2)",
    target: "80% trở lên",
    measurement: "Thống kê hàng đợi Phê duyệt",
  },
  {
    metric: "Tỷ trọng chi phí điều phối LLM trên tổng credit",
    baseline: "27,1% (số liệu kiểm toán Day 2)",
    target: "Dưới 12,0%",
    measurement: "Trang Phân tích chi phí theo mô hình",
  },
  {
    metric: "Tỷ lệ nhân sự tự chạy lại Workflow ở tuần 4",
    baseline: "0% (nhóm mới tiếp cận)",
    target: "70% trở lên",
    measurement: "Số thành viên có lượt chạy hợp lệ tuần 4",
  },
];

export const RETENTION_LOOPS: RetentionLoop[] = [
  {
    title: "Khóa tri thức thương hiệu qua Playbook",
    cadence: "Cập nhật mỗi khi ra dòng xe mới",
    mechanism: "Đưa quy chuẩn màu sắc, bố cục, câu chữ pháp lý và thông số kỹ thuật vào gói SKILL.md đồng bộ từ GitHub.",
    antiChurn: "Tri thức tích lũy càng nhiều thì chi phí chuyển sang công cụ rời rạc càng cao.",
  },
  {
    title: "Khóa quy trình lặp bằng thư viện Workflow",
    cadence: "Hằng tuần",
    mechanism: "Chuẩn hóa 5 đồ thị dùng lại cho đổi ưu đãi, ra mắt showroom, video ngắn 9:16, thư điện tử và quảng cáo theo mùa.",
    antiChurn: "Nhân sự mới chỉ cần điền brief vào node ask là xuất đúng chuẩn trong ngày đầu nhận việc.",
  },
  {
    title: "Khóa dữ liệu hiệu quả qua kết nối quảng cáo",
    cadence: "Sau mỗi đợt chạy quảng cáo",
    mechanism: "Đẩy ấn phẩm qua TikTok Ads, Facebook Ads và đọc ngược chỉ số chuyển đổi qua Supermetrics để tinh chỉnh mẫu.",
    antiChurn: "Dream trở thành vòng lặp tối ưu hiệu quả bán hàng chứ không chỉ là hộp công cụ sinh ảnh.",
  },
  {
    title: "Nhịp rà soát điều hành mỗi 2 tuần",
    cadence: "2 tuần 1 lần (EBR)",
    mechanism: "Đội chăm sóc khách hàng cùng Trưởng Performance xem tỷ lệ duyệt, chi phí trên mỗi ấn phẩm đạt chuẩn và lỗi phổ biến.",
    antiChurn: "Phát hiện sớm nhóm giảm tần suất sử dụng trước khi hợp đồng tới kỳ gia hạn.",
  },
];

export const EXPANSION_WAVES: ExpansionWave[] = [
  {
    wave: "Sóng 1 (Tháng 1)",
    timeline: "Pilot tập trung",
    scope: "Performance Marketing cho VF 3 và VF 5 tại 15 tỉnh",
    creditsPerMonth: "25.000",
    users: "10",
    trigger: "Vượt qua cả 4 cổng nghiệm thu Pilot tuần 4",
  },
  {
    wave: "Sóng 2 (Tháng 2 đến 4)",
    timeline: "Phủ mạng lưới nội địa",
    scope: "63 tỉnh thành, đại lý khu vực và toàn bộ dòng xe du lịch",
    creditsPerMonth: "65.000",
    users: "45",
    trigger: "Tỷ lệ duyệt lần đầu đạt trên 85% liên tiếp 2 tháng",
  },
  {
    wave: "Sóng 3 (Tháng 5 đến 8)",
    timeline: "Mở rộng quốc tế",
    scope: "Ấn Độ, Indonesia, Philippines, Mỹ và châu Âu (nhiều ngôn ngữ)",
    creditsPerMonth: "140.000",
    users: "90",
    trigger: "Bổ sung Playbook đa ngôn ngữ và nhãn chuẩn hóa C2PA",
  },
  {
    wave: "Sóng 4 (Tháng 9 đến 12)",
    timeline: "Hệ sinh thái Vingroup",
    scope: "Xe máy điện, hậu mãi và nhân bản sang GSM, Vinhomes, Vincom qua MCP",
    creditsPerMonth: "240.000",
    users: "160+",
    trigger: "Chi phí mỗi ấn phẩm giảm trên 60% và phân bổ ngân sách theo đơn vị",
  },
];

export const PRODUCT_FIXES: ProductFix[] = [
  {
    priority: "P0",
    area: "Ghi nhớ dùng chung cấp thương hiệu",
    issueFromAudit: "Day 2 cho thấy Ghi nhớ đang khóa cá nhân (3/30 mục), không chia sẻ được kinh nghiệm giữa các thành viên.",
    proposal: "Mở kho Ghi nhớ dùng chung do Trưởng thương hiệu duyệt để cả đội áp dụng đồng bộ quy tắc hình ảnh.",
  },
  {
    priority: "P0",
    area: "Hạn mức credit theo phòng ban",
    issueFromAudit: "Gói chào mừng 100.000 credit ở Day 2 chưa tách ngân sách theo thương hiệu hay phòng ban.",
    proposal: "Thêm trần chi tiêu theo chiến dịch, đại lý và cảnh báo sớm khi điều phối LLM vượt 15% tổng chi phí.",
  },
  {
    priority: "P0",
    area: "Truy vết kiểm duyệt ngược và C2PA",
    issueFromAudit: "Day 2 ghi nhận thẻ cảnh báo An toàn nội dung không có liên kết về phiên gốc và chưa có metadata máy đọc.",
    proposal: "Gắn mã định danh hai chiều từ bảng cảnh báo về phiên gốc và nhúng chuẩn C2PA khi tải về.",
  },
  {
    priority: "P1",
    area: "Tích hợp cổng tiền kiểm 0 credit",
    issueFromAudit: "Node Video ở Day 2 lệch tỉ lệ khung hình đầu và ca P2 giọng nói lặp 4 lần tốn gấp 35,8 lần.",
    proposal: "Kiểm tra hợp đồng tỉ lệ, tách chỉ dẫn diễn xuất [...] và gắn nhãn logo nền sáng tối ngay trước khi render.",
  },
  {
    priority: "P1",
    area: "Đối chiếu hiệu quả quảng cáo trực tiếp",
    issueFromAudit: "Trang Phân tích hiện mới dừng ở chi phí sản xuất, chưa nối ngược tỷ lệ nhấp và chi phí mỗi khách tiềm năng.",
    proposal: "Kéo chỉ số từ TikTok Ads, Facebook Ads và Supermetrics về cạnh từng bộ ấn phẩm để đội ngũ biết mẫu nào bán tốt.",
  },
];

export const WORKFLOW_NODES_PREVIEW: WorkflowNodePreview[] = [
  { step: 1, id: "ask-campaign", type: "ask", label: "Thu thập brief chiến dịch", detail: "Dòng xe, ưu đãi đã duyệt, danh sách tỉnh thành, chú thích WLTP/NEDC" },
  { step: 2, id: "media-studio", type: "media", label: "Ảnh xe studio và logo chuẩn", detail: "Khóa ảnh xe gốc kèm biến thể logo nền sáng và nền tối" },
  { step: 3, id: "text-copy", type: "text", label: "Soạn thông điệp chuẩn hóa", detail: "Viết tiêu đề và lời đọc bám sát tài liệu gốc, cấm phóng đại" },
  { step: 4, id: "agent-precheck", type: "agent", label: "Tiền kiểm 0 credit (Tầng 0)", detail: "Rà thông số pin, tách chỉ dẫn TTS, khóa tỉ lệ và chọn logo tương phản" },
  { step: 5, id: "if-compliance", type: "if", label: "Đạt cổng tiền kiểm?", detail: "Nhánh Đạt đi tiếp tới lặp tỉnh thành, nhánh Chặn chuyển thẳng về duyệt tay" },
  { step: 6, id: "foreach-provinces", type: "foreach", label: "Lặp theo tỉnh thành và đại lý", detail: "Tạo hàng loạt phiên bản từ 1 bộ tài sản khóa sẵn" },
  { step: 7, id: "image-variants", type: "image", label: "Sinh biến thể ảnh 9:16 và 1:1", detail: "Seedream 5.5, giữ nguyên dáng xe, mâm bánh và logo V" },
  { step: 8, id: "video-hook", type: "video", label: "Sinh clip mở đầu 4 giây", detail: "Veo 3.1 Lite, khớp tỉ lệ theo khung hình đầu từ bước sinh ảnh" },
  { step: 9, id: "speech-vo", type: "speech", label: "Đọc lời thoại tiếng Việt sạch", detail: "Eleven v4, đã lọc ghi chú tông giọng và giới hạn lặp tối đa 1 lần" },
  { step: 10, id: "agent-approval", type: "agent", label: "Đóng gói và chuyển Phê duyệt", detail: "Gắn nhãn miễn trừ nội dung AI và đẩy vào hàng đợi Brand/Legal" },
];

export const UNIT_ECONOMICS_NOTE = {
  imageCredits: 300,
  videoCredits: 1000,
  speechCredits: 12.8,
  baselineOrchestrationPct: 27.1,
  optimizedOrchestrationPct: 10.0,
  assumedVndPerCredit: 25,
};

export function calculateRoiSimulation(params: SimulationParams): SimulationResult {
  const imagesPerMarket = 2;
  const videosPerMarket = 1;
  const speechesPerMarket = 1;
  const totalAssets = params.campaignsPerMonth * params.marketsCount * (imagesPerMarket + videosPerMarket);

  const singleMarketMedia =
    imagesPerMarket * UNIT_ECONOMICS_NOTE.imageCredits +
    videosPerMarket * UNIT_ECONOMICS_NOTE.videoCredits +
    speechesPerMarket * UNIT_ECONOMICS_NOTE.speechCredits;
  const mediaCredits = params.campaignsPerMonth * params.marketsCount * singleMarketMedia;

  const adoption = params.precheckAdoptionPct / 100;
  // Tỷ lệ điều phối LLM giảm dần từ 27,1% (Day 2 baseline) xuống 10,0% khi áp dụng toàn bộ tiền kiểm 0 credit.
  const orchestrationRatePct =
    UNIT_ECONOMICS_NOTE.baselineOrchestrationPct -
    adoption * (UNIT_ECONOMICS_NOTE.baselineOrchestrationPct - UNIT_ECONOMICS_NOTE.optimizedOrchestrationPct);

  // Khi không có tiền kiểm, ước tính phát sinh thêm 32% chi phí tái sinh lỗi (mô phỏng từ ca P2 và lỗi tỉ lệ Day 2).
  const reworkMultiplier = 1 + (1 - adoption) * 0.32;
  const effectiveMediaCredits = mediaCredits * reworkMultiplier;
  const orchestrationCredits = effectiveMediaCredits * (orchestrationRatePct / 100);
  const totalCredits = effectiveMediaCredits + orchestrationCredits;

  const naiveCredits = mediaCredits * 1.32 * (1 + UNIT_ECONOMICS_NOTE.baselineOrchestrationPct / 100);
  const savedCredits = Math.max(0, naiveCredits - totalCredits);
  const savingsPct = naiveCredits > 0 ? (savedCredits / naiveCredits) * 100 : 0;

  const estimatedDreamCostM = (totalCredits * UNIT_ECONOMICS_NOTE.assumedVndPerCredit) / 1_000_000;
  const estimatedAgencyCostM = totalAssets * params.agencyCostPerAssetM;
  const netSavingsM = Math.max(0, estimatedAgencyCostM - estimatedDreamCostM);
  const roiMultiple = estimatedDreamCostM > 0 ? estimatedAgencyCostM / estimatedDreamCostM : 0;

  return {
    totalAssets,
    mediaCredits: effectiveMediaCredits,
    orchestrationRatePct,
    orchestrationCredits,
    totalCredits,
    naiveCredits,
    savedCredits,
    savingsPct,
    estimatedDreamCostM,
    estimatedAgencyCostM,
    netSavingsM,
    roiMultiple,
  };
}

export function buildPlanExportPayload() {
  return {
    schema: "day5-gtm-vinfast/v1",
    generatedAt: "2026-12-25T11:35:00.000Z",
    selectedBrand: "VinFast",
    heroKpis: HERO_KPIS,
    brandMatrix: BRAND_MATRIX,
    objectionCounters: OBJECTION_COUNTERS,
    stakeholders: STAKEHOLDERS,
    pilotWeeks: PILOT_WEEKS,
    pilotExitGates: PILOT_EXIT_GATES,
    retentionLoops: RETENTION_LOOPS,
    expansionWaves: EXPANSION_WAVES,
    productFixes: PRODUCT_FIXES,
    workflowArtifact: WORKFLOW_FILENAME,
    notes: "Đơn giá credit (Seedream 5.5, Veo 3.1 Lite, Eleven v4, tỷ trọng điều phối 27,1%) lấy từ kiểm toán Day 2. Quy đổi 25 VND/credit là giả định lập kế hoạch.",
  };
}
