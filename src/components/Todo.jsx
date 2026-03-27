import { useState } from 'react'
import { FaEdit, FaRegCheckCircle } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { FaCircleCheck } from "react-icons/fa6";
import { useDispatch, useSelector } from 'react-redux'
import { removeTodo, updateTodo, completedTodo, updateTask } from '../features/todo/todoSlice';
function Todo() {

    const [updatedValue, setUpdatedValue] = useState('');
    const todos = useSelector(state => state.todos);
    const dispatch = useDispatch();

    const updatedHandler = (item) => {
        dispatch(updateTodo({id:item.id, updatedValue}));
        setUpdatedValue('');
    }

    const updateTaskHandler = (item) =>{
        dispatch(updateTask(item.id));
        setUpdatedValue(item.task);
    }

    return (
        <>
            {todos.map((item) => {
                return (
                    <div key={item.id}>
                        {item.update ? <div style={{ display: "flex", justifyContent: "center", marginBottom: "15px", marginTop: "10px" }}>
                            <input
                                style={{ height: "35px", width: "60%", border: "1px solid #415a77", color: "#e0e1dd", backgroundColor: "#1b263b", fontSize: "10px", paddingLeft: "5px" }}
                                type='text'
                                value={updatedValue}
                                onChange={(e) => setUpdatedValue(e.target.value)} />
                            <button
                                style={{
                                    height: "36.5px", width: "20%", backgroundColor: "#415a77", border: "1px solid #415a77"
                                }}
                                onClick={() => updatedHandler(item)}>Update Task</button>
                        </div> : <div style={{ marginTop: "10px", display: 'flex', flexDirection: "row", justifyContent: "center" }}>
                            <input value={item.task} readOnly style={{ textDecoration: item.completed ? "line-through" : "none", height: "35px", width: "60%", border: "1px solid #415a77", backgroundColor: "#415a77", fontSize: "10px", paddingLeft: "5px", color: "#e0e1dd" }} />
                            <div style={{ height: "35px", width: "20%", backgroundColor: "#415a77", border: "1px solid #415a77", alignContent: "center", display: "flex", justifyContent: "space-around" }}>
                                <button style={{ backgroundColor: "#415a77", border: "none", color: "#e0e1dd", }}
                                    onClick={() =>updateTaskHandler(item) }><FaEdit size={20} /></button>

                                {item.completed ? <button style={{ backgroundColor: "#415a77", border: "none", color: "#e0e1dd", }}
                                    onClick={() => dispatch(completedTodo(item.id))}><FaCircleCheck size={20} /></button> : <button style={{ backgroundColor: "#415a77", border: "none", color: "#e0e1dd", }}
                                        onClick={() => dispatch(completedTodo(item.id))}><FaRegCheckCircle size={20} /></button>}


                                <button style={{ backgroundColor: "#415a77", border: "none", color: "#e0e1dd", }}
                                    onClick={() => dispatch(removeTodo(item.id))}><MdDelete size={20} /></button>
                            </div>
                        </div>}

                    </div>)
            })}
        </>
    )
}

export default Todo