import { useState } from "react";

const UseStatePage = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [todoInput, setTodoInput] = useState("");
  const [todos, setTodos] = useState([]);
  const [theme, setTheme] = useState("light");

  const addTodo = () => {
    const text = todoInput.trim();
    if (!text) {
      return;
    }
    setTodos((prev) => [...prev, { id: Date.now(), text }]);
    setTodoInput("");
  };

  return (
    <section className="space-y-5">
      <h1 className="text-2xl font-bold text-slate-900">useState Playground</h1>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-indigo-100 bg-white/90 p-4 shadow-sm">
          <p className="text-sm font-semibold text-indigo-700">Counter</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{count}</p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => setCount((prev) => prev - 1)}
              className="rounded-md bg-slate-200 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-300"
            >
              -1
            </button>
            <button
              type="button"
              onClick={() => setCount((prev) => prev + 1)}
              className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              +1
            </button>
            <button
              type="button"
              onClick={() => setCount(0)}
              className="rounded-md bg-rose-500 px-3 py-2 text-sm font-medium text-white hover:bg-rose-600"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-indigo-100 bg-white/90 p-4 shadow-sm">
          <p className="text-sm font-semibold text-indigo-700">Live Input</p>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Type your name..."
            className="mt-3 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
          />
          <p className="mt-3 text-slate-700">
            Hello, <span className="font-semibold">{name || "student"}</span>
          </p>
        </div>

        <div className="rounded-xl border border-indigo-100 bg-white/90 p-4 shadow-sm md:col-span-2">
          <p className="text-sm font-semibold text-indigo-700">Mini Todo</p>
          <div className="mt-3 flex gap-2">
            <input
              value={todoInput}
              onChange={(event) => setTodoInput(event.target.value)}
              placeholder="Add new task..."
              className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
            />
            <button
              type="button"
              onClick={addTodo}
              className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Add
            </button>
          </div>
          <ul className="mt-3 space-y-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-slate-700"
              >
                {todo.text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className={`rounded-xl border p-4 shadow-sm ${
          theme === "dark"
            ? "border-slate-700 bg-slate-900 text-slate-100"
            : "border-indigo-100 bg-white/90 text-slate-900"
        }`}
      >
        <p className="text-sm font-semibold">Theme Toggle</p>
        <button
          type="button"
          onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
          className="mt-3 rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Switch to {theme === "light" ? "dark" : "light"}
        </button>
      </div>

    </section>
  );
};

export default UseStatePage;
