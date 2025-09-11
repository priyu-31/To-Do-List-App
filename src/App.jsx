import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import ListInput from "./components/ListInput";
import Priority from "./components/Priority";
import Tabs from "./components/Tabs";
import Content from "./components/Content";

export default function App() {
  const today = new Date().toISOString().split("T")[0];
  const [todo, setTodo] = useState([]);
  const [input, setInput] = useState("");
  const [dueDate, setDueDate] = useState(today);
  const [selectedPriority, setSelectedPriority] = useState("low");
  const [isEdit, setIsEdit] = useState(null);
  const [tabActive, setTabActive] = useState("all");
  const [sortBy, setSortBy] = useState("");
  const priorityOrder = {
    high: 1,
    medium: 2,
    low: 3,
  };

  // useEffect(() => {
  //   document.title = "to do list";
  //   return () => {
  //     document.title = "first page";
  //   };
  // }, []);

  function handleAddItem(e) {
    e.preventDefault();
    if (input.trim() === "") return;
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
      priority: selectedPriority,
      dueDate: dueDate,
    };
    setTodo([...todo, newTodo]);
    setInput("");
    setDueDate(today);
  }
  function handleRemove(id) {
    setTodo(todo.filter((item) => item.id !== id));
  }

  function handleToggle(id) {
    setIsEdit(id);
  }

  function handleSaveEdit(id, text) {
    setTodo(
      todo.map((item) => (item.id === id ? { ...item, text: text } : item))
    );
    setIsEdit(null);
  }

  function handleToggleComplete(id) {
    setTodo(
      todo.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  }

  const filteredTodo = todo.filter((item) => {
    // Filter by tab
    if (tabActive === "active" && item.completed) return false;
    if (tabActive === "completed" && !item.completed) return false;

    // Filter by priority
    if (sortBy && item.priority !== sortBy) return false;

    return true;
  });

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6">
      <Header />
      <ListInput
        input={input}
        setInput={setInput}
        dueDate={dueDate}
        setDueDate={setDueDate}
      />
      <Priority
        onclick={handleAddItem}
        setSelectedPriority={setSelectedPriority}
        selectedPriority={selectedPriority}
      />
      <Tabs
        tabActive={tabActive}
        setTabActive={setTabActive}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
      <Content
        todo={filteredTodo}
        handleRemove={handleRemove}
        isEdit={isEdit}
        handleToggle={handleToggle}
        handleSaveEdit={handleSaveEdit}
        handleToggleComplete={handleToggleComplete}
      />
    </div>
  );
}
