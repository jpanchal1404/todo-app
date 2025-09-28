import React, { useEffect, useMemo, useRef, useState } from "react";
import TodoEntryBar from "./TodoEntryBar";
import { useLocalStorage } from "../hooks/useLocalStorage";
import {
    addTodo,
    debounce,
    deleteTodo,
    editTodo,
    toggleCompleted,
} from "../utils/todoUtil";
import TodoList from "./TodoList";
import SearchBar from "./SearchBar";

export default function TodoForm() {
    const [todos, setTodos] = useLocalStorage("todos", []);

    const [todo, setTodo] = useState("");

    const todoInputRef = useRef(null);

    useEffect(() => {
        todoInputRef.current.focus();
    }, []);

    const handleSubmit = (event) => {
        event.preventDefault();

        const result = addTodo(todo, todos);

        if (result) setTodos(result);

        setTodo("");

        todoInputRef.current.focus();
    };

    const handleDelete = (id) => {
        const result = deleteTodo(id, todos);
        if (result) setTodos(result);
    };

    const handleToggleCompleted = (id) => {
        const result = toggleCompleted(id, todos);
        if (result) setTodos(result);
    };

    const handleEdit = (id) => {
        const result = editTodo(id, todos);
        if (result) setTodos(result);
    };

    const [filter, setFilter] = useState("ALL");

    const [searchTerm, setSearchTerm] = useState("");
    const [inputSearch, setInputSearch] = useState("");

    const debouncedSearch = useMemo(
        () =>
            debounce((value) => {
                setSearchTerm(value);
            }, 500),
        []
    );

    const handleSearch = (value) => {
        setInputSearch(value);
        debouncedSearch(value);
    };

    const filterTodos = useMemo(() =>
        todos.filter((todo) => {
            const matchFilter =
                filter === "ALL"
                    ? true
                    : filter === "ACTIVE"
                    ? todo.completed === false
                    : todo.completed === true;

            const matchSearch = todo.text
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

            return matchFilter && matchSearch;
        })
    );

    return (
        <div>
            <form className="w-fit mx-auto mt-4" onSubmit={handleSubmit}>
                <TodoEntryBar
                    todo={todo}
                    setTodo={setTodo}
                    todoInputRef={todoInputRef}
                />
                <button
                    className={"bg-green-600 text-white py-1 px-6 ml-4 rounded"}
                >
                    Add
                </button>
            </form>

            <SearchBar {...{ inputSearch }} handleSearch={handleSearch} />

            <div className="mx-auto w-fit flex gap-4 mt-4">
                <span>Filter: </span>
                <div className="flex gap-3">
                    <button
                        className={`${
                            filter === "ALL"
                                ? `bg-blue-600 text-white`
                                : `border border-blue-600 text-blue-600 px-3`
                        } rounded text-sm w-[50px]`}
                        onClick={() => setFilter("ALL")}
                    >
                        All
                    </button>

                    <button
                        className={`${
                            filter === "ACTIVE"
                                ? `bg-blue-600 text-white`
                                : `border border-blue-600 text-blue-600 px-3`
                        } rounded text-sm w-[70px]`}
                        onClick={() => setFilter("ACTIVE")}
                    >
                        Active
                    </button>

                    <button
                        className={`${
                            filter === "COMPLETED"
                                ? `bg-blue-600 text-white`
                                : `border border-blue-600 text-blue-600 px-3`
                        } rounded text-sm w-[100px]`}
                        onClick={() => setFilter("COMPLETED")}
                    >
                        Completed
                    </button>
                </div>
            </div>

            <TodoList
                todos={filterTodos}
                onDelete={handleDelete}
                onToggle={handleToggleCompleted}
                onEdit={handleEdit}
            />
        </div>
    );
}
