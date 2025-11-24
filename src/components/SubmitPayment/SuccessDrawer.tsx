import React from 'react';
import { Drawer, Box, Title, Text, Button, Stack, Group, Divider } from '@mantine/core';

interface Props {
  opened: boolean;
  onClose: () => void;
}

const SuccessDrawer: React.FC<Props> = ({ opened, onClose }) => {
  return (
    <Drawer opened={opened} onClose={onClose} position="right" size="xl" padding="xl">
      <Box>
        <Title order={3}>You're all set!</Title>
        <Text c="dimmed">Feel free to send us a message with any extra details or files</Text>

        <Box mt="xl" mb="xl" style={{ display: 'flex', justifyContent: 'center' }}>
          <svg width="260" height="200" viewBox="0 0 260 200">
            <rect width="260" height="200" rx="12" fill="transparent" />
            <path d="M60 110 L100 150 L200 60" stroke="#28a745" strokeWidth="18" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Box>

        <Divider />

        <Stack mt="md">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text><Text component="span" c="teal">•</Text> Invoice reviewing</Text>
            <Text c="dimmed">29 July</Text>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text>• Payment release</Text>
            <Text c="dimmed">29 July</Text>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text>• Money on your account</Text>
            <Text c="dimmed">30 July</Text>
          </div>
        </Stack>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
          <Button variant="outline">Send message</Button>
          <Button color="dark" onClick={onClose}>Back home</Button>
        </div>
      </Box>
    </Drawer>
  );
};

export default SuccessDrawer;
