import React from "react";

export default function ListInput({ input, setInput }) {
  return (
    <div className="flex flex-col items-center">
      <input
        placeholder="ADD A NEW TASK"
        className="border-1 border-gray-300 p-4  rounded-xl  focus:outline-none focus:ring-2 focus:ring-blue-400 ml-1.5 mt-5"
        value={input}
        onChange={(event) => setInput(event.target.value)}
      />
    </div>
  );
}
