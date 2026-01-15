/* 

- This is the Main Page for the app.
- All components created have to be added to this page to render them on our screen.
- We do that by the below import statements.
- App.jsx itself is being called inside the main.jsx file, as the root element.


*/


import { useState, useEffect } from "react"
import { Header } from "./components/Header"
import { Tabs } from "./components/Tabs"
import { ToDoInput } from "./components/ToDoInput"
import { ToDoList } from "./components/ToDoList"

/*

- This function 'App' is just a component like any other component. 
- Components are a section of a page that we develop once and use multiple times.
- Components are nothing but functions, which return a jsx code. jsx is any HTML code that is returned in a javacript function.
- App component is hierarchally the parent of all other components, since it is being called in our main.jsx file.

*/

function App() {

  /* 
  - We are creating a property 'todos' for our components which can be used by all of them.
  - Props are just like html attributes, once we create them, we can pass them to any component
  */

  /* todos is an array of objects, each object is a todo task with a completed property */

  /*
  const todos = [
    { input: 'Hello! Add your first todo!', complete: true, favourite : true },
    { input: 'Get the groceries!', complete: false, favourite : false },
    { input: 'Learn how to web design', complete: false, favourite : true},
    { input: 'Say hi to gran gran', complete: true, favourite : false },
  ]
  */

  /*
  ----HOOKS - 'useState()' Hook Concept--------

  - Defining our todos object in our App.jsx makes it static.
  - We want users to add their own todos and update them whenever they want.
  - To acheive this, we use a concept called useState() hook.
  - This hook helps us to make normal variables into state variables, where you can assign a new state to the variable every time you want to change it.
  - to use a useState() hook, we follow the below syntax:

  const [<variable>,<setVariable>] = useState(<intial value>)

  - To help update this variable now, we write different handler fucntions, that handle a certain operation(add,update,delete) individually.

  */

  const [todos,setTodos] = useState([{ input: 'Hello! Add your first todo!', complete: true, favourite : false }])


  /* 
  - Similarly, like todos, we want the selected tab to be a state variable, because the users can select any tab at their will.
  - To do this, we again declare a state variable 'selectedTab' and use the useState() hook to set a intial value.
  - We then pass this state variable as a property, wherever the tabs variable is neccessary, i.e in our Tabs.jsx and ToDoList.jsx components. 
  - Also, we haven't created any handler function for selectedTab, like our todos, because tab selectioon is a simple operation, where we are working with just a string replacement, whereas in the todos, we are handling complex data sctructure's hence we use handler functions.
  */

  const [selectedTab,setSelectedTab] = useState('Open')

  function handleAddTodo(newTodo) {

    /* 
    - This function handles adding new todos.
    - We create a new array of todos by adding the newly created todo.
    - Then we use the setTodo setter, to update our actual 'todo' variable.
    - Then we add this function as a prop to our 'ToDoInput' component, where the operation actually happens,
    
    */


    const newTodoList = [...todos,{input : newTodo, complete: false, favourite: false}]
    setTodos(newTodoList)
    handleSaveData(newTodoList)
  }
  function handleCompleteTodo(index) { 

    let newTodoList = [...todos] // Creates a *new* object todos, copying existing properties
    //console.log(newTodoList)
    let completedTodo = todos[index] // accessing the specific todo task which we are completing
    completedTodo['complete'] = true // modifying its complete property
    newTodoList[index] = completedTodo // in the new duplicated todo list, we are updating this entry
    setTodos(newTodoList) // overwriting the state to match the new list that was created
    handleSaveData(newTodoList)

  }
  function handleFavouriteTodo(index) {
    
    let newTodoList = [...todos]
    let favouritedTodo = todos[index]
    console.log(favouritedTodo)
    if(favouritedTodo.favourite){return}
    favouritedTodo['favourite'] = true
    newTodoList[index] = favouritedTodo
    setTodos(newTodoList)
    handleSaveData(newTodoList)
    //console.log(newTodoList)
  }

  function handleUnfavouriteTodo(index) {
    
    let newTodoList = [...todos]
    let unfavouritedTodo = todos[index]
    //console.log(favouritedTodo)
    if(!unfavouritedTodo.favourite){return}
    unfavouritedTodo['favourite'] = false
    newTodoList[index] = unfavouritedTodo
    setTodos(newTodoList)
    //console.log(newTodoList)
    handleSaveData(newTodoList)
  }


  function handleDeleteTodo(index) {
    let newTodoList = todos.filter((val,valIndex)=>{
      return valIndex !== index
    })
    setTodos(newTodoList)
    handleSaveData(newTodoList)

  }

  function handleSaveData(currTodos) {
    localStorage.setItem('todo-app', JSON.stringify({todos: currTodos}))
  }

  useEffect(()=>{
    if (!localStorage || !localStorage.getItem('todo-app')){
      return
    }
    let db = JSON.parse(localStorage.getItem('todo-app'))
    setTodos(db.todos)
  },[])

  /* 
  - Inside the return, we call our our components that make up our web page.
  - This components have been created as separate files inside the components folder and being accessed by the import statements written above.
  */

  return (
    <>

      <Header todos={todos}/>
      <Tabs selectedTab={selectedTab} setSelectedTab={setSelectedTab} todos={todos}/>
      <ToDoList todos={todos} selectedTab={selectedTab} handleDeleteTodo={handleDeleteTodo} handleCompleteTodo={handleCompleteTodo} handleFavouriteTodo={handleFavouriteTodo} handleUnfavouriteTodo={handleUnfavouriteTodo}/>
      <ToDoInput handleAddTodo={handleAddTodo}/>


    </>
  )
}

export default App


