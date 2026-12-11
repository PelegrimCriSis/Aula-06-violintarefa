import { useState } from 'react'
import './index.css'
import Texto from './components/Texto'
import Mudanca from './components/Mudanca'
import Receptor from './components/Receptor'
import Emissor from './components/Emissor'

export default function App() {
  const [prop, setProp] = useState(0)

  return (
    <>
      <Texto></Texto>
      <Mudanca prop={prop} setProp={setProp}></Mudanca>
      <Receptor></Receptor>
      <Emissor></Emissor>
    </>
  )
}
