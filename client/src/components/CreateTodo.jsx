import axios from 'axios'
import React, { useState } from 'react'

const CreateTodo = ({addTodoList}) => {

  const [addTodo, setAddTodo] = useState('')

  const handleAddTodo = async () => {

    if (!addTodo) return   // Prevent Empty todos 
    try {

        const res = await axios.post('http://127.0.0.1:3000/api/v1/Todo', {
          task: addTodo
        })
        console.log(res);
        addTodoList(res.data.todo)
        setAddTodo('')
    } catch (err) {

      console.log('Error While Post Todo', err);
      
    }
    
  }

  return (
    <div>
        <input type="text" value={addTodo} onChange={(e) => setAddTodo(e.target.value)}/>
        <button onClick={handleAddTodo}>Add</button>
    </div>
  )
}

export default CreateTodo