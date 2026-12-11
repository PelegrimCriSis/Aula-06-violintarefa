import { useEffect } from "react"

export default function Mudanca({ prop, setProp }) {
  useEffect(() => {
    console.log(`prop mudou para ${prop}`)
  }, [prop])

  return (
    <div className="flex items-center m-10 flex-col gap-5">
      <p>{prop}</p>
      <button onClick={() => setProp(prop + 1)}>mudar</button>
    </div>
  )
}
