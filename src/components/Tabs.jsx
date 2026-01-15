export function Tabs(props) {

    /* 
    - We are passing our props to the reuired variables and restructing them
    - todos is for the list of current todos, used to calculate the numbers in our tabs
    - selectedTabs and setSelectedTabs is to change the active tab and add relevent css properties.
    */
    
    const {todos, selectedTab,setSelectedTab} = props
    const todosLength = todos.length
    
    const tabs = ['All','Favourites','Open','Completed']

    return(
        <nav className="tab-container">
            {
                tabs.map((tab,tabIndex)=>{

                    /*

                    - We want the number of tasks to change dynamically according to the tab.
                    - Using the tab name, we use the terinary operator to separate the tasks first and then append the length.
                    - We use filter function to access internal properties of our 'todo' object like 'complete' and 'favourite' to filter them based on a condition.

                    */

                    const numOfTasks = tab === 'All' ?
                        todosLength : tab === 'Favourites' ?
                            todos.filter((val)=> val.favourite).length : tab === 'Open' ? 
                            todos.filter((val)=> !val.complete).length 
                            : todos.filter((val)=> val.complete).length


                    return (
                        /* Making the className dynamic, by selecting it automatically according to the tab name, by adding { +()}*/
                        <button onClick={()=>{
                            setSelectedTab(tab)
                        }} key={tabIndex}
                        className={"tab-button " + (tab === selectedTab ? ' tab-selected' : '' )}>
                            <h4>{tab} <span>({numOfTasks})
                                </span></h4>
                        </button>
                    )
                })}
                <hr />

        </nav>
    )
}