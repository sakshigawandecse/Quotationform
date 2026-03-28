// src/components/Navbar.tsx
import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Avatar from '@mui/material/Avatar';
import { styled } from '@mui/material/styles';
import Logo from '../assets/logo.png'; // adjust path if needed

// Styled red Avatar with "A"
const RedAvatar = styled(Avatar)(() => ({
  backgroundColor: '#E53935',
  width: 30,
  height: 30,
  fontWeight: 'bold',
  fontSize: 'small',
}));

export default function Navbar() {
  return (
    <AppBar
  position="fixed"
  elevation={3} // 👈 ensures shadow is visible
  sx={{
    backgroundColor: '#fff',
    color: '#000',
    zIndex: (theme) => theme.zIndex.drawer + 1, // 👈 ABOVE sidebar
  }}
>
      <Toolbar sx={{ minHeight: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Grid>
          <Box
            component="img"
            src={Logo}
            alt="Logo"
            sx={{ height: 50, width: 'auto', objectFit: 'contain' }}
          />
        </Grid>

        {/* Red Avatar */}
        <Grid>
          <RedAvatar>A</RedAvatar>
        </Grid>
      </Toolbar>
    </AppBar>
  );
}