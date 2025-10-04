// src/pages/Estoque/Estoque.jsx
import React, { useState } from "react";
import "./Estoque.css";

export default function Estoque() {
  const [produtos, setProdutos] = useState([
    { id: 1, nome: "Chave de Boca", quantidade: 10 },
    { id: 2, nome: "Martelo", quantidade: 5 },
  ]);

  const [produtoNome, setProdutoNome] = useState("");
  const [tipoMovimentacao, setTipoMovimentacao] = useState("entrada");
  const [quantidade, setQuantidade] = useState(0);
  const [historico, setHistorico] = useState([]);

  // Função para registrar movimentação
  const registrarMovimentacao = () => {
    if (!produtoNome || !tipoMovimentacao || quantidade <= 0) {
      alert("Preencha todos os campos corretamente.");
      return;
    }

    const produtoExistente = produtos.find(p => p.nome.toLowerCase() === produtoNome.toLowerCase());

    if (tipoMovimentacao === "entrada") {
      if (produtoExistente) {
        setProdutos(
          produtos.map(p =>
            p.id === produtoExistente.id ? { ...p, quantidade: p.quantidade + quantidade } : p
          )
        );
      } else {
        setProdutos([...produtos, { id: Date.now(), nome: produtoNome, quantidade }]);
      }
    } else if (tipoMovimentacao === "saida") {
      if (produtoExistente) {
        if (produtoExistente.quantidade < quantidade) {
          alert("Quantidade insuficiente no estoque.");
          return;
        }
        setProdutos(
          produtos.map(p =>
            p.id === produtoExistente.id ? { ...p, quantidade: p.quantidade - quantidade } : p
          )
        );
      } else {
        alert("Produto não encontrado no estoque.");
        return;
      }
    }

    // Adiciona ao histórico
    const dataHora = new Date().toLocaleString();
    setHistorico([...historico, { produto: produtoNome, tipo: tipoMovimentacao, quantidade, dataHora }]);

    // Limpa os inputs
    setProdutoNome("");
    setQuantidade(0);
  };

  return (
    <div className="estoque-container">
      <h2>Estoque</h2>

      {/* Lista de produtos */}
      <div className="produtos-lista">
        <h3>Produtos no Estoque</h3>
        {produtos.map(p => (
          <div key={p.id} className="produto-card">
            <span>{p.nome}</span>
            <span>Quantidade: {p.quantidade}</span>
          </div>
        ))}
      </div>

      {/* Registrar movimentação */}
      <div className="registro-movimentacao">
        <h3>Registrar Movimentação</h3>
        <input
          type="text"
          placeholder="Nome do produto"
          value={produtoNome}
          onChange={e => setProdutoNome(e.target.value)}
        />
        <select value={tipoMovimentacao} onChange={e => setTipoMovimentacao(e.target.value)}>
          <option value="entrada">Entrada</option>
          <option value="saida">Saída</option>
        </select>
        <input
          type="number"
          placeholder="Quantidade"
          value={quantidade}
          onChange={e => setQuantidade(Number(e.target.value))}
        />
        <button onClick={registrarMovimentacao}>Registrar</button>
      </div>

      {/* Histórico */}
      <div className="historico">
        <h3>Histórico de Movimentações</h3>
        {historico.map((h, index) => (
          <div key={index} className="historico-item">
            <span>{h.dataHora}:</span>
            <span>{h.tipo.toUpperCase()} - {h.produto} ({h.quantidade})</span>
          </div>
        ))}
      </div>
    </div>
  );
}
