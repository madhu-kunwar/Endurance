import { NavLink } from "react-router-dom";
import { Button, Avatar, Group, Text, Box, ActionIcon } from '@mantine/core';
import { IconSun, IconMoon } from '@tabler/icons-react';
import { IconPlus } from '@tabler/icons-react';
import classes from './Header.module.css';
import { useTheme } from '../../context/ThemeProvider';

const Header = () => {
  const { colorScheme, toggleColorScheme } = useTheme();
  return (
    <Box className={classes.header}>
      <Group justify="space-between" h="100%" px="xl">
        <Group gap="xl">
          {/* Logo */}
          <Box className={classes.logo}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 4h8v4H2V4zm0 6h8v10H2V10zm10-6h10v4H12V4zm0 6h10v4H12v-4zm0 6h10v4H12v-4z" />
            </svg>
          </Box>

          {/* Navigation */}
          <Group gap="lg">
            <NavLink to="/" className={classes.navLink}>
              {({ isActive }) => (
                <Text size="sm" fw={isActive ? 500 : 400} c={isActive ? 'dark' : 'dimmed'}>
                  Home
                </Text>
              )}
            </NavLink>
            <NavLink to="/claims" className={classes.navLink}>
              {({ isActive }) => (
                <Text size="sm" fw={isActive ? 500 : 400} c={isActive ? 'dark' : 'dimmed'}>
                  Claims
                </Text>
              )}
            </NavLink>
            <NavLink to="/messages" className={classes.navLink}>
              {({ isActive }) => (
                <Text size="sm" fw={isActive ? 500 : 400} c={isActive ? 'dark' : 'dimmed'}>
                  Messages
                </Text>
              )}
            </NavLink>
          </Group>
        </Group>

        {/* Right side */}
        <Group gap="md">
          {/* User Profile */}
          <Group gap="sm">
            <Avatar size="md" radius="xl" color="gray">
              AJ
            </Avatar>
            <Box>
              <Text size="sm" fw={500}>Andy J.</Text>
              <Text size="xs" c="dimmed">Ford Service</Text>
            </Box>
          </Group>
          {/* Theme toggle */}
          <ActionIcon variant="light" onClick={() => toggleColorScheme()} title="Toggle color scheme">
            {colorScheme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
          </ActionIcon>

          {/* New Button */}
          <Button
            leftSection={<IconPlus size={16} />}
            color="dark"
            radius="xl"
          >
            New
          </Button>
        </Group>
      </Group>
    </Box>
  );
};

export default Header;
