import TodoContainer from "./components/TodoContainer"
import TodoForm from "./components/TodoForm"
import TodoHeader from "./components/TodoHeader"
import TodoList from "./components/TodoList"
import { useTodo } from "./hooks/useTodo"




function App() {

  const { addTodo, toggleTodoCompleted, filteredTodos, clearCompleted, setFilter, filter} = useTodo()
  

  return (
    <TodoContainer>

      <TodoHeader />

      <TodoForm addTodo={addTodo} />

      <TodoList
        todoList={filteredTodos}
        toggleTodoCompleted={toggleTodoCompleted}
        setFilter={setFilter}
        filter={filter}
        clearCompleted={clearCompleted}
       />

    </TodoContainer>
  )
}

export default App
