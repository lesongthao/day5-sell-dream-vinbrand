import {
  Badge,
  Card,
  Grid,
  Group,
  Progress,
  ScrollArea,
  SimpleGrid,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { Award, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
import { formatNumberVi } from "../lib/formatters";
import type { Day5Report } from "../types";

interface BrandSelectionTabProps {
  report: Day5Report;
}

export function BrandSelectionTab({ report }: BrandSelectionTabProps) {
  const ev = report.upstream_evidence;
  const selected = report.brand_matrix.rankings[0];

  return (
    <Stack gap="lg">
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md">
        <Card withBorder radius="md" p="md">
          <Group justify="space-between" mb={6}>
            <Text size="xs" c="dimmed" fw={600}>
              Thương hiệu mũi nhọn
            </Text>
            <Award size={16} color="var(--mantine-color-teal-6)" />
          </Group>
          <Text fw={700} size="lg">
            {selected.brand_name}
          </Text>
          <Text size="xs" c="dimmed" mt={4}>
            Điểm tổng hợp {formatNumberVi(selected.weighted_score, 2)}/100 (hạng 1/5)
          </Text>
        </Card>

        <Card withBorder radius="md" p="md">
          <Group justify="space-between" mb={6}>
            <Text size="xs" c="dimmed" fw={600}>
              Bằng chứng Day 1 và Day 2
            </Text>
            <CheckCircle2 size={16} color="var(--mantine-color-teal-6)" />
          </Group>
          <Text fw={700} size="lg" className="tabular-metric">
            {ev.day2.confirmed_hypotheses}/10 giả thuyết
          </Text>
          <Text size="xs" c="dimmed" mt={4}>
            Đo sống {formatNumberVi(ev.day1.live_net_credits, 0)} cr Day 1 và {formatNumberVi(ev.day2.probe_credits_spent, 0)} cr 4 Probe
          </Text>
        </Card>

        <Card withBorder radius="md" p="md">
          <Group justify="space-between" mb={6}>
            <Text size="xs" c="dimmed" fw={600}>
              Độ tin cậy kiểm định Day 3
            </Text>
            <FileCheck2 size={16} color="var(--mantine-color-teal-6)" />
          </Group>
          <Text fw={700} size="lg" className="tabular-metric">
            Kappa {formatNumberVi(ev.day3.judge_v2_kappa, 3, 3)}
          </Text>
          <Text size="xs" c="dimmed" mt={4}>
            p = {formatNumberVi(ev.day3.paired_bootstrap_p_value, 3, 3)}, tiết kiệm {formatNumberVi(ev.day3.tier_routing_saving_pct, 2)}% credit định tuyến
          </Text>
        </Card>

        <Card withBorder radius="md" p="md">
          <Group justify="space-between" mb={6}>
            <Text size="xs" c="dimmed" fw={600}>
              Tự sửa lỗi Day 4
            </Text>
            <ShieldCheck size={16} color="var(--mantine-color-teal-6)" />
          </Group>
          <Text fw={700} size="lg" className="tabular-metric">
            Tiết kiệm {formatNumberVi(ev.day4.credit_saving_pct, 2)}%
          </Text>
          <Text size="xs" c="dimmed" mt={4}>
            {ev.day4.zero_credit_repaired}/{ev.day4.backlog_processed} ca vá ở 0 cr, trần cầu dao {formatNumberVi(ev.day4.circuit_breaker_cap_credits, 0)} cr
          </Text>
        </Card>
      </SimpleGrid>

      <Card withBorder radius="md" p="lg">
        <Group justify="space-between" mb="md" wrap="wrap" gap="xs">
          <div>
            <Title order={3} size="h4">
              Ma trận chọn thương hiệu Vingroup (5 tiêu chí trọng số)
            </Title>
            <Text size="sm" c="dimmed">
              Hệ thống Y tế Vinmec dẫn đầu nhờ rủi ro pháp lý y khoa cao nhất và khớp trực tiếp kiến trúc cổng chặn 0 credit.
            </Text>
          </div>
          <Badge color="teal" variant="light" size="md" tt="none" style={{ flexShrink: 0 }}>
            Chốt chọn: Vinmec
          </Badge>
        </Group>

        <ScrollArea type="auto">
          <Table striped highlightOnHover verticalSpacing="sm" miw={680}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Thương hiệu</Table.Th>
                <Table.Th>Tần suất (25%)</Table.Th>
                <Table.Th>Pháp lý (25%)</Table.Th>
                <Table.Th>Khớp Day 1-4 (20%)</Table.Th>
                <Table.Th>Tốc độ Pilot (15%)</Table.Th>
                <Table.Th>Mở rộng (15%)</Table.Th>
                <Table.Th>Tổng điểm</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {report.brand_matrix.rankings.map((row) => (
                <Table.Tr key={row.brand_id}>
                  <Table.Td>
                    <Group gap="xs" wrap="nowrap">
                      <Text fw={row.is_selected ? 700 : 500} size="sm">
                        {row.brand_name}
                      </Text>
                      {row.is_selected && (
                        <Badge color="teal" size="xs" variant="filled" tt="none" style={{ flexShrink: 0 }}>
                          Ưu tiên 1
                        </Badge>
                      )}
                    </Group>
                    <Text size="xs" c="dimmed">
                      {row.segment}
                    </Text>
                  </Table.Td>
                  <Table.Td className="tabular-metric">{row.scores.recurring_volume}</Table.Td>
                  <Table.Td className="tabular-metric">{row.scores.compliance_urgency}</Table.Td>
                  <Table.Td className="tabular-metric">{row.scores.day14_transfer_fit}</Table.Td>
                  <Table.Td className="tabular-metric">{row.scores.pilot_30d_speed}</Table.Td>
                  <Table.Td className="tabular-metric">{row.scores.multi_site_expansion}</Table.Td>
                  <Table.Td>
                    <Stack gap={4} w={110}>
                      <Text fw={700} size="sm" className="tabular-metric">
                        {formatNumberVi(row.weighted_score, 2)}
                      </Text>
                      <Progress
                        value={row.weighted_score}
                        color={row.is_selected ? "teal" : "gray"}
                        size="xs"
                        radius="xl"
                      />
                    </Stack>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </ScrollArea>

        <Text size="sm" mt="md">
          <strong>Lý do chọn Vinmec:</strong> {selected.wedge_reason}
        </Text>
      </Card>

      <Stack gap="sm">
        <Title order={3} size="h4">
          4 phản đối lớn từ ban lãnh đạo Vinmec và đối đáp bằng số liệu thực đo
        </Title>
        <Grid gap="md">
          {report.objections.map((item) => (
            <Grid.Col key={item.id} span={{ base: 12, md: 6 }}>
              <Card withBorder radius="md" p="md" h="100%">
                <Stack gap="xs" h="100%">
                  <Group justify="space-between" wrap="wrap" gap="xs">
                    <Badge color="teal" variant="light">
                      {item.id}
                    </Badge>
                    <Text size="xs" c="dimmed" fw={600}>
                      {item.owner}
                    </Text>
                  </Group>
                  <Text fw={600} size="sm">
                    Phản đối: {item.objection}
                  </Text>
                  <Text size="sm" c="dimmed">
                    {item.rebuttal}
                  </Text>
                  <Text size="xs" c="teal" fw={600} mt="auto">
                    Nguồn chứng thực: {item.proof_source}
                  </Text>
                </Stack>
              </Card>
            </Grid.Col>
          ))}
        </Grid>
      </Stack>
    </Stack>
  );
}
