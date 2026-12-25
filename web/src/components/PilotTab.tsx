import { Target, Users } from "lucide-react";
import { Badge } from "@/components/ui/shadcn/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/shadcn/table";
import { PILOT_EXIT_GATES, PILOT_WEEKS, STAKEHOLDERS } from "@/data/day5Data";

export function PilotTab() {
  return (
    <div className="space-y-5">
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Users className="size-4 text-muted-foreground" />
          <h2 className="text-base font-semibold text-foreground">Bản đồ 4 nhóm ra quyết định tại VinFast</h2>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {STAKEHOLDERS.map((person) => (
            <Card key={person.role} className="flex flex-col">
              <CardHeader className="pb-2">
                <Badge variant="secondary" className="w-fit shrink-0 whitespace-nowrap">
                  {person.group}
                </Badge>
                <CardTitle className="mt-1.5 text-sm leading-snug">{person.role}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs leading-relaxed text-muted-foreground">
                <div>
                  <p className="font-medium text-foreground">Điểm đau chính</p>
                  <p>{person.pain}</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Chỉ số thành công</p>
                  <p>{person.winMetric}</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Góc mở lời</p>
                  <p>{person.pitchAngle}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Kế hoạch triển khai Pilot 4 tuần</CardTitle>
            <CardDescription>
              Bán gói thử nghiệm có mục tiêu đo được cho chiến dịch VF 3 và VF 5, không bán tài khoản mở đại trà.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {PILOT_WEEKS.map((item) => (
              <div key={item.week} className="rounded-lg border border-border p-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="shrink-0 whitespace-nowrap">
                    {item.week}
                  </Badge>
                  <p className="text-sm font-semibold text-foreground">{item.title}</p>
                </div>
                <p className="mt-1.5 text-xs font-medium text-muted-foreground">Phụ trách: {item.owner}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.deliverable}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Target className="size-4 text-emerald-600 dark:text-emerald-400" />
              <CardTitle className="text-base">4 cổng nghiệm thu chuyển sang hợp đồng năm</CardTitle>
            </div>
            <CardDescription>
              Chốt trước ngưỡng thắng để buổi đánh giá tuần 4 đi thẳng vào quyết định mở rộng.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[160px]">Chỉ số</TableHead>
                    <TableHead className="min-w-[125px]">Mốc nền</TableHead>
                    <TableHead className="min-w-[125px]">Mục tiêu đạt</TableHead>
                    <TableHead className="min-w-[140px]">Nguồn đo</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {PILOT_EXIT_GATES.map((gate) => (
                    <TableRow key={gate.metric}>
                      <TableCell className="text-sm font-medium text-foreground">{gate.metric}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{gate.baseline}</TableCell>
                      <TableCell className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        {gate.target}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">{gate.measurement}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
