function Projetos() {

  const projetos = [
    {
      nome: "Aplicativo para Restaurante",
      descricao: "Sistema de comanda digital para pedidos."
    }
  ]

  return (
    <section>
      <h2>Projetos</h2>

      {projetos.map((projeto, index) => (
        <div key={index}>
          <h3>{projeto.nome}</h3>
          <p>{projeto.descricao}</p>
        </div>
      ))}

    </section>
  )
}

export default Projetos