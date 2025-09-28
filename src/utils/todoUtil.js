export const addTodo = (todo, todos) => {
    if (todo.trim() === "") return false;
    return [
        ...todos,
        { text: todo, completed: false, id: crypto.randomUUID() },
    ];
};

export const deleteTodo = (id, todos) => {
    return todos.filter((todo) => todo.id !== id);
};

export const toggleCompleted = (id, todos) => {
    return todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
};

export const editTodo = (id, todos) => {
    const newText = prompt(
        "Edit Todo:",
        todos.find((todo) => todo.id === id).text
    );

    if (newText !== null && newText.trim() !== "") {
        return todos.map((todo) =>
            todo.id === id ? { ...todo, text: newText } : todo
        );
    }
};

export const debounce = (func, delay) => {
    let timeOutId;

    return (...args) => {
        clearTimeout(timeOutId);
        timeOutId = setTimeout(() => {
            func(...args);
        }, delay);
    };
};
