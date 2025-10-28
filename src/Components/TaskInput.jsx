const TaskInput = ({ value, setValue, addTask }) => {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-6xl text-white font-bold text-center mb-6">
        TODO APP
      </h1>
      <div className="flex gap-4">
        <input
          type="text"
          value={value}
          placeholder="Ingresar tarea..."
          onChange={(e) => setValue(e.target.value)}
          className={`w-full p-4 rounded-lg text-purple-500 placeholder-purple-300 transition duration-200 border-2
            ${
              value === ""
                ? "border-purple-500 focus:outline-2 focus:outline-purple-500 animate-pulse"
                : "border-sky-500 focus:outline-2 focus:outline-sky-500 scale'102"
            }`}
        />
        <button 
            onClick={addTask} 
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 rounded-lg transition">Agregar tarea</button>
      </div>
    </div>
  );
};

export default TaskInput;
