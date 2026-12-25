import { useEffect, useState } from "react";
import { Building2, Compass, Download, FileJson, LineChart, Moon, RefreshCw, ShieldCheck, Sun } from "lucide-react";
import { Badge } from "@/components/ui/shadcn/badge";
import { Button } from "@/components/ui/shadcn/button";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/shadcn/tabs";
import { StrategyTab } from "@/components/StrategyTab";
import { PilotTab } from "@/components/PilotTab";
import { RetentionTab } from "@/components/RetentionTab";
import { RoiSimulatorTab } from "@/components/RoiSimulatorTab";
import { HERO_KPIS, WORKFLOW_FILENAME, assetUrl, buildPlanExportPayload } from "@/data/day5Data";

export default function App() {
  const [dark, setDark] = useState(false);
  const [activeTab, setActiveTab] = useState("strategy");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const handleExportPlan = () => {
    const payload = buildPlanExportPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "day5_vinfast_gtm_plan.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
              <ShieldCheck className="size-4" />
            </span>
            <span className="truncate text-sm font-semibold tracking-tight">
              Day 5: Chiến lược bán và mở rộng Dream cho VinFast
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setDark((d) => !d)}
              aria-label={dark ? "Chuyển nền sáng" : "Chuyển nền tối"}
            >
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
              <span className="hidden sm:inline">{dark ? "Sáng" : "Tối"}</span>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href={assetUrl(WORKFLOW_FILENAME)} download>
                <FileJson className="size-4" />
                <span className="hidden sm:inline">Workflow mẫu</span>
              </a>
            </Button>
            <Button size="sm" onClick={handleExportPlan}>
              <Download className="size-4" />
              <span className="hidden sm:inline">Xuất kế hoạch JSON</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-7 px-4 py-8 sm:px-6">
        <section className="space-y-5">
          <div className="space-y-2.5">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="shrink-0 whitespace-nowrap">
                Thương hiệu mũi nhọn: VinFast
              </Badge>
              <Badge variant="outline" className="shrink-0 whitespace-nowrap">
                Nối tiếp dữ liệu kiểm toán Day 1 đến Day 4
              </Badge>
            </div>
            <h1 className="max-w-3xl text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Kế hoạch bán, giữ chân và mở rộng Dream cho VinFast
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Chọn VinFast làm bãi đổ bộ đầu tiên để giải quyết bài toán địa phương hóa chiến dịch 63 tỉnh thành, chốt Pilot 30 ngày bằng 4 cổng định lượng và mở rộng sản lượng 3,4 lần qua 4 sóng trong 12 tháng.
            </p>
          </div>

          <div className="num-tabular grid grid-cols-2 gap-3 lg:grid-cols-4">
            {HERO_KPIS.map((kpi) => (
              <Card key={kpi.label}>
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground">{kpi.label}</p>
                  <p
                    className={
                      kpi.accent === "positive"
                        ? "mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400"
                        : "mt-1 text-2xl font-bold text-foreground"
                    }
                  >
                    {kpi.value}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{kpi.hint}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-5">
          <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 p-1 sm:w-fit sm:flex-nowrap">
            <TabsTrigger value="strategy" className="shrink-0 whitespace-nowrap gap-1.5">
              <Building2 className="size-4" />
              <span>Chọn thương hiệu</span>
            </TabsTrigger>
            <TabsTrigger value="pilot" className="shrink-0 whitespace-nowrap gap-1.5">
              <Compass className="size-4" />
              <span>Chốt Pilot 30 ngày</span>
            </TabsTrigger>
            <TabsTrigger value="retention" className="shrink-0 whitespace-nowrap gap-1.5">
              <RefreshCw className="size-4" />
              <span>Quay lại và Mở rộng</span>
            </TabsTrigger>
            <TabsTrigger value="roi" className="shrink-0 whitespace-nowrap gap-1.5">
              <LineChart className="size-4" />
              <span>Mô phỏng ROI và Workflow</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="strategy">
            <StrategyTab />
          </TabsContent>
          <TabsContent value="pilot">
            <PilotTab />
          </TabsContent>
          <TabsContent value="retention">
            <RetentionTab />
          </TabsContent>
          <TabsContent value="roi">
            <RoiSimulatorTab />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="mt-10 border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>Bản nháp nộp nhanh Day 5: Chiến lược bán và mở rộng Dream cho VinFast</span>
          <span>Số liệu nền từ kiểm toán workspace Day 2 đến Day 4 (ngày 25/12/2026)</span>
        </div>
      </footer>
    </div>
  );
}
