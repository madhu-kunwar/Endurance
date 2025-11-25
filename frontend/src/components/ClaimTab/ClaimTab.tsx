import React from 'react';
import { Grid, Box, Paper, Text, Group, Button } from '@mantine/core';
import SupportChat from '../SupportChat/SupportChat';
import NotesCard from '../Notes/NotesCard';
import FilesCard from '../Files/FilesCard';
import ServicesPanel from '../Services/ServicesPanel';
import TotalsPanel from '../Totals/TotalsPanel';
import OtherDetails from '../../Pages/OtherDetails';

const sections = [
  { id: 'actions', label: 'Actions' },
  { id: 'sublets', label: 'Sublets' },
  { id: 'services', label: 'Services' },
  { id: 'totals', label: 'Totals' },
  { id: 'other', label: 'Other' },
];

const ClaimTab: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Box>
      <Paper withBorder p="sm" style={{ position: 'sticky', top: 0, zIndex: 30, background: 'white' }}>
        <Group>
          {sections.map((s) => (
            <Button key={s.id} variant="subtle" onClick={() => scrollTo(`${s.id}-section`)}>
              {s.label}
            </Button>
          ))}
        </Group>
      </Paper>

      <Box id="actions-section" mt="md">
        <Text fw={700} mb="sm">Actions</Text>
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
      </Box>

      <Box id="sublets-section" mt="xl">
        <Text fw={700} mb="sm">Sublets</Text>
        <Paper withBorder p="lg">No sublets yet</Paper>
      </Box>

      <Box id="services-section" mt="xl">
        <Text fw={700} mb="sm">Services</Text>
        <ServicesPanel />
      </Box>

      <Box id="totals-section" mt="xl">
        <Text fw={700} mb="sm">Totals</Text>
        <TotalsPanel />
      </Box>

      <Box id="other-section" mt="xl">
        <Text fw={700} mb="sm">Other</Text>
        <OtherDetails />
      </Box>
    </Box>
  );
};

export default ClaimTab;
 