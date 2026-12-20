import { useState } from 'react'
import './App.css'
import Controlled from './components/ControlledForm'
import UnControlled from './components/UncontrolledForm'

function App() {

  return (
    <>
      <Controlled/>
      <UnControlled/>
    </>
  )
}

export default App
