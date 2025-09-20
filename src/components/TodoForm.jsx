import { useState } from "react";

function TodoForm({ addTodo }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Yangi todo yozing..."
        className="input input-bordered w-full"
      />
      <button className="btn btn-primary" type="submit">
        Qo‘shish
      </button>
    </form>
  );
}

export default TodoForm;
