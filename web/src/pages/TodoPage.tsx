import TodoForm from "../features/todo/TodoForm";
import TodoItem from "../features/todo/TodoItem";
import {useEffect, useState} from "react";
import { createTodo, getTodo, updateTodo } from "../services/todoApi";
import type {Todo} from "../services/todoApi"

function TodoPage(){
    const [todos, setTodos] = useState<Todo[]>([]);
    const handleAddTodo = async (title:string) => {
        const newTodo = await createTodo(title)

        setTodos((current)=>[...current, newTodo])
    };

    const handleToggle = async(todo:Todo)=>{
        const updated = await updateTodo(todo.id, {isDone: !todo.isDone})
        console.log(updated);
        setTodos((current)=> 
            current.map((item)=>(item.id === updated.id ? updated : item))
        )
    }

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
        <button type="button" className="filter-btn active">
        Tất cả
        </button>
        <button type="button" className="filter-btn">
        Chưa xong
        </button>
        <button type="button" className="filter-btn">
        Đã xong
        </button>
    </div>

    <span className="todo-count">Còn 0 việc</span>
    </div>

    {/* Vùng danh sách (tạm hiện trạng thái trống) */}
    <div className="todo-list">
        {todos.length === 0 
        ? (<p className="todo-empty">Không có việc nào.</p>)
        : (todos.map((todo)=> (<TodoItem key={todo.id} todo={todo} onToggle={handleToggle}/> )))}
    
    </div>
    </>
    
}

export default TodoPage;