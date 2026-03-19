import "./App.css";
import { useSelector } from "react-redux";

function App() {
  //4. получаем тудушки из redux, тут используем хук useSelector
  const todos = useSelector((state) => state.todos.items);
  return (
    <>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </>
  );
}

export default App;
