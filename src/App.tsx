import { useState } from "react";
import TodoItem from "./components/TodoItem";
import type { Todo } from "./types";

export default function App() {
  // 2. State에 타입 지정 (<Todo[]>는 Todo 객체로 된 배열이라는 뜻)
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState<string>("");

  // 완료 상태 토글 함수
  const handleToggle = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo,
      ),
    );
  };

  // 삭제 함수
  const handleDelete = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const addTodo = () => {
    if (!text) return;
    const newTodo: Todo = { id: Date.now(), text, isDone: false };
    setTodos([...todos, newTodo]);
    setText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (!text) return;
      const newTodo: Todo = { id: Date.now(), text, isDone: false };
      setTodos([...todos, newTodo]);
      setText("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Todo</h1>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="할 일을 입력하세요"
      />
      <button onClick={addTodo}>추가</button>

      <ul>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}
