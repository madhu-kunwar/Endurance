import React, { useEffect, useState } from 'react';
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
  const [current, setCurrent] = useState<string>('actions');
  const [hovered, setHovered] = useState<string | null>(null);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Observe sections to update "current" active tab
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id.replace('-section', '');
          if (entry.isIntersecting) {
            setCurrent(id);
          }
        });
      },
      { root: null, threshold: 0.5 }
    );

    sections.forEach((s) => {
      const el = document.getElementById(`${s.id}-section`);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  // (No JS-based sticky detection needed) CSS `position: sticky` will handle sticking when it reaches the top.

  return (
    <Box>
      <Paper
        withBorder
        p="sm"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          background: 'white',
          transition: 'box-shadow 150ms ease',
          boxShadow: '0 1px 6px rgba(0,0,0,0.04)',
        }}
      >
          <Group>
            {sections.map((s) => {
              const isActive = current === s.id;
              const isHovered = hovered === s.id;
              const color = isActive || isHovered ? '#000000' : '#6B7280'; // gray-500 when inactive
              return (
                <Button
                  key={s.id}
                  variant="subtle"
                  onClick={() => scrollTo(`${s.id}-section`)}
                  onMouseEnter={() => setHovered(s.id)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    color,
                    background: 'transparent',
                    border: 'none',
                    padding: '6px 10px',
                    fontWeight: isActive ? 700 : 500,
                    textTransform: 'none',
                  }}
                >
                  {s.label}
                </Button>
              );
            })}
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
 