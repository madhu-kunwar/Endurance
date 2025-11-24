import { Card, Textarea, Text } from '@mantine/core';
import { IconFileText } from '@tabler/icons-react';

const NotesCard = () => {
  return (
    <Card withBorder radius="md" p="lg">
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <IconFileText size={16} />
        <Text size="sm" fw={600} style={{ marginLeft: 8 }}>NOTES</Text>
      </div>

      <Textarea mt="md" placeholder="You can write any notes here." minRows={6} />
    </Card>
  );
};

export default NotesCard;
