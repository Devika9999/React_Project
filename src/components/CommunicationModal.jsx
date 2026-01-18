// src/components/CommunicationModal.js
import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, Button, TextField } from '@mui/material';
import dayjs from 'dayjs';

const CommunicationModal = ({ open, onClose, company }) => {
  const [communicationType, setCommunicationType] = useState('');
  const [communicationDate, setCommunicationDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    console.log(`Logged communication for ${company.name}:`, {
      type: communicationType,
      date: communicationDate,
      notes,
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Log New Communication</DialogTitle>
      <DialogContent>
        <TextField
          label="Type of Communication"
          value={communicationType}
          onChange={(e) => setCommunicationType(e.target.value)}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Date of Communication"
          type="date"
          value={communicationDate}
          onChange={(e) => setCommunicationDate(e.target.value)}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          fullWidth
          margin="normal"
          multiline
        />
        <Button variant="contained" color="primary" onClick={handleSubmit} style={{ marginTop: '10px' }}>
          Submit
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default CommunicationModal;
