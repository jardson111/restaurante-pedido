export default function ProdutoItem({ item, adicionar }) {
    return (
      <div style={{ 
        border: "1px solid #ccc",
        padding: 15,
        margin: 10,
        borderRadius: 6
      }}>
        <h3>{item.nome}</h3>
        <p>{item.descricao}</p>
        <strong>R$ {item.preco.toFixed(2)}</strong>
        <br /><br />
        <button onClick={() => adicionar(item)}>Adicionar ao carrinho</button>
      </div>
    );
}
  