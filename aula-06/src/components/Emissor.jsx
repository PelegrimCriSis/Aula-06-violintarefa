import { eventBus } from "../lib/eventBus";

export default function Emissor() {
  return (
    <button onClick={() => eventBus.emit("mensagem", "What a wonderful world!")}>
      Enviar uma mensagem
    </button>
  );
}
