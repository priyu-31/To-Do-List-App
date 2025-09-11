import React from "react";

export default function Tabs({ tabActive, setTabActive, sortBy, setSortBy }) {
  return (
    <div className="flex items-center gap-6 mt-3 justify-center">
      <button
        className={`border-1  text-white font-bold capitalize px-5 py-2 rounded-xl ${
          tabActive == "all" ? "bg-blue-400" : "bg-gray-300"
        }`}
        onClick={() => setTabActive("all")}>
        all
      </button>
      <button
        className={`border-1  text-white font-bold capitalize px-5 py-2 rounded-xl ${
          tabActive == "active" ? "bg-blue-400" : "bg-gray-300"
        }`}
        onClick={() => setTabActive("active")}>
        active
      </button>
      <button
        className={`border-1  text-white font-bold capitalize px-5 py-2 rounded-xl ${
          tabActive == "completed" ? "bg-blue-400" : "bg-gray-300"
        }`}
        onClick={() => setTabActive("completed")}>
        completed
      </button>
      <select
        className="border-2 py-1"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}>
        <option value="" disabled selected>
          sort by
        </option>
        <option value="">All</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
    </div>
  );
}
