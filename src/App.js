import './App.css';
import '@mantine/core/styles.css';
import {MantineProvider } from '@mantine/core';
import ToDoList from './Component/ToDoList/ToDoList';

function App() {
  return (
    <MantineProvider>
      <ToDoList />
    </MantineProvider>
  );
}

export default App;
