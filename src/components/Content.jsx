import React from "react";

export default function Content({
  todo,
  handleRemove,
  isEdit,
  handleToggle,
  handleSaveEdit,
}) {
  return (
    <ul className="mt-6 space-y-4 px-4">
      {todo.map((item) => (
        <li
          id={item.id}
          className="flex items-center justify-between bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            {isEdit == item.id ? (
              <input
                type="text"
                defaultValue={item.text}
                onBlur={(e) => handleSaveEdit(item.id, e.target.value)}
                className="border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                autoFocus
              />
            ) : (
              <h1>{item.text}</h1>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`px-3 py-1 text-sm font-semibold rounded-full  capitalize
                ${
                  item.priority === "low"
                    ? "bg-green-300 text-green-700"
                    : item.priority === "medium"
                    ? "bg-yellow-300 text-yellow-700"
                    : "bg-red-300 text-red-700"
                }`}>
              {item.priority}
            </span>
            {isEdit === item.id ? (
              <button
                className="px-3 py-1 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                onClick={() => handleSaveEdit(item.id, item.text)}>
                save
              </button>
            ) : (
              <button
                className="px-3 py-1 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                onClick={() => handleToggle(item.id)}>
                edit
              </button>
            )}
            <button
              className="px-3 py-1 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600"
              onClick={() => handleRemove(item.id)}>
              remove
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
