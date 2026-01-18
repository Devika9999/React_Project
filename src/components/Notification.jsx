// src/components/Notification.js
import React from 'react';
import { Typography, Badge } from '@mui/material';

const Notification = ({ overdueCount, dueTodayCount }) => {
  return (
    <div>
      <Badge badgeContent={overdueCount} color="error">
        <Typography variant="h6">Overdue Communications</Typography>
      </Badge>
      <Badge badgeContent={dueTodayCount} color="primary" style={{ marginLeft: '20px' }}>
        <Typography variant="h6">Communications Due Today</Typography>
      </Badge>
    </div>
  );
};

export default Notification;
