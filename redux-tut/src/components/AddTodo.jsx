import React, { useState } from 'react'
import {useDispatch} from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'

const AddTodo = () => {

    const [inputs,setInputs]=useState('')
    const dispatch=useDispatch();

    const AddTodo=(e)=>{
        e.preventDefault();
        dispatch(addTodo(inputs))//pehle humko maually sab action and payload likhna padta tha but now its inbuilt 
        //logic i will see later
        setInputs('');
    }




  return (
    <div>
        <form onSubmit={AddTodo}>
            <input type="text" onChange={(e)=>setInputs(...inputs,e.target.value)}/>
            <button type='submit'>Add</button>
        
        </form>
    </div>
  )
}

export default AddTodo
