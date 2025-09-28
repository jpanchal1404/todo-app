import React from "react";

export const ListItem = ({ todo, onDelete, onToggle, onEdit }) => {
    return (
        <li className="flex gap-4 mt-2">
            {" "}
            <div
                className={`${todo.completed && "line-through"} min-w-[200px]`}
            >
                {todo.text}
            </div>
            <div className="flex gap-2">
                <button
                    className={`${
                        todo.completed ? `bg-yellow-300` : `bg-green-300`
                    } px-2 py-1 rounded text-xs w-[80px]`}
                    onClick={() => onToggle(todo.id)}
                >
                    {!todo.completed ? "Mark Done" : "Undo"}
                </button>

                <button
                    className={"bg-blue-300 px-2 py-1 rounded text-xs w-[80px]"}
                    onClick={() => onEdit(todo.id)}
                >
                    Edit
                </button>

                <button
                    className={"bg-red-300 px-2 py-1 rounded text-xs w-[80px]"}
                    onClick={() => onDelete(todo.id)}
                >
                    Delete
                </button>
            </div>
        </li>
    );
};

export default function TodoList({ todos, onDelete, onToggle, onEdit }) {
    return (
        <>
            <ul className="mt-6">
                {todos.map((todo) => (
                    <ListItem
                        key={todo.id}
                        {...{ todo }}
                        {...{ onDelete }}
                        {...{ onToggle }}
                        {...{ onEdit }}
                    />
                ))}
            </ul>
        </>
    );
}
