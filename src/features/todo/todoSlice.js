import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos:  JSON.parse(localStorage.getItem("todos")) || []
}

export const todoSlice = createSlice({
    name:'todo',
    initialState,
    reducers:{
        addTodo: (state,action) => {
            const todo = {
                id: nanoid(),
                task:action.payload,
                completed:false,
                update: false,
            }
            state.todos.push(todo)
            
            localStorage.setItem("todos", JSON.stringify(state.todos));
        },

        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },

        updateTodo: (state, action) =>{
            state.todos =  state.todos.map((todo) =>{
                if(todo.id == action.payload.id){
                    return{...todo, task:action.payload.updatedValue, update:false}
                }
                return todo
            })
        },

        completedTodo: (state,action) => {
            state.todos = state.todos.map((todo)=>{
                if(todo.id == action.payload){
                   return{...todo,completed:!todo.completed}

                }
                return todo
            });
        },

         updateTask: (state,action) => {
            state.todos = state.todos.map((todo)=>{
                if(todo.id == action.payload){
                   return {...todo,update: true}
                }
                return todo
            });
        },
    }
})

export const {addTodo, removeTodo,updateTodo, completedTodo,updateTask} = todoSlice.actions
export default todoSlice.reducer