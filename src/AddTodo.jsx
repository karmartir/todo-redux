// я тут решил стейт связанный с импутом (test)не переносить в редакс,
// а использовать классический useState, т.к. эти процессы
// нужны только для инпута и могут спокойно жить в этом компоненте!
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "./todosSlice";
function AddTodo() {
  const [text, setText] = useState("");
  //мне тут уже нужен второй хук useDispatch чтобы принимать в редаксе новый
  // // туду отсюда
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch(addTodo(text));
    setText("");
  };
  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddTodo;
