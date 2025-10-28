import React from "react";

const DeleteTask = ({deleteTask, index}) => {
    return (
        <>
            <button
                className="
                bg-red-400 
                hover:bg-red-500 
                font-semibold text-sm 
                transition duration-150 
                p-2 
                rounded-lg
                bg-black-200
                flex items-center justify-center
                w-8 h-8
                shadow-md hover:shadow-lg"

                onClick={(e) => {
                    e.stopPropagation()
                    deleteTask(index)
                }}
            >
                <span
                    className="
                            text-white
                            font-bold
                            text-lg"
                >
                    X
                </span>
            </button>
        </>
    );
};

export default DeleteTask;
