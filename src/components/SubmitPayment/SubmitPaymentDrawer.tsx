import React, { useState } from 'react';
import { Drawer, Box, Title, Text, Button, Group, Divider, Select, Checkbox } from '@mantine/core';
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
        <Title order={3}>Submit for payment</Title>
        <Text c="dimmed">You need to upload invoice, and confirm payment method</Text>

        <Box mt="lg">
          <Text fw={600}>Upload Invoice</Text>
          <FileUpload files={files} onFiles={setFiles} />
        </Box>

        <Box mt="lg">
          <Text fw={600}>Select Invoice from Files <Text component="span" c="dimmed" style={{ float: 'right' }}>See All</Text></Text>
          <Group mt="sm">
            {files.length > 0 ? files.map((f) => (
              <Box key={f.name} style={{ border: '1px solid #e9ecef', padding: 10, borderRadius: 8 }}>{f.name}</Box>
            )) : (
              <Text c="dimmed">No invoices selected</Text>
            )}
          </Group>
        </Box>

        <Box mt="lg">
          <Text fw={600}>Payment method</Text>
          <Select data={[{ value: 'wire', label: 'Wire Transfer' }, { value: 'card', label: 'Credit Card' }]} value={method} onChange={(v) => setMethod(v || 'wire')} mt="sm" />
        </Box>

        <Divider my="lg" />

        <Box>
          <Checkbox label="All related invoices are provided" defaultChecked />
        </Box>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
          <Button variant="default" onClick={onClose}>Cancel</Button>
          <Button color="dark" onClick={submit} loading={submitting}>Submit for payment</Button>
        </div>
      </Box>
      <SuccessDrawer opened={successOpened} onClose={() => { setSuccessOpened(false); onClose(); }} />
    </Drawer>
  );
};

export default SubmitPaymentDrawer;
