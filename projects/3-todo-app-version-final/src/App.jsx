import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItems";
import "./App.css";
import { useState } from "react";
import WelComeMessage from "./components/WelComeMessage";
import { TodoItemsContext } from "./store/todo-items-store";
function App() {
  // const initialTodoItems = [
  //   { name: "Buy milk", dueDate: "10/11/2025" },
  //   { name: "Go to GYM", dueDate: "10/11/2025" },
  //   { name: "Learn React", dueDate: "10/11/2025" },
  //   { name: "full mern stack developer", dueDate: "10/11/2025" },
  // ];

  const [todoItems, setTodoItms] = useState([]);

  const handleNewItem = (itemName, itemDueDate) => {
    setTodoItms((currentValue) => [
        ...currentValue,
        { name: itemName, dueDate: itemDueDate },
      ]);
  };

  const handleDeleteItems = (todoItemName) => {
    const newTodoItems = todoItems.filter((item) => item.name !== todoItemName);
    setTodoItms(newTodoItems);
  };
  return (
    <TodoItemsContext.Provider value={[]}>
    <center className="todo-container">
      <AppName />
      <AddTodo onNewItem={handleNewItem} />
     <WelComeMessage todoItems={todoItems}></WelComeMessage>
      <TodoItems
        todoItems={todoItems}
        onDeleteClick={handleDeleteItems}
      ></TodoItems>
    </center>
    </TodoItemsContext.Provider>
  );
}

export default App;
