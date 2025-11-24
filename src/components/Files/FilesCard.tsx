import { Card, Group, Text } from '@mantine/core';
import { IconUpload } from '@tabler/icons-react';

const FilesCard = () => {
  return (
    <Card withBorder radius="md" p="lg" style={{ minHeight: 220 }}>
      <Group>
        <IconUpload size={16} />
        <Text size="sm" fw={600}>FILES</Text>
      </Group>

      <div style={{ marginTop: 12, border: '2px dashed #e9ecef', borderRadius: 8, padding: 20, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Text size="sm" c="dimmed" style={{ textAlign: 'center' }}>Drag and drop any files related to this claim or <span style={{ textDecoration: 'underline', cursor: 'pointer', color: 'inherit' }}>click here to upload</span></Text>
      </div>
    </Card>
  );
};

export default FilesCard;
