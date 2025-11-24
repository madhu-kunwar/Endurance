import React, { useState } from 'react';
import { Drawer, Box, Title, Text, Button, Select, Checkbox, Stack, Paper } from '@mantine/core';
import FileUpload from '../FileUpload/FileUpload';
import { claimsService } from '../../lib/services/claimsService';
import { toast } from 'react-toastify';
import SuccessDrawer from './SuccessDrawer';

interface Props {
  opened: boolean;
  onClose: () => void;
  claimId: string;
}

const SubmitPaymentDrawer: React.FC<Props> = ({ opened, onClose, claimId }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [method, setMethod] = useState('wire');
  const [submitting, setSubmitting] = useState(false);
  const [successOpened, setSuccessOpened] = useState(false);

  const submit = async () => {
    setSubmitting(true);
    try {
      await claimsService.submitForPayment(claimId, { files, data: { method } });
      toast.success('Submitted for payment');
      setSuccessOpened(true);
    } catch (e: any) {
      toast.error(e?.message || 'Submit failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Drawer opened={opened} onClose={onClose} position="right" size="xl" padding="xl">
      <Box>
        <Stack>
          <Title order={3}>Submit for payment</Title>
          <Text c="dimmed">You need to upload invoice, and confirm payment method</Text>

          <Paper withBorder p="md">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Text fw={700}>$ {files.length ? (files.length * 100).toFixed(2) : '300.55'}</Text>
              <Text c="dimmed">Invoice total</Text>
            </div>
          </Paper>

          <div>
            <Text size="sm" mb={8}>Upload Invoice</Text>
            <FileUpload files={files} onFiles={(f) => setFiles(f)} />
          </div>

          <div>
            <Text size="sm" mb={8}>Select Invoice from Files</Text>
            {/* placeholder - in a full app we'd list uploaded files */}
            <div style={{ display: 'flex', gap: 8 }}>
              {files.slice(0, 3).map((f, i) => (
                <Paper key={i} withBorder p="sm" style={{ minWidth: 120 }}>{f.name}</Paper>
              ))}
            </div>
          </div>

          <div>
            <Text size="sm" mb={8}>Payment method</Text>
            <Select
              data={[{ value: 'wire', label: 'Wire Transfer' }, { value: 'card', label: 'Credit Card' }]}
              value={method}
              onChange={(v) => setMethod(v || 'wire')}
            />
          </div>

          <Checkbox label="All related invoices are provided" />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button color="dark" onClick={submit} loading={submitting}>Submit for payment</Button>
          </div>
        </Stack>
      </Box>
      <SuccessDrawer opened={successOpened} onClose={() => { setSuccessOpened(false); onClose(); }} />
    </Drawer>
  );
};

export default SubmitPaymentDrawer;
