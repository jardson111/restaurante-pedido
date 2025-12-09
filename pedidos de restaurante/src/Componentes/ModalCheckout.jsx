export default function ModalCheckout({ itens, fechar }) {
    const total = itens.reduce((acc, item) => acc + item.preco * item.qtd, 0);
  
    return (
      <div style={{
        position: "fixed",
        top: 0, left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}>
        
        <div style={{ background: "white", padding: 30, borderRadius: 8 }}>
          <h2>Resumo do Pedido</h2>
  
          {itens.map((i) => (
            <p key={i.id}>
              {i.nome} — {i.qtd}x — R$ {(i.preco * i.qtd).toFixed(2)}
            </p>
          ))}
  
          <h3>Total: R$ {total.toFixed(2)}</h3>
  
          <button onClick={() => alert("Pedido enviado para a cozinha!")}>
            Confirmar Pedido
          </button>
  
          <br /><br />
  
          <button onClick={fechar}>Fechar</button>
        </div>
  
      </div>
    );
}
  