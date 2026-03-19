//1. это store, он создан на новом redux tool kit,
// вместо create Store используем configureStore from toolkit;
// добавил миддлвер который записывает в локалсторадж (смотри файл localStorageMiddleware!)
import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "./todosSlice";
import localStorageMiddleware from "../localStorageMiddleware";

const store = configureStore({
  reducer: {
    //let's connect our todoSlice to the store
    todos: todosReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(localStorageMiddleware),
});

export default store;
