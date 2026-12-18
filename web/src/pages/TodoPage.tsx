import TodoForm from "../features/todo/TodoForm";
import TodoItem from "../features/todo/TodoItem";
import {useEffect, useState} from "react";
import { createTodo, getTodo, updateTodo, deleteTodo } from "../services/todoApi";
import type {Todo} from "../services/todoApi"

function TodoPage(){
    const [todos, setTodos] = useState<Todo[]>([]);
    const [filter, setFilter] = useState<'all'|'undone'|'done'>('all');

    const filteredTodos = todos.filter((todo)=>{
        if(filter === "undone") return !todo.isDone;
        if(filter ==="done") return todo.isDone;

        return true;
    })

    const handleAddTodo = async (title:string) => {
        const newTodo = await createTodo(title)

        setTodos((current)=>[...current, newTodo])
    };

    const handleToggle = async(todo:Todo)=>{
        const updated = await updateTodo(todo.id, {isDone: !todo.isDone})
        console.log(filteredTodos)
        setTodos((current)=> 
            current.map((item)=>(item.id === updated.id ? updated : item))
        )
    }

    const handleEdit = async (id:number, title:string)=>{
        const updated = await updateTodo(id,{title});
        setTodos((current)=> 
            current.map((item)=>(item.id === updated.id ? updated : item))
        )
    }

    const handleDelete = async (id: number) => {
        await deleteTodo(id);
        setTodos((current) => current.filter((item) => item.id !== id));
        };

    useEffect( () =>  {
        const fetchTodos = async() => {
            const data = await getTodo();

            setTodos(data);
        }
        fetchTodos();
    },[])
    return <>
    <div className="header">
        <h1>Việc cần làm</h1>
        <p>Todo App có thể thêm, sửa, đọc, xoá danh sách các việc cần làm</p>
    </div>
    <TodoForm onAdd={handleAddTodo}/>
    {/* Hàng lọc + bộ đếm */}
    <div className="todo-toolbar">
    <div className="todo-filters">
        <button 
        type="button" 
        className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
        onClick ={()=>setFilter('all')}
        >
        Tất cả
        </button>

        <button 
        type="button" 
        className={filter === 'undone' ? 'filter-btn active' : 'filter-btn'}
        onClick={()=>setFilter('undone')}
        >
        Chưa xong
        </button>
        <button type="button" 
        className={filter === 'done' ? 'filter-btn active' : 'filter-btn'}
        onClick={()=>setFilter('done')}>
        Đã xong
        </button>
    </div>


    </div>

    {/* Vùng danh sách (tạm hiện trạng thái trống) */}
    <div className="todo-list">
        {filteredTodos.length === 0 
        ? (<p className="todo-empty">Không có việc nào.</p>)
        : (filteredTodos.map((todo)=> (<TodoItem key={todo.id} todo={todo} onDelete = {handleDelete} onEdit={handleEdit} onToggle={handleToggle}/> )))}
    
    </div>
    </>
    
}

export default TodoPage;