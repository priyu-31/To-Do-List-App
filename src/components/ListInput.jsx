import React from "react";

export default function ListInput({ input, setInput, dueDate, setDueDate }) {
  return (
    <div className="flex items-center mt-5 gap-3">
      <input
        placeholder="ADD A NEW TASK"
        className="border border-gray-300 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
        value={input}
        onChange={(event) => setInput(event.target.value)}
      />
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="border border-gray-300 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
}
