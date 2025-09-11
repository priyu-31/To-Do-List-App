import React from "react";

export default function Priority({ onclick, setSelectedPriority }) {
  return (
    <div className="flex items-center gap-6 mt-4 justify-center">
      <label className="text-lg font-semibold text-gray-700">Priority:</label>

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
        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold capitalize px-5 py-2 rounded-lg shadow-sm transition"
        onClick={onclick}>
        Add task
      </button>
    </div>
  );
}
