import { useState } from 'react'
import '../App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="hero">
        <h1>CinePass</h1>
        <p>Online Movie Ticket Booking, Showtimes & Reviews</p>
      </div>
      <div className="counter">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
    </>
  )
}

export default App
