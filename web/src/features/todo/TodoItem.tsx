import type {Todo} from '../../services/todoApi'

interface TodoItemProps{
    todo: Todo;
}

//props = {todo: { id: 1, title: "Đi học", isDone: false }}
// TodoItemProps = {todo: Todo}
//{todo} : {todo:Todo}
function TodoItem({todo}: TodoItemProps){
     return (
    <div className="todo-item">
      <div className="todo-item-left">
        <span>{todo.title}</span>
      </div>
    </div>
  );
}

export default TodoItem;