import React from 'react'
import Card from './Card'

const App = () => {
  return (
    <div className='parent'> 
      <Card user="Onkar Shinde" age={22} about="A great software developer" />
      <Card user="Akshay Shinde" age={29} about="A great QA Manager"  />
    </div>
  )
}

export default App