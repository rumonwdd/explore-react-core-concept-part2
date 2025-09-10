import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Counter'
import Users from './Users'
import Friends from './Friends'

function App() {

  function handleClicked() {
    alert('button clicked')
  }

  const handleButton2 = () => {
    alert('button 2 clicked')
  }

  const addFive = (num) => {
    alert(num + 5)
  }

  return (
    <>
      <Friends></Friends>

      <Users></Users>


      <Counter></Counter>

      <h2>Conditional Concept part 2</h2>
      <button onClick={handleClicked}>Click Me</button><br /><br />
      <button onClick={handleButton2}>Button 2 Click</button><br />
      <button onClick={() => { alert('Last button clicked') }}>button 3</button>

      <button onClick={() => { alert('button 4 clicked') }}>button 4</button>
      <button onClick={() => addFive(5)}>Five</button>



    </>
  )
}

export default App
