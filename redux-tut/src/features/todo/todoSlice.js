import { createSlice,nanoid } from "@reduxjs/toolkit";


const initialState={
    todos:[{id:1,text:"first todo"}]
}


const todoSlice=createSlice({
    name:"todo",
    initialState,
    reducers:{
        //state === the initial state of the slice in store 
        //action === it contains the things or parameters which we send like id for deletion and all etc
        addTodo:(state,action)=>{
            const todo={
                id:nanoid(),
                text:action.payload,
            }
            state.todos.push(todo)
        },
        removeTodo:(state,action)=>{
            
            state.todos=state.todos.filter((todo)=>todo.id!==action.payload)
        }
    }
})


export const {addTodo,removeTodo}=todoSlice.actions

export default todoSlice.reducer