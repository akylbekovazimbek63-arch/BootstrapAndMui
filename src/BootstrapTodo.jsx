import React, { useState } from 'react';
import { Container, Form, Button, ListGroup, InputGroup } from 'react-bootstrap';

export default function BootstrapTodo() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task) {
      setTodos([...todos, task]);
      setTask('');
    }
  };

  return (
    <Container className="mt-4 p-3 border rounded bg-light">
      <h3>Bootstrap To-Do</h3>
      <InputGroup className="mb-3">
        <Form.Control 
          placeholder="Новая задача..." 
          value={task} 
          onChange={(e) => setTask(e.target.value)} 
        />
        <Button variant="primary" onClick={addTodo}>Добавить</Button>
      </InputGroup>
      <ListGroup>
        {todos.map((item, index) => (
          <ListGroup.Item key={index}>{item}</ListGroup.Item>
        ))}
      </ListGroup>
    </Container>
  );
}