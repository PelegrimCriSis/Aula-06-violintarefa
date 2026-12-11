const eventos = {}

export const eventBus = {
  subscribe(nome, callback) {
    if (!eventos[nome]) {
      eventos[nome] = []
    }
    eventos[nome].push(callback)

    // retorna uma função para cancelar a assinatura
    return () => {
      eventos[nome] = eventos[nome].filter(cb => cb !== callback)
    }
  },

  emit(nome, dados) {
    if (!eventos[nome]) return
    eventos[nome].forEach(cb => cb(dados))
  },
}
