// src/components/UserDashboard.js
import React, { useState } from 'react';
import { Button, TextField, Typography, List, ListItem, ListItemText } from '@mui/material';
import CommunicationModal from './CommunicationModal';

const UserDashboard = ({ companies }) => {
  const [openModal, setOpenModal] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);

  const handleCommunication = (company) => {
    setSelectedCompany(company);
    setOpenModal(true);
  };

  return (
    <div>
      <Typography variant="h4">User Dashboard: Manage Communications</Typography>
      <List>
        {companies.map((company, index) => (
          <ListItem key={index} style={{ display: 'flex', justifyContent: 'space-between' }}>
            <ListItemText
              primary={company.name}
              secondary={`Location: ${company.location}, LinkedIn: ${company.linkedin}`}
            />
            <Button variant="outlined" onClick={() => handleCommunication(company)}>
              Log Communication
            </Button>
          </ListItem>
        ))}
      </List>

      {openModal && (
        <CommunicationModal
          open={openModal}
          onClose={() => setOpenModal(false)}
          company={selectedCompany}
        />
      )}
    </div>
  );
};

export default UserDashboard;