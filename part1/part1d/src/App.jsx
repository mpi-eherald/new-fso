import { useState } from 'react'
import './App.css'

const History = (props) => {
  if (props.allClicks.length === 0) {
    return (
      <div>
        the app is used by pressing the buttons
      </div>
    )
  }

  return (
    <div>
      button press history: {props.allClicks.join(' ')}
    </div>
  )
}


const Button = ({ onClick, text }) => <button onClick={onClick} className='counter'>{text}</button>

const App = () => {
  const [left, setLeft] = useState(0)
  const [right, setRight] = useState(0)
  const [allClicks, setAll] = useState([])

  const handleLeftClick = () => {
    setAll(allClicks.concat('L'))
    setLeft(left + 1)
  }

  const handleRightClick = () => {
    setAll(allClicks.concat('R'))
    setRight(right + 1)
  }

  return (
    <>
    <div id='center'>
      <div className='count'>
        { left }
      </div>
      <Button onClick={ handleLeftClick } text='left' />
      <Button onClick={ handleRightClick } text='right' />
      <div className='count'>
        { right }
      </div>
    </div>
    <History allClicks={ allClicks } />
    </>
  )
}

export default App
