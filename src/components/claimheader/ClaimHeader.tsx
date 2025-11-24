import { Button, Group, Text, Box, Title, Divider, Avatar } from '@mantine/core';
import { IconFileText, IconChevronRight, IconChevronDown } from '@tabler/icons-react';
import classes from './ClaimHeader.module.css';

interface StatusItem {
  label: string;
  color: string;
  amount: string;
  date: string;
  time: string;
  action?: {
    text: string;
    time: string;
  };
}

const ClaimHeader = ({ onOpenSubmit }: { onOpenSubmit?: () => void }) => {
  const statuses: StatusItem[] = [
    {
      label: "Authorized",
      color: "success",
      amount: "$120.80",
      date: "24 March 2022",
      time: "10:24 PM",
    },
    {
      label: "Pending",
      color: "warning",
      amount: "$95.25",
      date: "24 March 2022",
      time: "09:30 AM",
      action: {
        text: "Approx. to approve:",
        time: "1 business day",
      },
    },
  ];

  return (
    <Box>
      {/* Breadcrumb */}
      <Group gap="xs" mb="xl">
        <IconFileText size={16} color="#868e96" />
        <Text size="sm" c="dimmed">Claims</Text>
        <IconChevronRight size={16} color="#868e96" />
        <Text size="sm" fw={500}>Action Needed</Text>
      </Group>

      {/* Claim Number */}
      <Title order={1} mb="xl" size="h1">CL-2467802</Title>

      {/* Claim Details Grid */}
      <Box className={classes.detailsGrid} pb="xl">
        <Box>
          <Text size="xs" tt="uppercase" c="dimmed" mb={4}>Type</Text>
          <Text size="sm" fw={500}>Mechanical</Text>
        </Box>
        <Box>
          <Text size="xs" tt="uppercase" c="dimmed" mb={4}>RO Number</Text>
          <Text size="sm" fw={500}>890790123412</Text>
        </Box>
        <Box>
          <Text size="xs" tt="uppercase" c="dimmed" mb={4}>Date</Text>
          <Text size="sm" fw={500}>5 May 2024</Text>
        </Box>
        <Box>
          <Text size="xs" tt="uppercase" c="dimmed" mb={4}>Client</Text>
          <Group gap="xs">
            <Avatar size="sm" radius="xl" color="gray" />
            <Text size="sm" fw={500}>Albert Flores</Text>
            <IconChevronDown size={16} color="#868e96" />
          </Group>
        </Box>
        <Box>
          <Text size="xs" tt="uppercase" c="dimmed" mb={4}>Current ODO</Text>
          <Text size="sm" fw={500}>109,000 mi.</Text>
        </Box>
      </Box>

      <Divider my="xl" />

      <Box className={classes.detailsGrid} pb="xl">
        <Box>
          <Text size="xs" tt="uppercase" c="dimmed" mb={4}>Assigned To</Text>
          <Group gap="xs">
            <Avatar size="sm" radius="xl" color="gray" />
            <Text size="sm" fw={500}>David Jackson</Text>
            <IconChevronDown size={16} color="#868e96" />
          </Group>
        </Box>
      </Box>

      <Divider my="xl" />

      {/* Status Section */}
      <Box className={classes.statusGrid}>
        <Box>
          <Text size="xs" tt="uppercase" c="dimmed" mb="md">Status</Text>
          <Box className={classes.statusList}>
            {statuses.map((status) => (
              <Group key={status.label} gap="xs">
                <Box
                  className={classes.statusDot}
                  style={{ backgroundColor: status.color === 'success' ? '#2d9649' : '#ff8f09' }}
                />
                <Text size="sm" fw={500}>{status.label}</Text>
              </Group>
            ))}
          </Box>
        </Box>

        <Box>
          <Text size="xs" tt="uppercase" c="dimmed" mb="md">Details</Text>
          <Box className={classes.statusList}>
            {statuses.map((status) => (
              <Text key={status.label} size="sm" c="dimmed">
                <Text component="span" fw={500} c="dark">{status.amount}</Text>
                <Text component="span" mx={8}>•</Text>
                {status.date}
                <Text component="span" mx={8}>•</Text>
                {status.time}
              </Text>
            ))}
          </Box>
        </Box>

        <Box>
          <Text size="xs" tt="uppercase" c="dimmed" mb="md">Additional / Actions</Text>
          <Box className={classes.statusList}>
            <Box>
                <Button color="dark" radius="xl" size="sm" onClick={onOpenSubmit}>
                  Submit for payment
                </Button>
              </Box>
            <Text size="sm" c="dimmed">
              {statuses[1].action && (
                <>
                  {statuses[1].action.text}{" "}
                  <Text component="span" fw={500} c="dark">{statuses[1].action.time}</Text>
                </>
              )}
            </Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ClaimHeader;
