"use client"

import { useState } from "react"
import { Tabs, Stack, Group, Text, Badge, Avatar, Paper, SimpleGrid, Box, Divider } from "@mantine/core"
import classes from "./sidebar.module.css"

interface DetailItem {
  label: string
  value: string
}

export function Sidebar() {
  const [activeTab, setActiveTab] = useState<string | null>("totals")

  const detailItems: DetailItem[] = [
    { label: "Parts total", value: "" },
    { label: "Labor total", value: "" },
    { label: "Sublet total", value: "" },
    { label: "Subtotal", value: "" },
    { label: "Taxes", value: "" },
    { label: "Deductible for customer", value: "" },
    { label: "Total", value: "" },
  ]

  const otherDetails = [
    { label: "ARRIVED", value: "Towed" },
    { label: "COMMERCIAL USE", value: "No" },
    { label: "PHYSICAL DAMAGE", value: "No" },
  ]

  return (
    <Box className={classes.sidebar}>
      <Tabs
        value={activeTab}
        onChange={setActiveTab}
        classNames={{
          list: classes.tabsList,
          tab: classes.tab,
          tabLabel: classes.tabLabel,
        }}
        p="lg"
        pb="md"
      >
        <Tabs.List>
          <Tabs.Tab value="actions" leftSection={null}>
            Actions
          </Tabs.Tab>
          <Tabs.Tab value="sublets">Sublets</Tabs.Tab>
          <Tabs.Tab value="services">Services</Tabs.Tab>
          <Tabs.Tab value="totals">Totals</Tabs.Tab>
          <Tabs.Tab value="other">Other</Tabs.Tab>
        </Tabs.List>
      </Tabs>

      <Stack gap="xl" px="lg" pb="xl" style={{ overflowY: "auto", flex: 1 }}>
        {/* Detail Items */}
        <Stack gap="md">
          {detailItems.map((item, idx) => (
            <Group key={idx} justify="space-between">
              <Text size="sm">{item.label}</Text>
              <Text size="sm" fw={500}>
                {item.value}
              </Text>
            </Group>
          ))}
        </Stack>

        <Divider />

        {/* Other Details */}
        <Stack gap="md">
          <Text fw={600} size="sm">
            Other Details
          </Text>
          <SimpleGrid cols={3} spacing="md">
            {otherDetails.map((detail, idx) => (
              <Paper key={idx} p="md" radius="md" bg="var(--mantine-color-gray-1)">
                <Text size="xs" c="dimmed" fw={600} mb="xs">
                  {detail.label}
                </Text>
                <Text size="sm" fw={500}>
                  {detail.value}
                </Text>
              </Paper>
            ))}
          </SimpleGrid>
        </Stack>

        <Divider />

        {/* Customer Section */}
        <Stack gap="md">
          <Text fw={600} size="sm">
            Customer
          </Text>
          <Group>
            <Avatar src="/abstract-profile.png" name="DL" size="lg" />
            <Stack gap={0}>
              <Group gap="xs">
                <Text fw={500}>Devon Lane</Text>
                <Badge size="sm" variant="light" color="green">
                  Active
                </Badge>
              </Group>
            </Stack>
          </Group>

          <SimpleGrid cols={2} spacing="md">
            <Paper p="md" radius="md" bg="var(--mantine-color-gray-1)">
              <Text size="xs" c="dimmed" fw={600} mb="xs">
                CONTRACT
              </Text>
              <Text size="sm" fw={500}>
                EADVZ5020916
              </Text>
            </Paper>
            <Paper p="md" radius="md" bg="var(--mantine-color-gray-1)">
              <Text size="xs" c="dimmed" fw={600} mb="xs">
                DEDUCTIBLE
              </Text>
              <Text size="sm" fw={500}>
                $100
              </Text>
            </Paper>
            <Paper p="md" radius="md" bg="var(--mantine-color-gray-1)">
              <Text size="xs" c="dimmed" fw={600} mb="xs">
                TOTAL CLAIMS
              </Text>
              <Text size="sm" fw={500}>
                1
              </Text>
            </Paper>
            <Paper p="md" radius="md" bg="var(--mantine-color-gray-1)">
              <Text size="xs" c="dimmed" fw={600} mb="xs">
                TERM
              </Text>
              <Text size="sm" fw={500}>
                60 mo. / 100,000 mi.
              </Text>
            </Paper>
          </SimpleGrid>
        </Stack>
      </Stack>
    </Box>
  )
}
