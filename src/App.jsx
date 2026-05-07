import { useState } from 'react';
import './App.css'

function App() {
  const [toDoList, setToDoList] = useState([]);

  let saveToDoList = (event) => {

    let toName = event.target.toName.value;
    if (!toDoList.includes(toName)) {
      let finalToDoList = [...toDoList, toName]
      setToDoList(finalToDoList);
      event.target.toName.value = "";
    }
    else {
      alert('Todo already exists...')
    }
    event.preventDefault();
  }

  let list = toDoList.map((value, index) => {
    return (
      <ToDoListItems value={value} key={index}
        indexNumber={index}
        toDoList={toDoList}
        setToDoList={setToDoList}
      />
    )
  })

  return (

    <div className='main'>
      <h1 style={{ color: 'green' }}>ToDo List</h1>
      <form className='form' onSubmit={saveToDoList} autoComplete='off' action="">
        <input type="text" placeholder='Enter your task' name='toName' />
        <button>Save</button>
      </form>
      <div className='outerDiv'>
        <ul>
          {list}
        </ul>
      </div>
    </div>
  )
}

export default App

function ToDoListItems({ value, indexNumber, toDoList, setToDoList }) {
  let [status, setStatus] = useState(false)

  let deleteRow = () => {
    let finalData = toDoList.filter((v, i) => i != indexNumber)
    setToDoList(finalData)
  }

  let checkStatus = () => {
    setStatus(!status)
  }
  return (
    <li className={(status) ? 'completeTodo' : ''} onClick={checkStatus}> {indexNumber + 1 + ')'}  {value} <span onClick={deleteRow}> &#10004; </span></li>
  )
}