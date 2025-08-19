import './App.css';
import { ToDoInput } from './components/ToDoInput';
import { ToDoList } from './components/ToDoList';
import { ToDoStats } from './components/ToDoStats';
import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  
  // Función para agregar nuevas tareas
  const addTodo = (todo) => {
    const newTodo = {
      id: Date.now(),
      text: todo,
      completed: false,
    }
    setTodos(currentTodos => [...currentTodos, newTodo]);
  }

  // Función para marcar tareas como completadas
  const toggleTodo = (id) =>{
    setTodos(currentTodos => currentTodos.map(todo => todo.id === id ? {...todo, completed: !todo.completed} : todo));
  }

  // Función para eliminar una tarea
  const deleteTodo = (id) =>{
    setTodos(currentTodos => currentTodos.filter(todo => todo.id !== id));
  }



  return (
    <>
      <div className='app min-h-screen bg-gradient-to-b from-slate-900 to-slate-700 flex items-center justify-center'>
        <div className='flex items-center justify-center flex-col bg-neutral-100 shadow-lg rounded-3xl p-16'>
          <h1 className="text-3xl font-bold text-neutral-950 text-center mb-1">React To-do-list</h1>
          <p className="text-xs text-neutral-900 text-center mb-6 bg-neutral-300 rounded-lg px-2">Add a new task to your list</p>
          <ToDoInput onAdd={addTodo}/>
          <ToDoStats todos={todos} />
          <ToDoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
        </div>
      </div>  
    </>
  )
}

export default App
