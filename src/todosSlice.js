// 2. это наш слайс, тут state, редюсеры (мозги и логика тудушек).
// т.к. слайс позволяет мутации логика отличается от оригинальной нашей реактовской
// также добавил в итоге миддлвер для записи в локал сторадж, в отличие от юзэффекта он намного удобнее считываем с инитиал стейт с локалсторейдджа а запись в файле стор!
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: JSON.parse(localStorage.getItem("todos")) || [
    { id: "1", text: "sample todo", completed: false },
  ],
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo(state, action) {
      state.items.push({
        id: crypto.randomUUID(),
        text: action.payload,
        completed: false,
      });
    },
    toggleTodo(state, action) {
      const todo = state.items.find((el) => el.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    editTodo(state, action) {
      const { id, text } = action.payload;
      const todo = state.items.find((el) => el.id === id);
      if (todo) {
        todo.text = text;
      }
    },
    deleteTodo(state, action) {
      state.items = state.items.filter((el) => el.id !== action.payload);
    },
  },
});
export const { addTodo, toggleTodo, deleteTodo, editTodo } = todosSlice.actions;
export default todosSlice.reducer;
