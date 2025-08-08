import NewTodo from './components/NewTodo.jsx'
import TodoList from './components/TodoList.jsx'
import { useState } from 'react';


const App = () => {
  const [todos, setTodos]= useState([]);
  const addTodo = (newTodo) => {
    const updatedTodos = [...todos, newTodo]; 
    console.log(newTodo);
    setTodos(updatedTodos)
  };

  return (
    <>
      <h1>To-do App</h1>
      <NewTodo addTodo={addTodo} />
      <TodoList todos={todos}/>
      <ul>
        {todos.map((todo, index) => {
          return <li key={index}>{todo}</li>;
        })}
      </ul>
    </>
  );
};

export default App;