import BootstrapTodo from './BootstrapTodo';
import MuiTodo from './MuiTodo';
import React from 'react';

function App() {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', padding: '20px' }}>
      <div style={{ width: '45%' }}>
        <BootstrapTodo />
      </div>
      <div style={{ width: '45%' }}>
        <MuiTodo />
      </div>
    </div>
  );
}

export default App;