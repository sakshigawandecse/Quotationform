// src/App.tsx
import React from 'react';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import QuoteForm from './components/Quoteform';

const drawerWidth = 240;

export default function App() {
  return (
    <Box sx={{ display: 'flex' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {/* Navbar */}
        <Navbar />

        {/* Optional toolbar spacer */}
        <Toolbar />

        {/* Quote Form with ProductDetails */}
        <QuoteForm />
         {/* Add ProductDetails here - visible below QuoteForm */}
      </Box>
    </Box>
  );
}