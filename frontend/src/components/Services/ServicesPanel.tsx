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
              <th className="text-center">Part Number</th>
              <th className="text-center">Part Name</th>
              <th className="text-center">Qty</th>
              <th className="text-center">Wty Mo.</th>
              <th className="text-center">Wty Miles</th>
              <th className="text-center">Cost Per</th>
              <th className="text-center">Tax Per</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="text-center">12345678AA</td>
              <td className="text-center">Radiator</td>
              <td className="text-center">1</td>
              <td className="text-center">24</td>
              <td className="text-center">50,000</td>
              <td className="text-center">$500.00</td>
              <td className="text-center">$75.00</td>
            </tr>
            <tr>
              <td className="text-center">87654321BB</td>
              <td className="text-center">Coolant</td>
              <td className="text-center">3</td>
              <td className="text-center">12</td>
              <td className="text-center">30,000</td>
              <td className="text-center">$30.00</td>
              <td className="text-center">$4.50</td>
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
              <th className="text-center">Labor Description</th>
              <th className="text-center">Menu</th>
              <th className="text-center">Hours</th>
              <th className="text-center">Rate</th>
              <th className="text-center">Tax (%)</th>
              <th className="text-center">Tax Per</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="text-center">Senior Engineer's Labor</td>
              <td className="text-center">✔</td>
              <td className="text-center">4</td>
              <td className="text-center">$60.00</td>
              <td className="text-center">15%</td>
              <td className="text-center">$45.00</td>
            </tr>
            <tr>
              <td className="text-center">Engineer's Labor</td>
              <td className="text-center">✔</td>
              <td className="text-center">5</td>
              <td className="text-center">$50.00</td>
              <td className="text-center">15%</td>
              <td className="text-center">$30.00</td>
            </tr>
          </tbody>
          </Table>
        </div>
      </Card>
    </Box>
  );
};

export default ServicesPanel;
