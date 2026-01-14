import AddTodo from "./components/AddTodo";
import AddTodo1 from "./components/Addtodo1";
import AppName from "./components/AppName";
import AddTodo2 from "./components/AddTodo2";
import Addtodo3 from "./components/Addtodo3";
import "./App.css";
function App() {
  return (
    <center className="todo-container">
      <AppName />
      <AddTodo />
      <div className="item-container">
        <AddTodo1 />
        <AddTodo2 />
        <Addtodo3 />
      </div>
    </center>
  );
}

export default App;
