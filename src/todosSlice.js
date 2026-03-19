import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    items: []
}

const todosSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        addTodo(state, action){
            state.items.push({
                id: crypto.randomUUID(),
                text: action.payload,
                completed: false
            })
        },
        toggleTodo(state, action){
            const todo = state.items.find(el => el.id === action.payload)
            if(todo) todo.completed = !todo.completed;
        },
        deleteTodo(state, action)
    }
})