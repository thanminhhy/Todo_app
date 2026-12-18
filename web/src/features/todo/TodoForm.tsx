import './TodoForm.css';

function TodoForm(){
    return <form>
        <input 
        type="text"
        className="todo-input"
        placeholder="Thêm việc cần làm..."/>
        <button type="submit" className="todo-submit-btn">
            Thêm
        </button>
    </form>
}

export default TodoForm;