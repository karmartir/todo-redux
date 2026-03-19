import { useDispatch, useSelector } from "react-redux";
import { toggleTodo, editTodo, deleteTodo } from "./todosSlice";
function TodoList() {
  //4. получаем тудушки из redux, тут используем хук useSelector
  //5. importing reducers and sending via dispatch hook useDispatch our commands
  const todos = useSelector((state) => state.todos.items);
  const dispatch = useDispatch();
  return (
    <ul>
      {todos.map((todo) => (
        <li
          key={todo.id}
          style={{
            display: "flex",
            gap: "5px",
            justifyContent: "center",
          }}
        >
          <span
            onClick={() => dispatch(toggleTodo(todo.id))}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              cursor: "pointer",
            }}
          >
            {todo.text}
          </span>
          <button onClick={() => dispatch(toggleTodo(todo.id))}>
            {!todo.completed ? "done" : "undone"}
          </button>
          <button
            onClick={() => {
              const newText = prompt("Edit todo:", todo.text);
              if (newText && newText.trim()) {
                dispatch(editTodo({ id: todo.id, text: newText }));
              }
            }}
          >
            edit
          </button>
          <button onClick={() => dispatch(deleteTodo(todo.id))}>×</button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
