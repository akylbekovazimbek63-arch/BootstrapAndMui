import React, { useState } from 'react';
import { Container, TextField, Button, List, ListItem, ListItemText, Paper, Typography } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';

export default function MuiTodo() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task) {
      setTodos([...todos, task]);
      setTask('');
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>MUI To-Do</Typography>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <TextField 
            fullWidth 
            label="Что нужно сделать?" 
            variant="outlined" 
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <Button variant="contained" color="secondary" onClick={addTodo} startIcon={<AddCircleIcon />}>
            ОК
          </Button>
        </div>
        <List>
          {todos.map((item, index) => (
            <ListItem key={index} divider>
              <ListItemText primary={item} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Container>
  );
}