import { useSelector } from "react-redux";
import AddTodo from "./AddTodo";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../features/todo/todoSlice";
import { markAsDone } from "../features/todo/todoSlice";

export default function Todo(){
    const todos=useSelector((state)=>state.todos);
    // console.log(todos);

    const dispatch=useDispatch();

    let handelClick=(id)=>{
        // console.log("delete",id);
        dispatch(deleteTodo(id));
    };

    let markDone=(id)=>{
        // console.log("mark as done",id);
        dispatch(markAsDone(id));
    };

    return(
        <>
        <AddTodo/>
        <h2>Todo List App</h2>
        <ul>
            {todos.map((todo)=>(
                // console.log(todo.isDone);
                   <li key={todo.id}>
                    <span style={{textDecoration: todo.isDone ? "line-through" :"",color:todo.isDone ? "green" :""}}>
                        {todo.task}
                    </span>
                        
                        &nbsp;&nbsp;
                        <button onClick={()=>(handelClick(todo.id))}>Delete</button> &nbsp;&nbsp;
                        <button onClick={()=>(markDone(todo.id))}>Mark as Done</button>
                   </li>
            ))}
        </ul>

        </>
    );
};