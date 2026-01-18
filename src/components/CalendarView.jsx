// src/components/CalendarView.js
import React from 'react';
import { Typography } from '@mui/material';
import dayjs from 'dayjs';

const CalendarView = () => {
  const currentDate = dayjs().format('YYYY-MM-DD');

  return (
    <div>
      <Typography variant="h4">Calendar View</Typography>
      <Typography variant="h6">Today: {currentDate}</Typography>
      {/* Calendar functionality to be added */}
    </div>
  );
};

export default CalendarView;
