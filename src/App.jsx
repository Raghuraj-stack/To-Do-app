import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from "uuid";


function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showfinished, setshowFinished] = useState(false)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(todoString)
      settodos(todos)
    }
  }, [])

  const toggleFinished = (e)=>
  {
    setshowFinished(!showfinished)
  }

  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(params))
  }

  const handleEdit = (e, id) => {
    let newtodo = todos.filter(i => i.id === id)
    settodo(newtodo[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    }
    )
    settodos(newTodos)
    saveToLS(newTodos)
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    }
    )
    settodos(newTodos)
    saveToLS(newTodos)

  }

  const handleAdd = () => {
    if(todo.length > 0)
    {
      let newTodos = [...todos, { id: uuidv4(), todo, isCompleted: false }]
      settodos(newTodos)
      saveToLS(newTodos)
      settodo("")
    }
  }

  const handleChange = (e) => {
    settodo(e.target.value)

  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id
    }
    )
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    settodos(newTodos)
    saveToLS(newTodos)
  }

  return (
    <>
      <Navbar />
      <div className="todo my-5 rounded-xl p-5 mx-80 bg-violet-100 min-h-[80vh]">
        <h1 className="text-center text-xl font-bold">iTask - Manage Your Todos At One Place</h1>
        <div className="add-todo my-5 flex flex-col gap-2">
          <h2 className="add-todo text-lg font-bold">Add a Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className='bg-white w-full rounded-full px-4 py-1' />
          <button onClick={handleAdd} className=' bg-violet-800 hover:bg-violet-950 p-2 py-1 text-amber-50 rounded-md text-sm font-bold '>Save</button>
        </div>
        <input type="checkbox" className="finished" checked ={showfinished} onChange={toggleFinished}/> Show Finished
        <h2 className='text-lg font-bold'>Your Todo</h2>
        <div className="todos">
          {todos.length === 0 && <div className='mt-7 mx-5'>No Todos To Display</div>}
          {todos.map(item => {
            return (showfinished || !item.isCompleted) && <div key={item.id} className="todo flex w-1/2 my-3 justify-between">
              <div className='display flex gap-5'>
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
                <div className={item.isCompleted ? "line-through" : ""}>
                  {item.todo}
                </div>
              </div>
              <div className="buttons display flex">
                <button onClick={(e) => { handleEdit(e, item.id) }} className="edit mx-1 bg-violet-800 hover:bg-violet-950 p-2 py-1 text-amber-50 rounded-md text-sm font-bold"><FaEdit /></button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className="delete mx-1 bg-violet-800 hover:bg-violet-950 p-2 py-1 text-amber-50 rounded-md text-sm font-bold"><AiFillDelete /></button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
