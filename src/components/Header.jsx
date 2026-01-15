/*

- Header component is defined to render the header for our page.
- As said earlier, a component is just a fucntion that returns some jsx.
- Here, we are returning a header tag, and some content inside it.

*/

/*

- Header takes a parameter called props, which is just the attribute that we created in our App.jsx component.
- Now we can use this property in any way we want in our component.


*/
export function Header(props) {

/*

-We now use the todos property to destructure it and extract its length.
- We first destructure the prop todos, then find its length
- Then, to show the word task or tasks, we just use the length to check the number of tasks and use the terinary operator to decide which word to print.

*/
    const {todos} = props
    console.log(todos)
    const openTodos = todos.filter((val)=>{
        return !val.complete
    })
    console.log(openTodos)
    const todosLength = openTodos.length
    console.log(todosLength)

    const isTasksPlural = todosLength != 1
    const tasksOrTask = isTasksPlural ? 'tasks':'task'

    return(
        <header>
            <h1 className="text-gradient">You have {todosLength} open {tasksOrTask}.</h1>
        </header>
    )
}