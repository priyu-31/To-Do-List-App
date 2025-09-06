import React from "react";

export default function Tabs() {
  return (
    <div className="flex items-center gap-6 mt-3 justify-center">
      <button className="border-1 bg-blue-400 text-white font-bold capitalize px-5 py-2 rounded-xl ">
        all
      </button>
      <button className="border-1 bg-blue-400 text-white font-bold capitalize px-5 py-2 rounded-xl ">
        active
      </button>
      <button className="border-1 bg-blue-400 text-white font-bold capitalize px-5 py-2 rounded-xl ">
        completely
      </button>
      <select className="border-2 py-1" defaultValue="">
        <option value="" disabled selected>
          sort by
        </option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
    </div>
  );
}
