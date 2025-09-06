import React from "react";

export default function Priority({ onclick, setSelectedPriority }) {
  return (
    <div className="flex items-center gap-6 mt-3 justify-center">
      <label className="text-xl font-semibold">Priority:</label>

      <label className="flex items-center gap-2">
        <input
          type="radio"
          name="priority"
          value="low"
          className="accent-green-500"
          onChange={(event) => setSelectedPriority(event.target.value)}
        />
        Low
      </label>

      <label className="flex items-center gap-2">
        <input
          type="radio"
          name="priority"
          value="medium"
          className="accent-yellow-500"
          onChange={(event) => setSelectedPriority(event.target.value)}
        />
        Medium
      </label>

      <label className="flex items-center gap-2">
        <input
          type="radio"
          name="priority"
          value="high"
          className="accent-red-500"
          onChange={(event) => setSelectedPriority(event.target.value)}
        />
        High
      </label>
      <button
        className="border-1 bg-blue-400 text-white font-bold capitalize px-5 py-2 rounded-xl "
        onClick={onclick}>
        add
      </button>
    </div>
  );
}
