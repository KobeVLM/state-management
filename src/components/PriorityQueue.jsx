import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import SetTimeOutExample from './SetTimeOutExample';
import TaskItem from './TaskItem';

export default function PriorityQueue({ queue, onTaskCompletion, isHighPriorityNumber }) {
  return (
    <Paper 
      elevation={2}
      sx={{
        border: queue.isHighPriority ? '2px solid' : '2px solid',
        borderColor: queue.isHighPriority ? 'error.main' : 'text.primary',
        p: 1.25,
        flex: 1,
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Typography variant="h6" sx={{ mb: 1.25, fontWeight: 'bold' }}>
        {queue.name}
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, flex: 1 }}>
        <Paper 
          elevation={1}
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 1,
            minHeight: '40px',
            p: 1,
            backgroundColor: 'grey.50',
            alignItems: 'flex-start'
          }}
        >
          {queue.tasks.length > 0 ? (
            queue.tasks.map((taskNumber, index) => (
              <TaskItem
                key={index}
                number={taskNumber}
                isHighPriority={isHighPriorityNumber(taskNumber)}
              />
            ))
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
            </Typography>
          )}
        </Paper>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Typography variant="body2">Duration: </Typography>
          {queue.tasks.length > 0 ? (
            <SetTimeOutExample onComplete={() => onTaskCompletion(queue.id)} />
          ) : (
            <Box sx={{
              width: '100px',
              height: '8px',
              backgroundColor: 'grey.300',
              borderRadius: 1
            }} />
          )}
        </Box>
      </Box>
    </Paper>
  );
}
