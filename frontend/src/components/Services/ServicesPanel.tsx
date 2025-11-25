import { Card, Text, Box, Table, ActionIcon } from '@mantine/core';
import { IconMinus } from '@tabler/icons-react';

const ServicesPanel = () => {
  return (
    <Box>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <Text fw={700}>Services <Text component="span" fw={500} c="dimmed">$1,450.00</Text></Text>
        <ActionIcon variant="light">
          <IconMinus />
        </ActionIcon>
      </div>

      <Card withBorder radius="md" p="md">
        <Box mb="sm" p="md" style={{ background: '#fbfbfb', borderRadius: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text fw={600}>Cooling System Repair</Text>
            <Text c="dimmed">Complaint, Cause, Correction</Text>
          </div>
        </Box>

        <Text size="xs" c="dimmed" mb="6">PARTS</Text>
        <div className="overflow-x-auto">
          <Table striped highlightOnHover className="min-w-[720px] table-fixed">
            <colgroup>
              <col style={{ width: '15%' }} />
              <col style={{ width: '35%' }} />
              <col style={{ width: '7%' }} />
              <col style={{ width: '8%' }} />
              <col style={{ width: '8%' }} />
              <col style={{ width: '15%' }} />
              <col style={{ width: '12%' }} />
            </colgroup>
            <thead>
            <tr>
              <th>Part Number</th>
              <th>Part Name</th>
              <th>Qty</th>
              <th>Wty Mo.</th>
              <th>Wty Miles</th>
              <th>Cost Per</th>
              <th>Tax Per</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>12345678AA</td>
              <td>Radiator</td>
              <td>1</td>
              <td>24</td>
              <td>50,000</td>
              <td>$500.00</td>
              <td>$75.00</td>
            </tr>
            <tr>
              <td>87654321BB</td>
              <td>Coolant</td>
              <td>3</td>
              <td>12</td>
              <td>30,000</td>
              <td>$30.00</td>
              <td>$4.50</td>
            </tr>
          </tbody>
          </Table>
        </div>

        <Text size="xs" c="dimmed" mt="md">LABOR</Text>
        <div className="overflow-x-auto">
          <Table className="min-w-[720px] table-fixed">
            <colgroup>
              <col style={{ width: '40%' }} />
              <col style={{ width: '10%' }} />
              <col style={{ width: '10%' }} />
              <col style={{ width: '15%' }} />
              <col style={{ width: '13%' }} />
              <col style={{ width: '12%' }} />
            </colgroup>
            <thead>
            <tr>
              <th>Labor Description</th>
              <th>Menu</th>
              <th>Hours</th>
              <th>Rate</th>
              <th>Tax (%)</th>
              <th>Tax Per</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Senior Engineer's Labor</td>
              <td>✔</td>
              <td>4</td>
              <td>$60.00</td>
              <td>15%</td>
              <td>$45.00</td>
            </tr>
            <tr>
              <td>Engineer's Labor</td>
              <td>✔</td>
              <td>5</td>
              <td>$50.00</td>
              <td>15%</td>
              <td>$30.00</td>
            </tr>
          </tbody>
          </Table>
        </div>
      </Card>
    </Box>
  );
};

export default ServicesPanel;
