import { type SubmitEvent, useState } from "react";
import './TodoForm.css';

interface TodoFormProps{
    onAdd: (title:string) => Promise<void> | void;
}
function TodoForm({onAdd} : TodoFormProps){
    const [title, setTitle] = useState('');
    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) =>{
        e.preventDefault();

        const trimmed = title.trim();

        if(!trimmed) return;
        await onAdd(trimmed);
        setTitle('');
    }

    return <form className="todo-form" onSubmit={handleSubmit}>
        <input 
        type="text"
        className="todo-input"
        placeholder="Thêm việc cần làm..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}/>
        <button type="submit" className="todo-submit-btn">
            Thêm
        </button>
    </form>
}

export default TodoForm;