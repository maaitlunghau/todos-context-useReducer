import { actions, useStore } from "./store";

function App() {
  const [state, dispatch] = useStore();
  const { todos, todoInput } = state;

  const handleAddTodo = () => {
    dispatch(actions.addTodo(todoInput));
    dispatch(actions.setTodoInput(""));
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Enter todo...."
        value={todoInput}
        onChange={(e) => {
          dispatch(actions.setTodoInput(e.target.value))
        }}
      />
      <button
        onClick={handleAddTodo}
      >
        Add
      </button>
      {todos.map((todo, index) => (
        <li key={index}>{todo}</li>
      ))}
    </div>
  );
}

export default App;
