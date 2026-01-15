import { useState } from "react"

export function ToDoInput(props) {

    /* 
    First we import our handleAddTodo function by destructing it.
    */
    const {handleAddTodo} = props

    /*
    Now we are using the useState hook again, this time, not to store the state of the 'todos' array, but to store the state of every key interaction that the user will do until he finally adds it to the array.
    */
    const [inputValue, setInputValue] = useState('')

    return(
        /* 
        --- The whole input container is in this div ----
        */
        <div className="input-container">
        
        {/* 
        ----- This block is for the input section ----

        - First we need the intial input value, which is an empty string.
        - This is passed in value={inputValue}
        - onChange event handler is a crucial mechanism used to listen for changes in form elements (like <input>, <textarea>, and <select>) and update the component's state in real-time.
        - we use the event 'e' to update the state with the current value of the input field.
        - for this we use the setter, setInput().
        */}
        <input value={inputValue} onChange={(e)=>{setInputValue(e.target.value)}} placeholder="Add Task" />


        {/* 
        ----- This block is for the button to add new todo ----

        - This is the final step where we add the input to our todo list.
        - We use the onClick property to where we write an event logic.
        - This event calls the handleAddTodo and adds the iputValue.
        - To create a gaurding logic to not add empty strings we write a simple if condition
        - Once a task is added, we have to clear the input area again, so we use the setInputValue setter again to send an empty string.
        */}
        <button onClick={()=>{
            if (!inputValue) {return}
            handleAddTodo(inputValue)
            setInputValue('')

        }}>
            <i class="fa-solid fa-plus"></i>
        </button>


        </div>
    )
}