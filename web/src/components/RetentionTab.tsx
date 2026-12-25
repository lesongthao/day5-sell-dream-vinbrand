import { Lock, RefreshCw, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/shadcn/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/shadcn/table";
import { EXPANSION_WAVES, PRODUCT_FIXES, RETENTION_LOOPS } from "@/data/day5Data";

export function RetentionTab() {
  return (
    <div className="space-y-5">
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <RefreshCw className="size-4 text-muted-foreground" />
          <h2 className="text-base font-semibold text-foreground">4 vòng khóa giữ chân để khách hàng quay lại hằng tuần</h2>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {RETENTION_LOOPS.map((loop) => (
            <Card key={loop.title}>
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Lock className="size-4 shrink-0 text-muted-foreground" />
                  <CardTitle className="text-sm">{loop.title}</CardTitle>
                  <Badge variant="secondary" className="shrink-0 whitespace-nowrap">
                    {loop.cadence}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                <p>{loop.mechanism}</p>
                <p className="text-xs font-medium text-foreground">Tác động giữ chân: {loop.antiChurn}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="size-4 text-emerald-600 dark:text-emerald-400" />
            <CardTitle className="text-base">Thang mở rộng 4 sóng trong 12 tháng</CardTitle>
          </div>
          <CardDescription>
            Mỗi bước tăng ngân sách credit đều gắn với một tín hiệu thành công nghiệp vụ rõ ràng, không thúc ép bán sớm.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[140px]">Sóng mở rộng</TableHead>
                  <TableHead className="min-w-[230px]">Phạm vi triển khai</TableHead>
                  <TableHead className="min-w-[125px] text-right">Credit/tháng</TableHead>
                  <TableHead className="min-w-[95px] text-right">Người dùng</TableHead>
                  <TableHead className="min-w-[230px]">Điều kiện kích hoạt</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {EXPANSION_WAVES.map((wave) => (
                  <TableRow key={wave.wave}>
                    <TableCell>
                      <p className="text-sm font-semibold text-foreground">{wave.wave}</p>
                      <p className="text-xs text-muted-foreground">{wave.timeline}</p>
                    </TableCell>
                    <TableCell className="text-sm text-foreground">{wave.scope}</TableCell>
                    <TableCell className="num-tabular text-right text-sm font-semibold text-foreground">
                      {wave.creditsPerMonth}
                    </TableCell>
                    <TableCell className="num-tabular text-right text-sm text-muted-foreground">
                      {wave.users}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{wave.trigger}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">5 hạng mục sản phẩm Dream cần hoàn thiện để giữ khách doanh nghiệp</CardTitle>
          <CardDescription>
            Đúc kết trực tiếp từ các điểm nghẽn phát hiện trong quá trình kiểm toán workspace Day 2 đến Day 4.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[70px]">Ưu tiên</TableHead>
                  <TableHead className="min-w-[190px]">Hạng mục</TableHead>
                  <TableHead className="min-w-[240px]">Bằng chứng kiểm toán Day 2</TableHead>
                  <TableHead className="min-w-[250px]">Đề xuất nâng cấp</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PRODUCT_FIXES.map((fix) => (
                  <TableRow key={fix.area}>
                    <TableCell>
                      <Badge variant={fix.priority === "P0" ? "default" : "secondary"} className="shrink-0 whitespace-nowrap">
                        {fix.priority}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm font-medium text-foreground">{fix.area}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{fix.issueFromAudit}</TableCell>
                    <TableCell className="text-sm text-foreground">{fix.proposal}</TableCell>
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
