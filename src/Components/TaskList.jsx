import TaskItem from "./TaskItem"

const TaskList = ({tasks, deleteTask, toggleTaskCompleted}) => {

    const hasTasks = tasks.length > 0;
    
  return (
    <div className="max-w-6xl bg-purple-500/5 mx-auto m-6 p-4 text-white rounded-lg">
        {hasTasks ? (
            <ul>
                {tasks.map((task, index) => (
                    <TaskItem deleteTask={deleteTask} index={index} key={index} task={task} toggleTaskCompleted={toggleTaskCompleted}/>
                ))}
            </ul>
        ): (
            <p className="text-center text-lg text-purple-500 italic py-4">NO HAY TAREAS PENDIENTES</p>
        )}
    </div>
  )
}

export default TaskList