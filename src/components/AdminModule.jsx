// src/components/AdminModule.js
import React, { useState } from 'react';
import { Button, TextField, Typography, List, ListItem, ListItemText } from '@mui/material';

const AdminModule = () => {
  const [companies, setCompanies] = useState([]);
  const [companyName, setCompanyName] = useState('');
  const [companyLocation, setCompanyLocation] = useState('');
  const [linkedinProfile, setLinkedinProfile] = useState('');

  const addCompany = () => {
    const newCompany = {
      name: companyName,
      location: companyLocation,
      linkedin: linkedinProfile,
    };
    setCompanies([...companies, newCompany]);
    setCompanyName('');
    setCompanyLocation('');
    setLinkedinProfile('');
  };

  return (
    <div>
      <Typography variant="h4">Admin Module: Manage Companies</Typography>
      <TextField
        label="Company Name"
        value={companyName}
        onChange={(e) => setCompanyName(e.target.value)}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Location"
        value={companyLocation}
        onChange={(e) => setCompanyLocation(e.target.value)}
        fullWidth
        margin="normal"
      />
      <TextField
        label="LinkedIn Profile"
        value={linkedinProfile}
        onChange={(e) => setLinkedinProfile(e.target.value)}
        fullWidth
        margin="normal"
      />
      <Button variant="contained" onClick={addCompany} color="primary">
        Add Company
      </Button>

      <Typography variant="h5" style={{ marginTop: '20px' }}>
        Company List
      </Typography>
      <List>
        {companies.map((company, index) => (
          <ListItem key={index}>
            <ListItemText
              primary={company.name}
              secondary={`Location: ${company.location}, LinkedIn: ${company.linkedin}`}
            />
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default AdminModule;
