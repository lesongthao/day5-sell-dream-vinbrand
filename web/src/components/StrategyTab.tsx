import { CheckCircle2, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/shadcn/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/shadcn/table";
import { BRAND_MATRIX, OBJECTION_COUNTERS, VALUE_FIT_ITEMS, type BrandEvaluation } from "@/data/day5Data";

function decisionBadgeVariant(decision: BrandEvaluation["decision"]): "default" | "secondary" | "outline" {
  if (decision === "Chọn mũi nhọn") return "default";
  if (decision === "Sóng 2") return "secondary";
  return "outline";
}

export function StrategyTab() {
  return (
    <div className="space-y-5">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Ma trận chọn bãi đổ bộ trong hệ sinh thái Vingroup</CardTitle>
          <CardDescription>
            Chấm theo tần suất sản xuất nội dung, độ khớp với tính năng Dream đang có và rào cản pháp lý ban đầu.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[110px]">Thương hiệu</TableHead>
                  <TableHead className="min-w-[125px]">Quyết định</TableHead>
                  <TableHead className="min-w-[140px]">Tần suất nội dung</TableHead>
                  <TableHead className="min-w-[230px]">Độ khớp tính năng Dream</TableHead>
                  <TableHead className="min-w-[210px]">Rào cản pháp lý đầu vào</TableHead>
                  <TableHead className="min-w-[220px]">Lý do ưu tiên</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {BRAND_MATRIX.map((row) => (
                  <TableRow key={row.brand} className={row.brand === "VinFast" ? "bg-muted/50" : undefined}>
                    <TableCell className="font-semibold text-foreground">{row.brand}</TableCell>
                    <TableCell>
                      <Badge variant={decisionBadgeVariant(row.decision)} className="shrink-0 whitespace-nowrap">
                        {row.decision}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{row.frequency}</TableCell>
                    <TableCell className="text-sm text-foreground">{row.dreamFit}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{row.legalBarrier}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{row.reason}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Khớp nỗi đau VinFast với tính năng sẵn có</CardTitle>
            <CardDescription>
              Mỗi cam kết giá trị đều gắn với một bề mặt sản phẩm đã kiểm chứng ở Day 2.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {VALUE_FIT_ITEMS.map((item) => (
              <div key={item.title} className="rounded-lg border border-border p-3.5">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <p className="text-xs font-medium text-muted-foreground">{item.dreamSurface}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.outcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Xử lý 4 phản đối lớn nhất khi chào bán</CardTitle>
            <CardDescription>
              Phòng thủ bằng cơ chế kỹ thuật và số liệu thực nghiệm từ Day 2 đến Day 4.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {OBJECTION_COUNTERS.map((item) => (
              <div key={item.objection} className="rounded-lg border border-border p-3.5">
                <div className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-foreground" />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-foreground">{item.objection}</p>
                      <Badge variant="outline" className="shrink-0 whitespace-nowrap">
                        {item.riskTag}
                      </Badge>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.counter}</p>
                    <p className="text-xs text-muted-foreground">{item.evidence}</p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
