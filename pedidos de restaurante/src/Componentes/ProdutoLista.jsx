import ProdutoItem from "./ProdutoItem";

export default function ProdutoLista({ produtos, adicionar }) {
  return (
    <div style={{ padding: 20 }}>
      {produtos.map((item) => (
        <ProdutoItem key={item.id} item={item} adicionar={adicionar} />
      ))}
    </div>
  );
}
