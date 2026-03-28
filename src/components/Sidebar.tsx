// src/components/Sidebar.tsx
import React from 'react';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';

import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import FormatListBulletedRoundedIcon from '@mui/icons-material/FormatListBulletedRounded';
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';
import LocalOfferRoundedIcon from '@mui/icons-material/LocalOfferRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const drawerWidth = 250;

export default function Sidebar() {
  const menuItems = [
    { text: 'Home', icon: <DashboardRoundedIcon />, hasArrow: false },
    { text: 'Visit Management', icon: <PlaceRoundedIcon />, hasArrow: true },
    { text: 'Task Management', icon: <FormatListBulletedRoundedIcon />, hasArrow: true },
    { text: 'Quote Management', icon: <AssignmentRoundedIcon />, hasArrow: true },
    { text: 'PO Management', icon: <LocalOfferRoundedIcon />, hasArrow: true },
    { text: 'User Management', icon: <GroupsRoundedIcon />, hasArrow: true },
    { text: 'Settings', icon: <SettingsRoundedIcon />, hasArrow: true },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: 'border-box',
          top: '64px',
          height: 'calc(100% - 64px)',
          boxShadow: '2px 0px 6px rgba(0,0,0,0.1)',
          backgroundColor: '#fff',
        },
      }}
    >
      <Divider />

      <Grid container direction="column">
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton>
                <ListItemIcon
                  sx={{
                    color: '#E53935',
                    minWidth: 45,
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText primary={item.text} />

                {item.hasArrow && (
                  <ExpandMoreIcon sx={{ color: '#E53935' }} />
                )}
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Grid>
    </Drawer>
  );
}