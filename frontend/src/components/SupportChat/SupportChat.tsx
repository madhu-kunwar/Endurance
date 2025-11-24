import { Card, Group, Avatar, Text, TextInput, Button, Box } from '@mantine/core';
import { IconMessageCircle, IconSend } from '@tabler/icons-react';

const SupportChat = () => {
  return (
    <Card withBorder radius="md" p="lg">
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Avatar size="sm" radius="xl">S</Avatar>
          <Text size="sm" fw={600}><IconMessageCircle size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} /> SUPPORT CHAT</Text>
        </div>
      </div>

      <Box mt="md" mb="md" style={{ background: '#f6f6f7', borderRadius: 8, padding: 12 }}>
        <Text size="sm">Do you have any questions or additional notes about this Claim? Write it here</Text>
      </Box>

      <Group>
        <TextInput placeholder="Type your message..." style={{ flex: 1 }} />
        <Button variant="subtle" p={10}><IconSend size={16} /></Button>
      </Group>
    </Card>
  );
};

export default SupportChat;
