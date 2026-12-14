'use client';
import { useEffect, useState } from 'react';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { useColorScheme } from '@mui/material/styles';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';

/** Light/dark switch. Defaults to the OS preference until the user picks one (persisted by MUI in localStorage). */
export default function ThemeToggle({ sx }: { sx?: object }) {
  const { mode, systemMode, setMode } = useColorScheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const effective = mode === 'system' ? systemMode : mode;
  const isDark = effective === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <Tooltip title={mounted ? label : ''}>
      <IconButton aria-label={mounted ? label : 'Toggle colour theme'} onClick={() => setMode(isDark ? 'light' : 'dark')} sx={sx}>
        {mounted && isDark ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
      </IconButton>
    </Tooltip>
  );
}
