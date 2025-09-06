import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import ListInput from "./components/ListInput";
import Priority from "./components/Priority";
import Tabs from "./components/Tabs";
import Content from "./components/Content";

export default function App() {
  const [todo, setTodo] = useState([]);
  const [input, setInput] = useState("");
  const [selectedPriority, setSelectedPriority] = useState("low");
  const [isEdit, setIsEdit] = useState(null);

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
      isCompleted: false,
      priority: selectedPriority,
    };
    setTodo([...todo, newTodo]);
    setInput("");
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

  return (
    <div className="shadow-lg">
      <Header />
      <ListInput input={input} setInput={setInput} />
      <Priority
        onclick={handleAddItem}
        setSelectedPriority={setSelectedPriority}
        selectedPriority={selectedPriority}
      />
      <Tabs />
      <Content
        todo={todo}
        handleRemove={handleRemove}
        isEdit={isEdit}
        handleToggle={handleToggle}
        handleSaveEdit={handleSaveEdit}
      />
    </div>
  );
}
