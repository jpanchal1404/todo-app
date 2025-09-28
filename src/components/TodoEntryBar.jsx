export default function TodoEntryBar({ todo, setTodo, todoInputRef }) {
    return (
        <>
            <input
                type="text"
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
                className="border border-black px-2 py-1 rounded"
                placeholder="Create Todo..."
                ref={todoInputRef}
            />
        </>
    );
}
