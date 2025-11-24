"use client"

import { Box, Text, Button, Stack, Group, Paper, Image } from "@mantine/core"

interface TimelineItem {
  label: string
  date: string
}

export function SuccessCard() {
  const timelineItems: TimelineItem[] = [
    { label: "Invoice reviewing", date: "29 July" },
    { label: "Payment release", date: "29 July" },
    { label: "Money on your account", date: "30 July" },
  ]

  return (
    <Box
      p="xl"
      style={{
        background: "#ffffff",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        p="xl"
        radius="lg"
        shadow="md"
        style={{
          maxWidth: 500,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Header */}
        <Stack gap="sm">
          <Text fw={700} size="xl">
            You're all set!
          </Text>
          <Text size="sm" c="dimmed">
            Feel free to send us a message with any extra details or files
          </Text>
        </Stack>

        {/* Checkmark Illustration */}
        <Box style={{ textAlign: "center", padding: "20px 0" }}>
          <Image src="/green-checkmark-success-icon.jpg" alt="Success checkmark" width={120} height={120} mx="auto" />
        </Box>

        {/* Timeline */}
        <Stack gap="md">
          {timelineItems.map((item, idx) => (
            <Group key={idx} justify="space-between">
              <Group gap="xs">
                <Box
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: "#2ecc71",
                    flexShrink: 0,
                  }}
                />
                <Text size="sm" c="#2ecc71" fw={500}>
                  {item.label}
                </Text>
              </Group>
              <Text size="sm" c="dimmed">
                {item.date}
              </Text>
            </Group>
          ))}
        </Stack>

        {/* Action Buttons */}
        <Group grow>
          <Button variant="default" radius="xl" size="sm">
            Send message
          </Button>
          <Button radius="xl" size="sm" color="dark">
            Back home
          </Button>
        </Group>
      </Paper>
    </Box>
  )
}
