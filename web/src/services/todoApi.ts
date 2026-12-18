const API_URL = "http://localhost:3000/todos";

export interface Todo {
  id: number;
  title: string;
  isDone: boolean;
  createdAt: string;
  updatedAt: string;
}

export async function createTodo(title: string): Promise<Todo> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });

  if (!response.ok) {
    throw new Error("Không thể tạo todo mới");
  }

  return response.json();
}

export async function getTodo(): Promise<Todo[]> {
  const response = await fetch(API_URL, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error("Không thể tải được danh sách");
  }
  return response.json();
}

export async function updateTodo(
  id: number,
  todo: Partial<Pick<Todo, "title" | "isDone">>,
): Promise<Todo> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo),
  });

  if (!response.ok) {
    throw new Error("Không thể update todo");
  }
  return response.json();
}

export async function deleteTodo(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Todo không tồn tại");
  }
}
