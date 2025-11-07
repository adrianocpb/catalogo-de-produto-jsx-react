import { useState, useEffect } from "react";
import ProdutoCard from "../components/ProdutoCard";

function Home() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Estados do formulário
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagem, setImagem] = useState("");

  // Simula carregamento da API
  useEffect(() => {
    setTimeout(() => {
      setProdutos([
        {
          id: 1,
          nome: "Câmera",
          preco: "1200.00",
          descricao: "Câmera profissional",
          imagem: "https://source.unsplash.com/300x200/?camera"
        },
        {
          id: 2,
          nome: "Smartphone",
          preco: "3500.00",
          descricao: "Celular moderno",
          imagem: "https://source.unsplash.com/300x200/?smartphone"
        }
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const novoProduto = {
      id: Date.now(),
      nome,
      preco,
      descricao,
      imagem: imagem || "https://via.placeholder.com/300x200"
    };

    setProdutos([...produtos, novoProduto]);

    setNome("");
    setPreco("");
    setDescricao("");
    setImagem("");
  };

  if (loading) return <h3>Carregando produtos...</h3>;

  return (
    <div>
      <h1>Catálogo de Produtos</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Nome do produto"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Preço"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="URL da imagem (opcional)"
          value={imagem}
          onChange={(e) => setImagem(e.target.value)}
        />

        <textarea
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          required
        />

        <button type="submit">Adicionar Produto</button>
      </form>

      <div className="produtos-container">
        {produtos.map((p) => (
          <ProdutoCard
            key={p.id}
            nome={p.nome}
            preco={p.preco}
            descricao={p.descricao}
            imagem={p.imagem}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
