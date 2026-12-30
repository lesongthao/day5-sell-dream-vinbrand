import { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Grid,
  Group,
  SimpleGrid,
  Slider,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { Download, GitBranch, SlidersHorizontal } from "lucide-react";
import { formatNumberVi, formatVndMillion, runInteractiveRoi } from "../lib/formatters";
import type { Day5Report } from "../types";

interface RoiWorkflowTabProps {
  report: Day5Report;
}

const NODE_TYPE_COLORS: Record<string, string> = {
  ask: "blue",
  text: "teal",
  if: "orange",
  image: "cyan",
  speech: "indigo",
  agent: "red",
};

export function RoiWorkflowTab({ report }: RoiWorkflowTabProps) {
  const [hospitals, setHospitals] = useState<number>(4);
  const [assetsPerHospital, setAssetsPerHospital] = useState<number>(75);
  const [visualPct, setVisualPct] = useState<number>(50);
  const [voicePct, setVoicePct] = useState<number>(65);
  const [defectPct, setDefectPct] = useState<number>(20);
  const [grayZonePct, setGrayZonePct] = useState<number>(10);

  const sim = useMemo(
    () =>
      runInteractiveRoi(
        hospitals,
        assetsPerHospital,
        visualPct,
        voicePct,
        defectPct,
        grayZonePct,
        report.unit_credits,
      ),
    [hospitals, assetsPerHospital, visualPct, voicePct, defectPct, grayZonePct, report.unit_credits],
  );

  return (
    <Stack gap="lg">
      <Grid gap="md">
        <Grid.Col span={{ base: 12, lg: 5 }}>
          <Card withBorder radius="md" p="lg" h="100%">
            <Group gap="xs" mb="md">
              <SlidersHorizontal size={18} color="var(--mantine-color-teal-6)" />
              <Title order={3} size="h4">
                Tham số quy mô Vinmec (đơn giá thực Day 1-4)
              </Title>
            </Group>
            <Stack gap="md">
              <div>
                <Group justify="space-between" mb={4}>
                  <Text size="xs" fw={600}>
                    Số cơ sở Vinmec triển khai
                  </Text>
                  <Text size="xs" fw={700} className="tabular-metric">
                    {hospitals} cơ sở
                  </Text>
                </Group>
                <Slider value={hospitals} onChange={setHospitals} min={1} max={13} step={1} color="teal" />
              </div>

              <div>
                <Group justify="space-between" mb={4}>
                  <Text size="xs" fw={600}>
                    Ấn phẩm y khoa mỗi cơ sở / tháng
                  </Text>
                  <Text size="xs" fw={700} className="tabular-metric">
                    {assetsPerHospital} ấn phẩm
                  </Text>
                </Group>
                <Slider value={assetsPerHospital} onChange={setAssetsPerHospital} min={20} max={120} step={5} color="teal" />
              </div>

              <div>
                <Group justify="space-between" mb={4}>
                  <Text size="xs" fw={600}>
                    Tỷ lệ cần sinh ảnh Seedream 5.5 (300 cr)
                  </Text>
                  <Text size="xs" fw={700} className="tabular-metric">
                    {visualPct}%
                  </Text>
                </Group>
                <Slider value={visualPct} onChange={setVisualPct} min={10} max={100} step={5} color="teal" />
              </div>

              <div>
                <Group justify="space-between" mb={4}>
                  <Text size="xs" fw={600}>
                    Tỷ lệ cần giọng đọc Eleven v4 (11 cr)
                  </Text>
                  <Text size="xs" fw={700} className="tabular-metric">
                    {voicePct}%
                  </Text>
                </Group>
                <Slider value={voicePct} onChange={setVoicePct} min={10} max={100} step={5} color="teal" />
              </div>

              <div>
                <Group justify="space-between" mb={4}>
                  <Text size="xs" fw={600}>
                    Tỷ lệ bản nháp cần tự sửa lỗi (Day 4)
                  </Text>
                  <Text size="xs" fw={700} className="tabular-metric">
                    {defectPct}%
                  </Text>
                </Group>
                <Slider value={defectPct} onChange={setDefectPct} min={5} max={45} step={1} color="teal" />
              </div>

              <div>
                <Group justify="space-between" mb={4}>
                  <Text size="xs" fw={600}>
                    Tỷ lệ vùng xám gọi Agent thẩm định (88 cr)
                  </Text>
                  <Text size="xs" fw={700} className="tabular-metric">
                    {grayZonePct}%
                  </Text>
                </Group>
                <Slider value={grayZonePct} onChange={setGrayZonePct} min={5} max={35} step={1} color="teal" />
              </div>
            </Stack>
          </Card>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 7 }}>
          <Card withBorder radius="md" p="lg" h="100%">
            <Title order={3} size="h4" mb="md">
              Kết quả dự toán ngân sách và hiệu quả ROI hằng tháng
            </Title>
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm" mb="md">
              <Stack gap={2} p="sm" style={{ border: "1px solid var(--mantine-color-default-border)", borderRadius: "var(--mantine-radius-md)" }}>
                <Text size="xs" c="dimmed">
                  Tổng ngân sách Dream / tháng
                </Text>
                <Text fw={700} size="lg" className="tabular-metric">
                  {formatNumberVi(sim.dreamCredits, 0)} cr
                </Text>
                <Text size="xs" c="teal">
                  Quy đổi khoảng {formatVndMillion(sim.dreamVnd)} ({formatNumberVi(sim.totalAssets, 0)} ấn phẩm)
                </Text>
              </Stack>

              <Stack gap={2} p="sm" style={{ border: "1px solid var(--mantine-color-default-border)", borderRadius: "var(--mantine-radius-md)" }}>
                <Text size="xs" c="dimmed">
                  Tiết kiệm so với thuê Agency
                </Text>
                <Text fw={700} size="lg" c="teal" className="tabular-metric">
                  {formatVndMillion(sim.netSavingVnd)}
                </Text>
                <Text size="xs" c="dimmed">
                  Giảm {formatNumberVi(sim.agencySavingPct, 1)}% so với mức {formatVndMillion(sim.agencyVnd)}
                </Text>
              </Stack>

              <Stack gap={2} p="sm" style={{ border: "1px solid var(--mantine-color-default-border)", borderRadius: "var(--mantine-radius-md)" }}>
                <Text size="xs" c="dimmed">
                  Tiết kiệm credit nhờ kiến trúc Day 4
                </Text>
                <Text fw={700} size="lg" className="tabular-metric">
                  {formatNumberVi(sim.workflowSavingPct, 1)}%
                </Text>
                <Text size="xs" c="dimmed">
                  So với chạy lại toàn đồ thị {formatNumberVi(sim.naiveCredits, 0)} cr
                </Text>
              </Stack>

              <Stack gap={2} p="sm" style={{ border: "1px solid var(--mantine-color-default-border)", borderRadius: "var(--mantine-radius-md)" }}>
                <Text size="xs" c="dimmed">
                  Thời gian Hội đồng Y khoa tiết kiệm
                </Text>
                <Text fw={700} size="lg" className="tabular-metric">
                  {formatNumberVi(sim.hoursSaved, 0)} giờ/tháng
                </Text>
                <Text size="xs" c="dimmed">
                  Giảm {formatNumberVi(report.pilot_roi_baseline.sla_reduction_pct, 1)}% thời gian chờ duyệt từng ấn phẩm
                </Text>
              </Stack>
            </SimpleGrid>

            <Table verticalSpacing="xs">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Hạng mục tiêu thụ credit</Table.Th>
                  <Table.Th ta="right">Ước tính/tháng</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                <Table.Tr>
                  <Table.Td>
                    Cổng pháp lý ({formatNumberVi(report.unit_credits.legal_gate_cr, 0)} cr) và Soạn kịch bản chuẩn ({formatNumberVi(report.unit_credits.text_draft_cr, 0)} cr)
                  </Table.Td>
                  <Table.Td ta="right" className="tabular-metric">
                    {formatNumberVi(sim.breakdown.scriptAndGate, 0)} cr
                  </Table.Td>
                </Table.Tr>
                <Table.Tr>
                  <Table.Td>
                    Sinh ảnh minh họa 9:16 Seedream 5.5 ({formatNumberVi(report.unit_credits.seedream_image_cr, 0)} cr)
                  </Table.Td>
                  <Table.Td ta="right" className="tabular-metric">
                    {formatNumberVi(sim.breakdown.visualSeedream, 0)} cr
                  </Table.Td>
                </Table.Tr>
                <Table.Tr>
                  <Table.Td>
                    Giọng đọc tư vấn Eleven v4 ({formatNumberVi(report.unit_credits.eleven_v4_voice_cr, 0)} cr)
                  </Table.Td>
                  <Table.Td ta="right" className="tabular-metric">
                    {formatNumberVi(sim.breakdown.voiceEleven, 0)} cr
                  </Table.Td>
                </Table.Tr>
                <Table.Tr>
                  <Table.Td>
                    Sửa cục bộ Tầng 1 sau lọc 0 cr ({formatNumberVi(report.unit_credits.local_rewrite_cr, 0)} cr)
                  </Table.Td>
                  <Table.Td ta="right" className="tabular-metric">
                    {formatNumberVi(sim.breakdown.tier1Rewrite, 0)} cr
                  </Table.Td>
                </Table.Tr>
                <Table.Tr>
                  <Table.Td>
                    Thẩm định chuyên sâu vùng xám bằng Node Agent ({formatNumberVi(report.unit_credits.agent_audit_cr, 0)} cr)
                  </Table.Td>
                  <Table.Td ta="right" className="tabular-metric">
                    {formatNumberVi(sim.breakdown.grayZoneAgent, 0)} cr
                  </Table.Td>
                </Table.Tr>
              </Table.Tbody>
            </Table>
          </Card>
        </Grid.Col>
      </Grid>

      <Card withBorder radius="md" p="lg">
        <Group justify="space-between" mb="md" wrap="wrap" gap="sm">
          <Group gap="xs">
            <GitBranch size={18} color="var(--mantine-color-teal-6)" />
            <div>
              <Title order={3} size="h4">
                Đồ thị Pilot Vinmec chuẩn pam.workflow v1 ({report.workflow_summary.node_count} bước, {report.workflow_summary.edge_count} cạnh)
              </Title>
              <Text size="xs" c="dimmed">
                Đã kiểm định tĩnh 0 lỗi lược đồ, sẵn sàng nạp trực tiếp trên dream.vita.day.
              </Text>
            </div>
          </Group>
          <Button
            component="a"
            href={`./${report.workflow_summary.file}`}
            download="vinmec-day5-pilot-workflow.json"
            color="teal"
            leftSection={<Download size={16} />}
            size="sm"
          >
            Tải tệp JSON Workflow
          </Button>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="sm">
          {report.workflow_summary.nodes.map((node) => (
            <Stack
              key={node.id}
              gap={4}
              p="sm"
              style={{ border: "1px solid var(--mantine-color-default-border)", borderRadius: "var(--mantine-radius-md)" }}
            >
              <Group justify="space-between" wrap="nowrap" gap="xs">
                <Badge color={NODE_TYPE_COLORS[node.type] ?? "gray"} variant="light" size="xs">
                  {node.type}
                </Badge>
                <Text size="xs" c="dimmed">
                  {node.id}
                </Text>
              </Group>
              <Text size="xs" fw={600}>
                {node.label}
              </Text>
            </Stack>
          ))}
        </SimpleGrid>
      </Card>
    </Stack>
  );
}
