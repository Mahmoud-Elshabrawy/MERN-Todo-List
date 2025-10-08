import React, { useEffect, useState } from 'react'
import CreateTodo from './CreateTodo'
import axios from 'axios'
import { FaTrash, FaCheck } from 'react-icons/fa'
import { MdRadioButtonUnchecked } from "react-icons/md";


const Home = () => {
    const [todos, setTodos] = useState([])

    const getTasks = async () => {

        try {
            const response = await axios.get('http://127.0.0.1:3000/api/v1/Todo')
            setTodos(response.data.todos)
            console.log(response.data.todos);
        } catch (err) {
            console.log('Error While get response', err);
        }
    }
    
    useEffect(() => {
        getTasks()
    }, [])

    const addTodoList = (todo) => {
        setTodos(prev => [...prev, todo])
    }
    const handleDelete = () => {

    }
  return (
     <div className='container' style={{ maxWidth: '600px', margin: '20px auto', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center' }}>Todo List</h2>
      <CreateTodo addTodoList={addTodoList} />

      {todos.length === 0 ? (
        <h4 style={{ marginTop: '25px', textAlign: 'center' }}>No Record</h4>
      ) : (
        todos.map(todo => (
          <div
            key={todo._id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#007bff',
              color: '#fff',
              padding: '10px 15px',
              marginTop: '10px',
              borderRadius: '5px',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
            }}
          >
            <MdRadioButtonUnchecked style={{ marginRight: '10px', cursor: 'pointer' }} />
            <span style={{ flexGrow: 1 }}>{todo.task}</span>
            <FaTrash style={{ marginLeft: '10px', cursor: 'pointer' }} onClick={handleDelete} />
          </div>
        ))
      )}
    </div>
  )
}

export default Home