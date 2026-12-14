import AppName from "./components/Appname";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import "./App.css";

function App() {
  const todoItems = [
    {
    name: "bUY MILK",
    dueDate: "04/10/2023",
  },
  { name: "Go to college",
    dueDate: "04/10/2023",

  },
  {
    name: "bUy bread",
    dueDate: "04/10/2023"
  },
];

  return <center className='todo-container'><AppName></AppName>
  <AddTodo></AddTodo>
  <TodoItems todoItems={todoItems}></TodoItems>  
  
  
</center>
    
  
}

export default App;
