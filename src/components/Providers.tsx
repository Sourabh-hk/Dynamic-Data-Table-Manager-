// src/components/Providers.tsx
'use client';
import React, { useMemo, useState } from 'react';
import { Provider } from 'react-redux';
import { store } from '../store'; // <-- relative import (works regardless of tsconfig)
import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider } from '@mui/material/styles';

export default function Providers({ children }: { children: React.ReactNode }) {
  const [mode] = useState<'light' | 'dark'>('light');
  const theme = useMemo(() => createTheme({ palette: { mode } }), [mode]);

  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div style={{ padding: 20 }}>{children}</div>
      </ThemeProvider>
    </Provider>
  );
}
