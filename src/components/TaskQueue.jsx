import React from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import TaskItem from './TaskItem';

export default function TaskQueue({ taskQueue, isHighPriorityNumber, onAddRandomTask, onAdmitTask }) {
  return (
    <Box sx={{ flex: 1, maxWidth: '400px' }}>
      <div>
        <h1>@Marikit</h1>
      </div>
      <Button 
        variant="contained"
        onClick={onAddRandomTask}
        sx={{ mb: 2.5, width: '100%' }}
      >
        ADD RANDOM TASK
      </Button>
      
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
        Task Queue
      </Typography>
      
      <Paper 
        elevation={1}
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1,
          mb: 2.5,
          minHeight: '60px',
          p: 1.25,
          backgroundColor: 'grey.50'
        }}
      >
        {taskQueue.map((taskNumber, index) => (
          <TaskItem
            key={index}
            number={taskNumber}
            isHighPriority={isHighPriorityNumber(taskNumber)}
          />
        ))}
      </Paper>
      
      <Button 
        variant="contained"
        onClick={onAdmitTask}
        disabled={taskQueue.length === 0}
        sx={{ width: '100%' }}
      >
        ADMIT TASK
      </Button>
    </Box>
  );
}
