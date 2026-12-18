import type {Todo} from '../../services/todoApi'
import { useState } from 'react';
import './TodoItem.css'

interface TodoItemProps{
    todo: Todo;
    onToggle: (todo: Todo) => void;
    onEdit: (id:number, title:string) => void;
    onDelete: (id:number) => void;
}


//props = {todo: { id: 1, title: "Đi học", isDone: false }}
// TodoItemProps = {todo: Todo}
//{todo} : {todo:Todo}
function TodoItem({todo, onToggle, onEdit, onDelete}: TodoItemProps){
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(todo.title);

    const handleSave = async() =>{
        const trimmed = editTitle.trim();
        if(!trimmed) return;

        onEdit(todo.id,trimmed)
        setIsEditing(false)
    }

    const handleCancel = async()=>{
        setEditTitle(todo.title)
        setIsEditing(false)
    }
     return (
    <div className="todo-item">
      <div className="todo-item-left">
        <input 
        type="checkbox" 
        checked={todo.isDone} 
        onChange={()=>{onToggle(todo)}}/>
        {isEditing
        ?
        (  
            <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />)
        :
        (<span className={todo.isDone ? 'todo-title' : 'todo-title undone'}>
            {todo.title}
          </span>)}
      </div>

      <div className="todo-item-actions">
        {isEditing
        ?
        ( <>
            <button type="button" onClick={handleSave}>Lưu</button>
            <button type="button" onClick={handleCancel}>Hủy</button>
          </>)
        :
        (
          <>
            <button
              type="button"
              className="btn-edit"
              onClick={() => setIsEditing(true)}
            >
              Sửa
            </button>
            <button
              type="button"
              className="btn-delete"
              onClick={()=> onDelete(todo.id)}
            >
              Xóa
            </button>
          </>
        )
}
      </div>
    </div>
  );
}

export default TodoItem;