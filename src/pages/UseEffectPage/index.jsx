import { useEffect, useState } from "react";

const UseEffectPage = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [width, setWidth] = useState(window.innerWidth);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const timerId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [isRunning]);

  useEffect(() => {}, []);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(query);
    }, 400);

    return () => clearTimeout(timerId);
  }, [query]);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <section className="space-y-5">
      <h1 className="text-2xl font-bold text-slate-900">
        useEffect Playground
      </h1>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-indigo-100 bg-white/90 p-4 shadow-sm">
          <p className="text-sm font-semibold text-indigo-700">
            Timer + Cleanup
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{seconds}s</p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => setIsRunning((prev) => !prev)}
              className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              {isRunning ? "Pause" : "Start"}
            </button>
            <button
              type="button"
              onClick={() => setSeconds(0)}
              className="rounded-md bg-slate-200 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-300"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-indigo-100 bg-white/90 p-4 shadow-sm">
          <p className="text-sm font-semibold text-indigo-700">
            Window Resize Listener
          </p>
          <p className="mt-2 text-slate-700">
            Width: <span className="font-semibold">{width}px</span>
          </p>
          <p className="mt-2 text-xs text-slate-500">
            ลองย่อ/ขยายหน้าต่างเพื่อดูค่าเปลี่ยนแบบ real-time
          </p>
        </div>

        <div className="rounded-xl border border-indigo-100 bg-white/90 p-4 shadow-sm md:col-span-2">
          <p className="text-sm font-semibold text-indigo-700">
            Debounce Search
          </p>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Type for debounced value..."
            className="mt-3 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
          />
          <div className="mt-3 grid gap-2 text-sm text-slate-700 md:grid-cols-2">
            <p>
              Immediate: <span className="font-semibold">{query || "-"}</span>
            </p>
            <p>
              Debounced (400ms):{" "}
              <span className="font-semibold">{debouncedQuery || "-"}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseEffectPage;
