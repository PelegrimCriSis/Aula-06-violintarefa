import { useState, useEffect } from "react";
import { eventBus } from "../lib/eventBus";

export default function Receptor() {
  const [mensagem, setMensagem] = useState("Nenhuma mensagem recebida");

  useEffect(() => {
    const cancelar = eventBus.subscribe("mensagem", (msg) => setMensagem(msg));
    return cancelar
  }, []);

  return <p>Última mensagem: {mensagem}</p>;
}
