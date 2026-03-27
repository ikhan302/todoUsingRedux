import React, {  useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice';
function AddTodo() {
    const [input, setInput] = useState('');
    const dispatch = useDispatch();
    
    const addHandler = () =>{
        dispatch(addTodo(input));
        setInput('');
    }
    return (
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "15px", marginTop: "10px" }}>
            <input
                style={{ height: "25px", width: "60%", border: "1px solid #415a77", color: "#e0e1dd", backgroundColor: "#1b263b", fontSize: "10px", paddingLeft: "5px" }}
                type='text'
                placeholder='What is the task today?'
                value={input}
                onChange={(e) => setInput(e.target.value)} />
            <button
                style={{
                    height: "26.5px", width: "20%", backgroundColor: "#415a77", border: "1px solid #415a77"
                }}
                onClick={addHandler}>Add Task</button>
        </div>
    )
}

export default AddTodo