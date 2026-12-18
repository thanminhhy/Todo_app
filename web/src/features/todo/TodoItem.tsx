import type {Todo} from '../../services/todoApi'
import './TodoItem.css'

interface TodoItemProps{
    todo: Todo;
    onToggle: (todo: Todo) => void;
}


//props = {todo: { id: 1, title: "Đi học", isDone: false }}
// TodoItemProps = {todo: Todo}
//{todo} : {todo:Todo}
function TodoItem({todo, onToggle}: TodoItemProps){
     return (
    <div className="todo-item">
      <div className="todo-item-left">
        <input 
        type="checkbox" 
        checked={todo.isDone} 
        onChange={()=>{onToggle(todo)}}/>
        <span>{todo.title}</span>
      </div>
      <div className="todo-item-actions">
        <button type="button" className="btn-edit">
          Sửa
        </button>
        <button type="button" className="btn-delete">
          Xóa
        </button>
      </div>
    </div>
  );
}

export default TodoItem;