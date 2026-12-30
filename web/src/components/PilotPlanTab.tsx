import {
  Badge,
  Card,
  Grid,
  Group,
  List,
  SimpleGrid,
  Stack,
  Text,
  Timeline,
  Title,
} from "@mantine/core";
import { CalendarCheck, CheckSquare, ShieldAlert, Users } from "lucide-react";
import type { Day5Report } from "../types";

interface PilotPlanTabProps {
  report: Day5Report;
}

export function PilotPlanTab({ report }: PilotPlanTabProps) {
  return (
    <Stack gap="lg">
      <Stack gap="sm">
        <Group gap="xs">
          <Users size={18} color="var(--mantine-color-teal-6)" />
          <Title order={3} size="h4">
            Bản đồ 4 nhóm ra quyết định tại Hệ thống Y tế Vinmec
          </Title>
        </Group>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
          {report.buying_center.map((item) => (
            <Card key={item.role} withBorder radius="md" p="md">
              <Stack gap="xs">
                <Text fw={700} size="sm">
                  {item.role}
                </Text>
                <Text size="xs" c="dimmed">
                  <strong>KPI ưu tiên:</strong> {item.kpi}
                </Text>
                <Text size="xs" c="dimmed">
                  <strong>Rào cản lớn nhất:</strong> {item.fear}
                </Text>
                <Text size="xs" c="teal" fw={600}>
                  Giá trị trực tiếp từ Dream: {item.dream_value}
                </Text>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      </Stack>

      <Grid gap="md">
        <Grid.Col span={{ base: 12, lg: 7 }}>
          <Card withBorder radius="md" p="lg" h="100%">
            <Group gap="xs" mb="md">
              <CalendarCheck size={18} color="var(--mantine-color-teal-6)" />
              <Title order={3} size="h4">
                Lộ trình Pilot 30 ngày tại Vinmec Times City
              </Title>
            </Group>
            <Timeline active={3} bulletSize={22} lineWidth={2} color="teal">
              {report.pilot_schedule.map((item) => (
                <Timeline.Item
                  key={item.week}
                  title={
                    <Group gap="xs" wrap="wrap">
                      <Badge color="teal" variant="light" size="sm" tt="none" style={{ flexShrink: 0 }}>
                        {item.week}
                      </Badge>
                      <Text fw={600} size="sm">
                        {item.title}
                      </Text>
                    </Group>
                  }
                >
                  <List size="xs" spacing={4} mt="xs">
                    {item.deliverables.map((task) => (
                      <List.Item key={task}>{task}</List.Item>
                    ))}
                  </List>
                  <Text size="xs" c="dimmed" mt={6}>
                    Phụ trách: {item.owner}
                  </Text>
                </Timeline.Item>
              ))}
            </Timeline>
          </Card>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 5 }}>
          <Card withBorder radius="md" p="lg" h="100%">
            <Group gap="xs" mb="md">
              <CheckSquare size={18} color="var(--mantine-color-teal-6)" />
              <Title order={3} size="h4">
                4 cổng nghiệm thu chuyển hợp đồng năm
              </Title>
            </Group>
            <Stack gap="sm">
              {report.pilot_exit_gates.map((gate) => (
                <Stack key={gate.gate_id} gap={4} p="sm" style={{ border: "1px solid var(--mantine-color-default-border)", borderRadius: "var(--mantine-radius-md)" }}>
                  <Group justify="space-between" wrap="wrap" gap="xs">
                    <Badge color="teal" variant="filled" size="xs">
                      {gate.gate_id}
                    </Badge>
                    <Text fw={600} size="xs">
                      {gate.metric}
                    </Text>
                  </Group>
                  <Text size="xs">{gate.target}</Text>
                  <Group gap={6} mt={2} wrap="nowrap">
                    <ShieldAlert size={14} color="var(--mantine-color-teal-6)" style={{ flexShrink: 0 }} />
                    <Text size="xs" c="dimmed">
                      {gate.benchmark}
                    </Text>
                  </Group>
                </Stack>
              ))}
            </Stack>
          </Card>
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
