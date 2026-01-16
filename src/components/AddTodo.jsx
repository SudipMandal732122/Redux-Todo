import { useState} from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function AddTodo(){
    let [task,setTask]=useState("");
    const dispatch=useDispatch();


    let handelSubmit=(event)=>{
        event.preventDefault();
        // console.log(task);
        // console.log(event.target[0].value);
        dispatch(addTodo(task));
        setTask(" ");
        event.target[0].value="";
        
    };

    return(
        <>
            <form onSubmit={handelSubmit}>
                <input type="text"  onChange={(e)=>{setTask(e.target.value)}} />
                <button>Add Task</button>            
            </form>        
        </>
    )
}