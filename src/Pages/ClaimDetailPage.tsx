'use client';

import { useEffect } from 'react';
import { Box, Grid, Card, Group, Text, Badge, Avatar, Button, Paper, Stack, Divider } from '@mantine/core';

export default function YouAreAllSetPage() {
  useEffect(() => {
    try {
      const svg = document.getElementById('claim-check') as SVGElement | null;
      // lazy import gsap util
      import('../lib/gsapUtils').then((m) => m.animateCheckmark(svg));
    } catch (e) {
      // ignore
    }
  }, []);
  return (
    <Box bg="#f8f9fa" mih="100vh">
      <Box p={{ base: 20, lg: 40 }}>
        <Grid gutter={40}>
          {/* LEFT - Main Area */}
          <Grid.Col span={{ base: 12, lg: 8 }}>
            <Card withBorder radius="md" shadow="sm" p={0}>
              {/* Tabs */}
              <Box bg="white" px={30} py={20} style={{ borderBottom: '1px solid #dee2e6' }}>
                <Group gap={50}>
                  {['Actions', 'Sublets', 'Services', 'Totals', 'Other'].map((t) => (
                    <Text
                      key={t}
                      size="sm"
                      fw={t === 'Totals' ? 700 : 500}
                      c={t === 'Totals' ? 'dark' : '#888'}
                      style={{ cursor: 'pointer' }}
                    >
                      {t}
                    </Text>
                  ))}
                </Group>
              </Box>

              <Box p={40}>
                {/* Empty Totals */}
                <Stack gap={12}>
                  <Text size="sm" c="#888">Parts total</Text>
                  <Text size="sm" c="#888">Labor total</Text>
                  <Text size="sm" c="#888">Sublet total</Text>
                  <Text size="sm" c="#888">Subtotal</Text>
                  <Text size="sm" c="#888">Taxes</Text>
                  <Text size="sm" c="#888">Deductible for customer</Text>
                  <Text size="sm" c="#888">Total</Text>
                </Stack>

                {/* Other Details */}
                <Box mt={50}>
                  <Text fw={600} size="md" mb={12}>Other Details</Text>
                  <Group gap={12}>
                    <Badge variant="light" color="gray" size="lg">Arrived Towed</Badge>
                    <Badge variant="light" color="gray" size="lg">COMMERCIAL USE No</Badge>
                    <Badge variant="light" color="gray" size="lg">PHYSICAL DAMAGE No</Badge>
                  </Group>
                </Box>

                {/* Customer Card */}
                <Box mt={50}>
                  <Paper withBorder p={24}>
                    <Group>
                      <Avatar size={80} radius="xl" src="https://i.pravatar.cc/150?u=devon" />
                      <Box>
                        <Text fw={700} size="xl">Devon Lane</Text>
                        <Badge color="green" variant="light" size="lg" mt={8}>Active</Badge>
                      </Box>

                      <Box ml="auto">
                        <Grid gutter="xl">
                          <Grid.Col span={6}>
                            <Text size="xs" c="dimmed" tt="uppercase">Contract</Text>
                            <Text fw={700}>EADV25020916</Text>
                          </Grid.Col>
                          <Grid.Col span={6}>
                            <Text size="xs" c="dimmed" tt="uppercase">Deductible</Text>
                            <Text fw={700}>$100</Text>
                          </Grid.Col>
                          <Grid.Col span={6}>
                            <Text size="xs" c="dimmed" tt="uppercase">Total Claims</Text>
                            <Text fw={700}>1</Text>
                          </Grid.Col>
                          <Grid.Col span={6}>
                            <Text size="xs" c="dimmed" tt="uppercase">Term</Text>
                            <Text fw={700}>60 mo. / 100,000 mi.</Text>
                          </Grid.Col>
                        </Grid>
                      </Box>
                    </Group>
                  </Paper>
                </Box>
              </Box>
            </Card>
          </Grid.Col>

          {/* RIGHT - Success Sidebar */}
          <Grid.Col span={{ base: 12, lg: 4 }}>
            <Card withBorder radius="md" shadow="sm" p={40}>
              <Stack align="center" gap={40}>
                {/* Big Green Checkmark */}
                <Box pos="relative">
                  <svg id="claim-check" width="180" height="180" viewBox="0 0 180 180">
                    <circle cx="90" cy="90" r="88" fill="#d4edda" stroke="#28a745" strokeWidth="4"/>
                    <path d="M50 90 L78 118 L130 66" stroke="#28a745" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Box>

                <Box ta="center">
                  <Text size="32px" fw={700} c="#28a745">You're all set!</Text>
                  <Text size="md" c="#666" mt={12}>
                    Feel free to send us a message with any extra details or files
                  </Text>
                </Box>

                {/* Timeline */}
                <Stack gap={16} w="100%">
                  <Group gap={12}>
                    <Badge color="teal" size="sm" circle />
                    <Text size="md">• Invoice reviewing <Text span fw={600} c="#666">29 July</Text></Text>
                  </Group>
                  <Group gap={12}>
                    <Badge color="teal" size="sm" circle />
                    <Text size="md">• Payment release <Text span fw={600} c="#666">29 July</Text></Text>
                  </Group>
                  <Group gap={12}>
                    <Badge color="teal" size="sm" circle />
                    <Text size="md">• Money on your account <Text span fw={600} c="#666">30 July</Text></Text>
                  </Group>
                </Stack>

                <Divider w="100%" />

                <Group grow>
                  <Button variant="outline" size="lg">Send message</Button>
                  <Button color="dark" size="lg">Back home</Button>
                </Group>
              </Stack>
            </Card>
          </Grid.Col>
        </Grid>
      </Box>
    </Box>
  );
}