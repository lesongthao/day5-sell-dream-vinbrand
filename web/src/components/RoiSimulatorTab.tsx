import { useMemo, useState } from "react";
import { Download, FileJson, SlidersHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/shadcn/badge";
import { Button } from "@/components/ui/shadcn/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Slider } from "@/components/ui/shadcn/slider";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/shadcn/table";
import {
  UNIT_ECONOMICS_NOTE,
  WORKFLOW_FILENAME,
  WORKFLOW_NODES_PREVIEW,
  assetUrl,
  calculateRoiSimulation,
  formatVnNumber,
} from "@/data/day5Data";

export function RoiSimulatorTab() {
  const [campaignsPerMonth, setCampaignsPerMonth] = useState(4);
  const [marketsCount, setMarketsCount] = useState(15);
  const [precheckAdoptionPct, setPrecheckAdoptionPct] = useState(85);
  const [agencyCostPerAssetM, setAgencyCostPerAssetM] = useState(1.2);

  const result = useMemo(
    () =>
      calculateRoiSimulation({
        campaignsPerMonth,
        marketsCount,
        precheckAdoptionPct,
        agencyCostPerAssetM,
      }),
    [campaignsPerMonth, marketsCount, precheckAdoptionPct, agencyCostPerAssetM],
  );

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="size-4 text-muted-foreground" />
              <CardTitle className="text-base">Tham số mô phỏng chi phí tháng</CardTitle>
            </div>
            <CardDescription>
              Mỗi tỉnh thành gồm 2 ảnh (9:16 và 1:1), 1 clip mở đầu 4 giây và 1 bản đọc giọng nói.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">Số chiến dịch mỗi tháng</span>
                <span className="num-tabular font-semibold">{formatVnNumber(campaignsPerMonth)}</span>
              </div>
              <Slider
                value={[campaignsPerMonth]}
                min={1}
                max={12}
                step={1}
                onValueChange={(vals) => setCampaignsPerMonth(vals[0] ?? 4)}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">Số tỉnh thành hoặc thị trường</span>
                <span className="num-tabular font-semibold">{formatVnNumber(marketsCount)}</span>
              </div>
              <Slider
                value={[marketsCount]}
                min={5}
                max={63}
                step={1}
                onValueChange={(vals) => setMarketsCount(vals[0] ?? 15)}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">Tỷ lệ áp dụng tiền kiểm 0 credit</span>
                <span className="num-tabular font-semibold">{formatVnNumber(precheckAdoptionPct)}%</span>
              </div>
              <Slider
                value={[precheckAdoptionPct]}
                min={0}
                max={100}
                step={5}
                onValueChange={(vals) => setPrecheckAdoptionPct(vals[0] ?? 85)}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">Chi phí thuê ngoài mỗi ấn phẩm</span>
                <span className="num-tabular font-semibold">{formatVnNumber(agencyCostPerAssetM, 1)} triệu VND</span>
              </div>
              <Slider
                value={[agencyCostPerAssetM]}
                min={0.5}
                max={3.0}
                step={0.1}
                onValueChange={(vals) => setAgencyCostPerAssetM(vals[0] ?? 1.2)}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-7">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Ước tính tiêu thụ credit và hiệu quả tài chính</CardTitle>
            <CardDescription>
              Tính theo đơn giá đo thực tế Day 2: Seedream 5.5 ({UNIT_ECONOMICS_NOTE.imageCredits} cr), Veo 3.1 Lite ({formatVnNumber(UNIT_ECONOMICS_NOTE.videoCredits)} cr), Eleven v4 ({formatVnNumber(UNIT_ECONOMICS_NOTE.speechCredits, 1)} cr).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="num-tabular grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">Sản lượng ảnh và video</p>
                <p className="mt-1 text-xl font-bold text-foreground">{formatVnNumber(result.totalAssets)}</p>
                <p className="text-xs text-muted-foreground">ấn phẩm mỗi tháng</p>
              </div>
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">Credit dự kiến</p>
                <p className="mt-1 text-xl font-bold text-foreground">{formatVnNumber(result.totalCredits)}</p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400">
                  Tiết kiệm {formatVnNumber(result.savingsPct, 1)}% so với chạy thô
                </p>
              </div>
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">Tỷ trọng điều phối LLM</p>
                <p className="mt-1 text-xl font-bold text-foreground">{formatVnNumber(result.orchestrationRatePct, 1)}%</p>
                <p className="text-xs text-muted-foreground">Nền Day 2 là 27,1%</p>
              </div>
            </div>

            <div className="num-tabular grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">Chi phí thuê ngoài giả định</p>
                <p className="mt-1 text-lg font-semibold text-foreground">
                  {formatVnNumber(result.estimatedAgencyCostM, 1)} triệu
                </p>
              </div>
              <div className="rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">Chi phí Dream quy đổi</p>
                <p className="mt-1 text-lg font-semibold text-foreground">
                  {formatVnNumber(result.estimatedDreamCostM, 1)} triệu
                </p>
              </div>
              <div className="rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">Chênh lệch tối ưu mỗi tháng</p>
                <p className="mt-1 text-lg font-semibold text-emerald-600 dark:text-emerald-400">
                  {formatVnNumber(result.netSavingsM, 1)} triệu ({formatVnNumber(result.roiMultiple, 1)}x)
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              Ghi chú minh bạch: đơn giá credit từng mô hình và tỷ trọng điều phối 27,1% lấy từ kiểm toán workspace Day 2. Hệ số quy đổi {UNIT_ECONOMICS_NOTE.assumedVndPerCredit} VND/credit và chi phí phát sinh 32% khi thiếu tiền kiểm là giả định lập kế hoạch để so sánh kịch bản.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <FileJson className="size-4 text-muted-foreground" />
                <CardTitle className="text-base">Đồ thị mẫu nhập trực tiếp vào Vita Dream</CardTitle>
              </div>
              <CardDescription>
                Tệp tuân thủ cấu trúc chuẩn pam.workflow v1 gồm 10 node không chu trình, sẵn sàng dùng cho tuần 1 Pilot VinFast.
              </CardDescription>
            </div>
            <Button size="sm" asChild>
              <a href={assetUrl(WORKFLOW_FILENAME)} download>
                <Download className="size-4" />
                <span>Tải tệp Workflow JSON</span>
              </a>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[60px]">Bước</TableHead>
                  <TableHead className="min-w-[110px]">Loại node</TableHead>
                  <TableHead className="min-w-[200px]">Tên bước</TableHead>
                  <TableHead className="min-w-[280px]">Vai trò trong chiến dịch VinFast</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {WORKFLOW_NODES_PREVIEW.map((node) => (
                  <TableRow key={node.id}>
                    <TableCell className="num-tabular text-sm text-muted-foreground">{node.step}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="shrink-0 whitespace-nowrap">
                        {node.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm font-medium text-foreground">{node.label}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{node.detail}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
