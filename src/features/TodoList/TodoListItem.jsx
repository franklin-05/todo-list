import TodoList from "./TodoList";
function TodoListItem({todo,onCompleteTodo}){
    return(
        <li>
         <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onCompleteTodo(todo.id)}
            />
            {todo.title}
        </li>
    )
}
export default TodoListItem;