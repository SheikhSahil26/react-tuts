import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { removeTodo } from '../features/todo/todoSlice'

const Todos = () => {

    const todos=useSelector(state=>state.todos);
    const dispatch=useDispatch();




    return (
    <>
      {Array.isArray(todos) && todos.length>0 ? todos.map((todo)=>(
        <li key={todo.id}>
           <h3 style={{color:'white'}}>{todo.text}</h3>
            <button onClick={()=>dispatch(removeTodo(todo.id))}>delete</button>
        </li>
      )):<p>Congrats you have completed all your todos</p>}
    </>
  )
}

export default Todos
