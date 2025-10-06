import React, { useState } from 'react'
import CreateTodo from './CreateTodo'

const Home = () => {
    const [todos, setTodos] = useState([])
  return (
    <div className='container'>
        <h2>Todo List</h2>
        <CreateTodo />

        {
            todos.length === 0 ? (
                <h4 style={{marginTop: '25px'}}>No Record</h4>
            ) : (
                todos.map(todo => {
                    <div>
                        {todo}
                    </div>
                })
            )
        }
    </div>
  )
}

export default Home