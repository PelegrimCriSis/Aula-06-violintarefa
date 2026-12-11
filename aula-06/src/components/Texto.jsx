import { useState, useEffect } from "react";

export default function Texto() {
  const [texto, setTexto] = useState("Esperando texto..");

  useEffect(() => {
    console.log('efeito rodou')
    const novoTexto = setTimeout(() => {
      setTexto("Lorem ipsum.")
    }, 10000);

    return () => clearTimeout(novoTexto)
  }, [])

  return (
    <div className="flex items-center m-10 flex-col gap-5">
      <h1 className="text-3xl">{texto}</h1>
    </div>
  )
}
