import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import { ThemeProvider } from './context/ThemeProvider';
import AppRoute from "./Routes/AppRoute";
import './App.css';
import { AuthProvider } from './context/AuthProvider';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  // Mantine ColorSchemeProvider caused a runtime import error in the current package build.
  // Use a small local ThemeProvider to persist color scheme and pass the value to MantineProvider.
  // Read persisted color scheme directly (ThemeProvider manages updates)
  const colorScheme = (() => {
    try {
      return (localStorage.getItem('mantine-color-scheme') as 'light' | 'dark') || 'light';
    } catch (e) {
      return 'light';
    }
  })();

  return (
    <ThemeProvider>
      <MantineProvider theme={{ colorScheme } as any}>
        <AuthProvider>
          <AppRoute />
          <ToastContainer position="top-right" />
        </AuthProvider>
      </MantineProvider>
    </ThemeProvider>
  );
}
