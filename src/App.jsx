import React, { useRef } from 'react'

function App() {
  const refo=useRef()
let changed=()=>{
  refo.current.style.color='red'
  refo.current.value='100'
  refo.current.focus()
}
  return (
    <div>
      <input  ref={refo} type="text" />
      <br /><br />
      <button onClick={changed}>getValue</button>
    </div>
  )
}

export default App
