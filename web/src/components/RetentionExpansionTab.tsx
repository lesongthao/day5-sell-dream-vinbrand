import {
  Badge,
  Card,
  Group,
  ScrollArea,
  SimpleGrid,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { Layers, Repeat, Wrench } from "lucide-react";
import { formatNumberVi, formatVndMillion } from "../lib/formatters";
import type { Day5Report } from "../types";

interface RetentionExpansionTabProps {
  report: Day5Report;
}

export function RetentionExpansionTab({ report }: RetentionExpansionTabProps) {
  return (
    <Stack gap="lg">
      <Stack gap="sm">
        <Group gap="xs">
          <Repeat size={18} color="var(--mantine-color-teal-6)" />
          <Title order={3} size="h4">
            4 vòng khóa giữ chân hằng tuần trong quy trình bệnh viện
          </Title>
        </Group>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
          {report.retention_loops.map((loop) => (
            <Card key={loop.loop_id} withBorder radius="md" p="md">
              <Stack gap="xs">
                <Group justify="space-between" wrap="wrap" gap="xs">
                  <Badge color="teal" variant="light">
                    {loop.loop_id}
                  </Badge>
                  <Badge variant="outline" color="gray" size="sm" tt="none" style={{ flexShrink: 0 }}>
                    {loop.cadence}
                  </Badge>
                </Group>
                <Text fw={700} size="sm">
                  {loop.name}
                </Text>
                <Text size="xs" c="dimmed">
                  <strong>Kích hoạt:</strong> {loop.trigger}
                </Text>
                <Text size="xs">
                  <strong>Lý do đội ngũ quay lại:</strong> {loop.stickiness}
                </Text>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      </Stack>

      <Card withBorder radius="md" p="lg">
        <Group gap="xs" mb="md">
          <Layers size={18} color="var(--mantine-color-teal-6)" />
          <div>
            <Title order={3} size="h4">
              Thang mở rộng 4 sóng trong 12 tháng (từ 1 cơ sở lên toàn mạng lưới 13 cơ sở)
            </Title>
            <Text size="xs" c="dimmed">
              Toàn bộ dự toán credit tính theo đơn giá thực đo Day 1 đến Day 4, không giả định số liệu ngoài.
            </Text>
          </div>
        </Group>

        <ScrollArea type="auto">
          <Table striped highlightOnHover verticalSpacing="sm" miw={720}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Sóng</Table.Th>
                <Table.Th>Phạm vi triển khai</Table.Th>
                <Table.Th>Số cơ sở</Table.Th>
                <Table.Th>Ấn phẩm/tháng</Table.Th>
                <Table.Th>Credit/tháng</Table.Th>
                <Table.Th>Tiết kiệm so với agency</Table.Th>
                <Table.Th>Mốc mở khóa</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {report.expansion_waves.map((wave) => (
                <Table.Tr key={wave.wave_id}>
                  <Table.Td>
                    <Badge color="teal" variant="light" mb={4}>
                      {wave.wave_id}
                    </Badge>
                    <Text size="xs" c="dimmed">
                      {wave.period}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="xs" fw={500}>
                      {wave.scope}
                    </Text>
                  </Table.Td>
                  <Table.Td className="tabular-metric">{wave.hospitals}</Table.Td>
                  <Table.Td className="tabular-metric">{formatNumberVi(wave.monthly_assets, 0)}</Table.Td>
                  <Table.Td className="tabular-metric" fw={600}>
                    {formatNumberVi(wave.monthly_credits, 0)} cr
                  </Table.Td>
                  <Table.Td className="tabular-metric" c="teal" fw={600}>
                    {formatVndMillion(wave.monthly_saving_vnd)}/tháng
                  </Table.Td>
                  <Table.Td>
                    <Text size="xs" c="dimmed">
                      {wave.milestone}
                    </Text>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </ScrollArea>
      </Card>

      <Card withBorder radius="md" p="lg">
        <Group gap="xs" mb="md">
          <Wrench size={18} color="var(--mantine-color-teal-6)" />
          <Title order={3} size="h4">
            5 hạng mục nâng cấp sản phẩm Dream đề xuất từ kiểm toán Day 2
          </Title>
        </Group>
        <ScrollArea type="auto">
          <Table verticalSpacing="sm" miw={640}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Mã</Table.Th>
                <Table.Th>Bằng chứng Day 2</Table.Th>
                <Table.Th>Khoảng trống hiện tại</Table.Th>
                <Table.Th>Đề xuất nâng cấp phục vụ Vinmec</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {report.product_roadmap.map((item) => (
                <Table.Tr key={item.id}>
                  <Table.Td>
                    <Badge color="teal" variant="outline">
                      {item.id}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <Text size="xs" fw={600}>
                      {item.evidence}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="xs" c="dimmed">
                      {item.gap}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="xs">{item.upgrade}</Text>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </ScrollArea>
      </Card>
    </Stack>
  );
}
