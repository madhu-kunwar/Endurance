import React from 'react';
import { Box, Text, Button } from '@mantine/core';

interface Props {
  files: File[];
  onFiles: (files: File[]) => void;
}

const FileUpload: React.FC<Props> = ({ files, onFiles }) => {
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = Array.from(e.dataTransfer.files);
    onFiles(f);
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files ? Array.from(e.target.files) : [];
    onFiles(f);
  };

  return (
    <Box onDragOver={(e) => e.preventDefault()} onDrop={onDrop} p="md" style={{ border: '2px dashed #e9ecef', borderRadius: 8 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Text size="sm" c="dimmed">Drag and drop any files related to this claim or <Button variant="subtle" component="label">click here to upload<input type="file" hidden multiple onChange={onChange} /></Button></Text>
        {files.length > 0 && <Text size="sm">{files.length} file(s) selected</Text>}
      </div>
    </Box>
  );
};

export default FileUpload;
