import { useEffect, useState } from "react";
import {
  ActionIcon,
  AppShell,
  Badge,
  Button,
  Container,
  Group,
  Loader,
  Stack,
  Tabs,
  Text,
  Title,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import { Building2, Calculator, Download, Moon, Rocket, Sun, TrendingUp } from "lucide-react";
import { BrandSelectionTab } from "./components/BrandSelectionTab";
import { PilotPlanTab } from "./components/PilotPlanTab";
import { RetentionExpansionTab } from "./components/RetentionExpansionTab";
import { RoiWorkflowTab } from "./components/RoiWorkflowTab";
import { formatSourceModeVi } from "./lib/formatters";
import type { Day5Report } from "./types";

export function App() {
  const { setColorScheme } = useMantineColorScheme();
  const computedScheme = useComputedColorScheme("light", { getInitialValueInEffect: true });
  const [report, setReport] = useState<Day5Report | null>(null);
  const [error, setError] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string | null>("brand");

  useEffect(() => {
    fetch("./data/day5/day5_gtm_report.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Không tải được dữ liệu Day 5 (HTTP ${res.status}).`);
        }
        return res.json() as Promise<Day5Report>;
      })
      .then(setReport)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Lỗi đọc báo cáo chiến lược Day 5.");
      });
  }, []);

  const toggleScheme = () => {
    setColorScheme(computedScheme === "dark" ? "light" : "dark");
  };

  return (
    <AppShell header={{ height: { base: 72, sm: 68 } }} padding="md">
      <AppShell.Header>
        <Container size="xl" h="100%">
          <Group justify="space-between" h="100%" wrap="nowrap" gap="xs">
            <Group gap="xs" wrap="nowrap" style={{ minWidth: 0 }}>
              <Building2 size={20} color="var(--mantine-color-teal-6)" style={{ flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <Title order={1} size="h5" lineClamp={1}>
                  Day 5: Chiến lược bán Vita Dream cho Vinmec
                </Title>
                <Text size="xs" c="dimmed" lineClamp={1}>
                  Nối mạch bằng chứng sống Day 1 đến Day 4 cho mạng lưới 13 cơ sở y tế chuẩn JCI
                </Text>
              </div>
            </Group>

            <Group gap="xs" wrap="nowrap" style={{ flexShrink: 0 }}>
              <Badge color="teal" variant="light" visibleFrom="sm" tt="none">
                9 bước / 0 lỗi lược đồ
              </Badge>
              <Button
                component="a"
                href="./assets/day5/vinmec-day5-pilot-workflow.json"
                download="vinmec-day5-pilot-workflow.json"
                variant="light"
                color="teal"
                size="xs"
                leftSection={<Download size={14} />}
                visibleFrom="md"
              >
                Tải Workflow
              </Button>
              <ActionIcon
                variant="default"
                size="lg"
                onClick={toggleScheme}
                aria-label="Đổi chế độ sáng tối"
              >
                {computedScheme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </ActionIcon>
            </Group>
          </Group>
        </Container>
      </AppShell.Header>

      <AppShell.Main>
        <Container size="xl" py="sm">
          {error && (
            <Text c="red" fw={600}>
              {error}
            </Text>
          )}
          {!report && !error && (
            <Group justify="center" py="xl">
              <Loader color="teal" size="md" />
              <Text size="sm" c="dimmed">
                Đang tải dữ liệu chiến lược Vinmec...
              </Text>
            </Group>
          )}
          {report && (
            <Stack gap="md">
              <Tabs value={activeTab} onChange={setActiveTab} color="teal" variant="outline">
                <Tabs.List style={{ flexWrap: "wrap" }}>
                  <Tabs.Tab value="brand" leftSection={<Building2 size={15} />}>
                    Chọn thương hiệu
                  </Tabs.Tab>
                  <Tabs.Tab value="pilot" leftSection={<Rocket size={15} />}>
                    Pilot 30 ngày
                  </Tabs.Tab>
                  <Tabs.Tab value="growth" leftSection={<TrendingUp size={15} />}>
                    Giữ chân và Mở rộng
                  </Tabs.Tab>
                  <Tabs.Tab value="simulator" leftSection={<Calculator size={15} />}>
                    Mô phỏng ROI và Workflow
                  </Tabs.Tab>
                </Tabs.List>

                <Tabs.Panel value="brand" pt="md">
                  <BrandSelectionTab report={report} />
                </Tabs.Panel>
                <Tabs.Panel value="pilot" pt="md">
                  <PilotPlanTab report={report} />
                </Tabs.Panel>
                <Tabs.Panel value="growth" pt="md">
                  <RetentionExpansionTab report={report} />
                </Tabs.Panel>
                <Tabs.Panel value="simulator" pt="md">
                  <RoiWorkflowTab report={report} />
                </Tabs.Panel>
              </Tabs>

              <Group
                justify="space-between"
                pt="md"
                mt="md"
                wrap="wrap"
                gap="xs"
                style={{ borderTop: "1px solid var(--mantine-color-default-border)" }}
              >
                <Text size="xs" c="dimmed">
                  Hồ sơ Day 5: Chiến lược bán hàng, giữ chân và mở rộng Vita Dream cho Hệ thống Y tế Vinmec
                </Text>
                <Text size="xs" c="dimmed">
                  Nguồn dữ liệu: {formatSourceModeVi(report.upstream_source_mode)}
                </Text>
              </Group>
            </Stack>
          )}
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}

export default App;
