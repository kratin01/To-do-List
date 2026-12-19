import { useState } from 'react'
import { useTodo } from '../context/Todocontext';

function TodoForm() {

    const [todo, settodo] = useState("")

    const {addtodo}=useTodo()

    const add=((e)=>{
        e.preventDefault()

        if(!todo.trim()) return

        addtodo({todo: todo.trim(),completed:false})
        settodo("")
    })

    return (
        <form onSubmit={add}  className="flex">
            <input
                type="text"
                aria-label="New task" placeholder="What needs doing?"
                className="w-full min-w-0 border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-[#F4EEFF] py-1.5"
                value={todo}
                onChange={(e)=>settodo(e.target.value)}
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-[#424874] text-white shrink-0">
                Add
            </button>
        </form>
    );
}

export default TodoForm;
