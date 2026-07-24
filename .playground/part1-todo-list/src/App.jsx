import { useState } from 'react'
import './App.css'

const Todos = ({ todos }) => {
  return (
    <ul>
      { todos.map(todo => (
            <li key={ todo } className='todos'>
              <input type='checkbox' value='complete' />
              { todo }
            </li>
          )
        ) 
      }
    </ul>
  )
}

const App = () => {
  const [input, setInput] = useState("")
  const [todos, setTodos] = useState([])

  const handleSubmitTodo = (e) => {
    e.preventDefault()
    console.log(input)
    setTodos([...todos, input])
    setInput("")
  }

  const handleLogTodos = () => {
    console.log(todos)
  }

  return (
    <>
      <section>
          <h1>Todos</h1>
        <form onSubmit={handleSubmitTodo}>
          <input className="counter" placeholder="Add a todo" onChange={(e) => setInput(e.target.value)} value={input} />
          <button
            type="submit"
            className="counter"
          >
          Add todo
          </button>
        </form>
        <Todos todos={todos} />
      </section>
    </>
  )
}

export default App
