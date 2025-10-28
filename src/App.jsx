import React, { useState } from 'react'
import TaskInput from './Components/TaskInput'
import TaskList from './Components/TaskList';

const App = () => {
  const [value, setValue] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if(value.trim() === "") return;

      const alreadyExists = tasks.some(
      (task) => task.text.toLowerCase() === value.trim().toLowerCase()
    );

    if(alreadyExists) return;

    const newTask = {
      text: value.trim(),
      completed: false
    }

    setTasks([...tasks, newTask]);
    setValue("");
  }

  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  }

  const toggleTaskCompleted = (indexToToggle) => {
    const newTasks = tasks.map((task, index) => {
      if(index === indexToToggle){
        return {...task, completed: !task.completed}
      }
      return task;
    }); 
    setTasks(newTasks);
  }

  return (
    <div className='min-h-screen m-6'>
      <TaskInput value={value} setValue={setValue} addTask={addTask}/>
      <TaskList deleteTask={deleteTask} tasks={tasks} toggleTaskCompleted={toggleTaskCompleted}/>
    </div>
  )
}

export default App