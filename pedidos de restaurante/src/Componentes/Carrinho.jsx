export default function Carrinho({ itens, remover, alterarQtd, abrirCheckout }) {
    const total = itens.reduce((acc, item) => acc + item.preco * item.qtd, 0);
  
    return (
      <div style={{ padding: 20, borderTop: "2px solid #000" }}>
        <h2>Carrinho</h2>
  
        {itens.length === 0 && <p>Seu carrinho está vazio.</p>}
  
        {itens.map((item) => (
          <div key={item.id}>
            <strong>{item.nome}</strong> — R$ {item.preco}
            <input
              type="number"
              min="1"
              value={item.qtd}
              onChange={(e) => alterarQtd(item.id, Number(e.target.value))}
              style={{ width: 50, marginLeft: 10 }}
            />
            <button onClick={() => remover(item.id)}>Remover</button>
          </div>
        ))}
  
        <h3>Total: R$ {total.toFixed(2)}</h3>
  
        {itens.length > 0 && (
          <button onClick={abrirCheckout}>Finalizar Pedido</button>
        )}
      </div>
    );
}
  