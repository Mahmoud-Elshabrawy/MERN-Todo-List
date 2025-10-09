import React, { useEffect, useState } from 'react'
import CreateTodo from './CreateTodo'
import axios from 'axios'
import { FaTrash, FaCheck } from 'react-icons/fa'
import { MdRadioButtonUnchecked, MdRadioButtonChecked } from "react-icons/md";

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
    const handleDelete = async (id) => {
        try {

            const res = await axios.delete(`http://127.0.0.1:3000/api/v1/Todo/${id}`)
            setTodos(prev => {
                return prev.filter(todo => todo._id !== id)
            })
            console.log(res);
            
        } catch (err) {
            console.log('Can not Delete Todo', err);
            
        }
    }

    const handleComplete = async (id) => {
        try {

            const targetTodo = todos.find(item => item._id === id)
            const newCompleted = !targetTodo.completed

            const res = await axios.patch(`http://127.0.0.1:3000/api/v1/Todo/${id}`, {
                completed: newCompleted
            })
            setTodos(prev => 
                prev.map(item => 
                    item._id === id ? {...item, completed: res.data.todo.completed} : item
                )
            )

            console.log(res.data.todo);
            

        } catch (err) {
            console.log('Can not Update todo', err);
            
        }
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
            <div onClick={() => handleComplete(todo._id)}>
            {todo.completed === false ? (
                <MdRadioButtonUnchecked style={{ marginRight: '10px', cursor: 'pointer' }} />
            ) : (
                <MdRadioButtonChecked style={{ marginRight: '10px', cursor: 'pointer' }} />
            )}
            </div>
            <span style={{ flexGrow: 1 , fontSize: 'bold', textDecoration : todo.completed ? 'line-through' : 'none' }}>{todo.task}</span>
            <FaTrash style={{ marginLeft: '10px', cursor: 'pointer' }} onClick={() => handleDelete(todo._id)} />
          </div>
        ))
      )}
    </div>
  )
}

export default Home