import React from 'react';
import { Box } from '@mui/material';

export default function TaskItem({ number, isHighPriority }) {
  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: '40px',
        height: '30px',
        backgroundColor: isHighPriority ? 'error.light' : 'grey.100',
        border: isHighPriority ? '2px solid' : '1px solid',
        borderColor: isHighPriority ? 'error.main' : 'text.primary',
        borderRadius: 1,
        fontSize: '12px',
        fontWeight: 'bold',
        userSelect: 'none'
      }}
    >
      {number}
    </Box>
  );
}
