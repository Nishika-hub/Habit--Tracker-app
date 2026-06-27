import {useState} from 'react';
import {v4 as uuid} from'uuid';
import Button from './Button';



const Form=({habits,setHabit})=>{
    const[input,setInput]=useState("")

    const onChange=(e)=>{
        setInput(e.target.value);
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        if(input.trim()==="")return//agr user ne sirf spaces likh diye input me to kuch habit add nhi hogi 
        setHabit((prev)=>[
            ...prev,{
                id:uuid(),
                name:input,
                completion:[]
            }
        ])

        setInput("")

    }

    return(

    <form onSubmit={handleSubmit} className="flex gap-2 py-4">
<input value={input} onChange={onChange}className="flex-1 rounded-lg bg-zinc-800 px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500"  placeholder='New habit...'></input>
<Button disabled={input.trim()===""}className="rounded-lg px-4 py-2 font-medium">Add Habit</Button>
    </form>

    )
}
export default Form