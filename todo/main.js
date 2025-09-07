
function FormInput({inputValue, handleInputChange, handleSubmit}){
    return (
        <form action="" className="todo-form" onSubmit={handleSubmit}>
            <input 
                value={inputValue}
                onChange={handleInputChange}
                className="todo-input"
                placeholder="Add new task..."
            />
            <button className="todo-add-btn" type="submit">
                Add
            </button>
        </form>
    );
}
function EmptyState(){
    return (
        <p className="todo-empty">There is no task. Add your first task!</p>
    );
}
function TodoItem({todo, handleCheck, handleDelete}){
    return (
        <li className="todo-item">
            <input 
                id={todo.id}
                onChange={handleCheck}
                checked={todo.completed}
                className="todo-checkbox"
                type="checkbox" 
            />
            <label htmlFor={todo.id} className="todo-text">
                {todo.text}
            </label>
            <button className="todo-delete-btn" type="button" onClick={handleDelete}>
                Delete
            </button>
        </li>
    );
}
function StatItem({label, value}){
    return(
        <div className="stat">
            {label}: <strong>{value}</strong> task(s)
        </div>
    );
}
let uniqID = 0;
function TodoApp(){
    const [inputValue, setInputValue]= React.useState("");
    const [todos, setTodos] = React.useState([]);
    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if(inputValue.trim()){
            setTodos([
                ...todos,
                {
                    id: ++uniqID,
                    text: inputValue,
                    completed: false,
                }
            ]);
            setInputValue("");
        }
    }
    const handleCheck =(e, id) => {
        const value = e.target.checked;
        setTodos(
            todos.map((todo) => 
                todo.id ===id ? {...todo, completed: value} : todo
            )
        );
    }
    const handleDelete = (id) => {
        setTodos(
            todos.filter((todo) => todo.id !== id)
        )
    }
    const completedCount = todos.filter((todo) => todo.completed).length
    const remainingCount = todos.filter((todo) => todo.completed===false).length;
    return (
        <div className="todo">
            <header className="todo-header">
                <h1 className="todo-title">Todo List</h1>
            </header>
            <FormInput
                inputValue={inputValue}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
            />
            {todos.length === 0 && <EmptyState/>}
            <ul className="todo-list">
                {
                    todos.map(todo => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            handleCheck={(e) => handleCheck(e, todo.id)}
                            handleDelete={() => handleDelete(todo.id)}
                        />
                    ))
                }
            </ul>
            <section className="todo-stats">
                <StatItem
                    label="Total"
                    value={todos.length}
                />
                <StatItem
                    label="Completed"
                    value={completedCount}
                />
                <StatItem
                    label="Remaining"
                    value={remainingCount}
                />
            </section>
        </div>
    )
}
const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<TodoApp/>)