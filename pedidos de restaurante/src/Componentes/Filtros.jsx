export default function Filtros({ filtro, setFiltro, categoria, setCategoria, ordenar, setOrdenar }) {
    return (
      <div style={{ padding: 20 }}>
        
        <input 
          type="text"
          placeholder="Buscar item..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        />
  
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="">Todas as categorias</option>
          <option value="Pratos">Pratos</option>
          <option value="Bebidas">Bebidas</option>
          <option value="Sobremesas">Sobremesas</option>
        </select>
  
        <select value={ordenar} onChange={(e) => setOrdenar(e.target.value)}>
          <option value="">Ordenar por...</option>
          <option value="menor">Menor preço</option>
          <option value="maior">Maior preço</option>
          <option value="az">Ordem alfabética</option>
        </select>
  
      </div>
    );
}
  