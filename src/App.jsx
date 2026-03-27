import { useState } from 'react'
import AddTodo from'./components/AddTodo'
import Todo from './components/Todo'

function App() {
 

  return (
    <>
      <div style={{ height: "602px", width: "100%", backgroundColor: "#415a77", paddingTop: "25px" }}>

        <div style={{ width: "500px", padding: "20px", borderRadius: "10px", backgroundColor: "#1b263b", justifySelf: "center", paddingTop: "10px" }}>

          <h1 style={{ textAlign: "center", textTransform: "capitalize", color: "#e0e1dd" }}>get things done!</h1>

          <AddTodo/>
          <Todo/>
        </div>

      </div>
    </>
  )
}

export default App
