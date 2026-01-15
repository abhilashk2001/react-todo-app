import { ToDoInput } from "./ToDoInput"

export function ToDoCard(props) {

    // console.log(props)
    const {todo,handleDeleteTodo, todoIndex, handleCompleteTodo, handleFavouriteTodo, handleUnfavouriteTodo} = props
    // const todo = todos[todoIndex]
    // console.log(todoIndex)
    // console.log(todos)
    // console.log(todo)

    return(
        /* We are extracting the input, favourite and complete property from our todos object */
        <div className="card to-do item">
            <p>{todo.input}</p>
            {/* <p>{todoIndex}</p> */}
            <div className="todo-buttons">
                <button onClick={()=>{
                    handleCompleteTodo(todoIndex)
                }}
                disabled={todo.complete}
                >
                    <h6>Done</h6>
                </button>
                <button onClick={()=>{
                    handleDeleteTodo(todoIndex)
                }}>
                    <h6>Delete</h6>
                </button>
                <button onClick={()=>{
                    if (todo.favourite===false){
                    handleFavouriteTodo(todoIndex)}
                    else{
                        handleUnfavouriteTodo(todoIndex)
                    }
                }


                }>
                    {todo.favourite?<i class="fa-solid fa-heart"></i> : <i class="fa-regular fa-heart"></i>}
                </button>
            </div>
        </div>
    )
}