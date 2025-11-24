import React from 'react';
import { Tabs, Grid, Box, Paper, Text } from '@mantine/core';
import SupportChat from '../SupportChat/SupportChat';
import NotesCard from '../Notes/NotesCard';
import FilesCard from '../Files/FilesCard';
import ServicesPanel from '../Services/ServicesPanel';
import TotalsPanel from '../Totals/TotalsPanel';

const ClaimTab: React.FC = () => {
  return (
    <Box>
      <Tabs defaultValue="actions" keepMounted>
        <Tabs.List>
          <Tabs.Tab value="actions">Actions</Tabs.Tab>
          <Tabs.Tab value="sublets">Sublets</Tabs.Tab>
          <Tabs.Tab value="services">Services</Tabs.Tab>
          <Tabs.Tab value="totals">Totals</Tabs.Tab>
          <Tabs.Tab value="other">Other</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="actions" pt="md">
          <Grid>
            <Grid.Col span={{ base: 12, md: 4 }}>
              <SupportChat />
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 4 }}>
              <NotesCard />
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 4 }}>
              <FilesCard />
            </Grid.Col>
          </Grid>

          <Box mt="md">
            <Text fw={700}>Sublets <Text component="span" c="dimmed" fw={500}>$250.00</Text></Text>
          </Box>
        </Tabs.Panel>

        <Tabs.Panel value="services" pt="md">
          <ServicesPanel />
        </Tabs.Panel>

        <Tabs.Panel value="totals" pt="md">
          <TotalsPanel />
        </Tabs.Panel>

        <Tabs.Panel value="sublets" pt="md">
          <Paper withBorder p="lg">No sublets yet</Paper>
        </Tabs.Panel>

        <Tabs.Panel value="other" pt="md">
          <Paper withBorder p="lg">Other details</Paper>
        </Tabs.Panel>
      </Tabs>
    </Box>
  );
};

export default ClaimTab;

