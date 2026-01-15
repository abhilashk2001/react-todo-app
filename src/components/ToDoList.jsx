/*

- To do list is a list of tasks made up of individual components called ToDoCard.
- Hence, we import our ToDoCard component to display them multiple times in our to do list.

*/

import { ToDoCard } from "./ToDoCard";

export function ToDoList(props) {

    /* 
    - We are passing our props to the reuired variables and restructing them
    - todos is for the list of current todos, used to calculate the numbers in our tabs
    - selectedTabs and setSelectedTabs to display the right to do list under each selected tab section. 
    */

    const {todos, selectedTab} = props

    /*
    console.log(todos)

    console.log(todos.filter((val)=>val.favourite))

    console.log(todos.filter((val)=>!val.complete))
    */

    /* 
    - This logic is used to filter out the list of cards based on the tab the user is using.
    - We create this filtered out list by defining our conditions and filtering them out using the filter method. 

    */

    const filterTodosList = selectedTab === 'All' ? todos : 
    selectedTab === 'Favourites' ? todos.filter((val)=>val.favourite) : 
    selectedTab === 'Open' ? todos.filter((val)=>!val.complete) : todos.filter((val)=>val.complete)


    return(

        /*
        - Here we are returning a Fragment, which is an empty element in jsx.
        - Fragments are used when we dont want to open a new div to return a jsx code.

        */

        <>
        {
            filterTodosList.map((todo,todoIndex)=>{

            /* 
            
            - From the values of the filtered list, we map them to return a ToDocard component, where we pass the actual list 'todo' and the index of each value 'todoIndex' as properties(key,todo) for the ToDoCard component.

            */

                return (
                <ToDoCard 
                    key={todoIndex} 
                    {...props} //this ensures whatever props are received to ToDoList are passed to ToDoCard
                    /* 
                    - While passing the index of the filtered todo list is fine, it causing a bug where you cannot perform complete action on a todo item, since the index of that item in one tab is different than the index of the item in the original state variable 'todo'
                    - In order to do any kind of update operation, we must update the original state variable index, not the filtered list index.
                    */
                    //todoIndex ={todoIndex} ---> this causes a BUG
                    todoIndex = {todos.findIndex(val=> val.input == todo.input)}
                    todo={todo}/>
                )
            })
        }

        
        </>
    )
}