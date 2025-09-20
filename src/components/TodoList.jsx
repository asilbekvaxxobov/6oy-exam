function TodoList({ todos, deleteTodo }) {
  return (
    <ul className="space-y-2">
      {todos.length === 0 ? (
        <p className="text-center text-gray-500">📭 Todo yo‘q</p>
      ) : (
        todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between p-3 bg-base-200 rounded-lg shadow-sm"
          >
            <span>{todo.text}</span>
            <button
              className="btn btn-error btn-sm"
              onClick={() => deleteTodo(todo.id)}
            >
              O‘chirish
            </button>
          </li>
        ))
      )}
    </ul>
  );
}

export default TodoList;
