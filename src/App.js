import React, { useState } from 'react';
import { Box, Container } from '@mui/material';
import TaskQueue from './components/TaskQueue';
import PriorityQueue from './components/PriorityQueue';
import './App.css';

function App() {
  const [taskQueue, setTaskQueue] = useState([]);
  const [queues, setQueues] = useState([
    { id: 1, name: 'High Priority Queue 1', tasks: [], isHighPriority: true },
    { id: 2, name: 'Regular Queue 2', tasks: [], isHighPriority: false },
    { id: 3, name: 'Regular Queue 3', tasks: [], isHighPriority: false },
    { id: 4, name: 'Regular Queue 4', tasks: [], isHighPriority: false }
  ]);

  // Check if number should go to high priority (red box styling)
  const isHighPriorityNumber = (number) => {
    return number % 10 === 0 || number > 150;
  };

  // Generate random task and add to queue
  const addRandomTask = () => {
    const randomNumber = Math.floor(Math.random() * 200) + 1;
    setTaskQueue(prev => [...prev, randomNumber]);
  };

  // Admit first task from queue
  const admitTask = () => {
    if (taskQueue.length === 0) return;

    const firstTask = taskQueue[0];
    const isHighPriority = isHighPriorityNumber(firstTask);
    
    // Determine which queue to send to
    let targetQueueId;
    if (isHighPriority) {
      targetQueueId = 1; // High Priority Queue 1
    } else {
      // Find regular queue with least tasks
      const regularQueues = queues.filter(q => !q.isHighPriority);
      const queueWithLeastTasks = regularQueues.reduce((min, queue) => 
        queue.tasks.length < min.tasks.length ? queue : min
      );
      targetQueueId = queueWithLeastTasks.id;
    }

    // Add task to target queue
    setQueues(prev => prev.map(queue => 
      queue.id === targetQueueId 
        ? { ...queue, tasks: [...queue.tasks, firstTask] }
        : queue
    ));

    // Remove first task from queue
    setTaskQueue(prev => prev.slice(1));
  };

  // Handle task completion in a queue
  const handleTaskCompletion = (queueId) => {
    setQueues(prev => prev.map(queue => 
      queue.id === queueId 
        ? { ...queue, tasks: queue.tasks.slice(1) } // Remove first task
        : queue
    ));
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Box sx={{ display: 'flex', gap: 5, minHeight: '100vh' }}>
        <div></div>
        <TaskQueue
          taskQueue={taskQueue}
          isHighPriorityNumber={isHighPriorityNumber}
          onAddRandomTask={addRandomTask}
          onAdmitTask={admitTask}
        />
        
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, height: '100vh' }}>
          {queues.map(queue => (
            <PriorityQueue
              key={queue.id}
              queue={queue}
              onTaskCompletion={handleTaskCompletion}
              isHighPriorityNumber={isHighPriorityNumber}
            />
          ))}
        </Box>
      </Box>
    </Container>
  );
}

export default App;
