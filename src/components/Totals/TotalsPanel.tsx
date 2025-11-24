import { Card, Text, Stack, Paper } from '@mantine/core';

const TotalsPanel = () => {
  return (
    <Card withBorder radius="md" p="md">
      <Stack spacing={8}>
        {['Parts total', 'Labor total', 'Sublet total', 'Subtotal', 'Taxes', 'Deductible for customer', 'Total'].map((t) => (
          <Paper key={t} withBorder p="md" style={{ background: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Text>{t}</Text>
              <Text c="dimmed">{t === 'Total' ? '$1,450.00' : ''}</Text>
            </div>
          </Paper>
        ))}
      </Stack>
    </Card>
  );
};

export default TotalsPanel;
