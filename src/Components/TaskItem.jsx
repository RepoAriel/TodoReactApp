import React from 'react'
import DeleteTask from './DeleteTask'

const TaskItem = ({task, index, deleteTask, toggleTaskCompleted}) => {
  return (
    <div onClick={() => toggleTaskCompleted(index)} 
        className={`flex cursor-pointer justify-between items-center 
            border-b border-purple-700/25 p-3
            ${task.completed ? 'opacity-50 line-through' : 'opacity-100'}`}>
        <span className='text-lg'>{task.text}</span>
        <DeleteTask index={index} deleteTask={deleteTask}/>
    </div>
  )
}

export default TaskItem