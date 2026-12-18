import TodoForm from "../features/todo/TodoForm";
import TodoItem from "../features/todo/TodoItem";

function TodoPage(){
    return <>
    <div className="header">
        <h1>Việc cần làm</h1>
        <p>Todo App có thể thêm, sửa, đọc, xoá danh sách các việc cần làm</p>
    </div>
    <TodoForm/>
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
    <p className="todo-empty">Không có việc nào.</p>
    </div>
    </>
    
}

export default TodoPage;