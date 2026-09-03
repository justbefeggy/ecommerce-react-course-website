import { useState, useEffect, type FormEvent} from "react"


    interface Todo{
        id: number;
        title: string;
        completed: boolean;
        userId: number;
    }

    
    const Test = () => {
      
      const [todos, setTodos]= useState <Todo[]>([]);
      const [title, setTitle]= useState("");
      



      useEffect(()=> {
        async function getData(){
          const response = await fetch("https://jsonplaceholder.typicode.com/todos");
          const data = await response.json();
    
          setTodos(data);
        }

        getData();
      }, [])


     async function handleSubmit(e: FormEvent){
        e.preventDefault();


        const response = await fetch("https://jsonplaceholder.typicode.com/todos", 
          {
            method: "POST",
            headers:{ "Content-Type": "application/json"},
            body: JSON.stringify({
              title, 
              completed: false,
              userId: 1,

            })
          }
        )

        const data = await response.json();

        setTodos([...todos, data]);
        setTitle('');
      }

      async function handleToggle(todo: Todo) {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${todo.id}`,
          {
            method: "PATCH",
            headers:{"Content-Type": "application/json"},
            body: JSON.stringify( {
              completed:!todo.completed,
            })
          } )

        const data = await response.json()


        setTodos(
          todos.map((currentTodo)=> 
            currentTodo.id === todo.id ? data: currentTodo
          )
        )
      }


      async function handleDelete(todo: Todo) {
        await fetch(`https://jsonplaceholder.typicode.com/todos/${todo.id}`,
          {
            method: "DELETE"}
        )

        setTodos(
          todos.filter((currentTodo) => currentTodo.id !== todo.id)
        );
      }

  return (
    <div className="text-white">
      {todos.map((todo)=>(
        <div key={todo.id}>
          <input type="checkbox" 
                checked={todo.completed}
                onChange={()=>handleToggle(todo)}/>
          <p>{todo.title}</p>
          <button onClick={() => handleDelete(todo)}>🗑️</button>
        </div>
      ))}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="todo" >Todo</label>
          <input type="text"
                 id="todo" 
                 value={title}
                 onChange={(e)=>setTitle(e.target.value)}/> 
        </div>

        <button type="submit">Click me</button>
      </form>
    </div>
  )
}

export default Test
