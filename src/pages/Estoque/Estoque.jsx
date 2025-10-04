// src/pages/Estoque/Estoque.jsx
import React, { useState } from "react";
import "./Estoque.css";

export default function Estoque() {
  const [produtos, setProdutos] = useState([
    { id: 1, nome: "Chave de Boca", quantidade: 10 },
    { id: 2, nome: "Martelo", quantidade: 15 },
    { id: 3, nome: "Furadeira", quantidade: 5 },
  ]);

  const [historico, setHistorico] = useState([]);

  const [form, setForm] = useState({
    produtoId: "",
    tipo: "entrada",
    quantidade: 1,
  });

  // Atualiza formulário
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Adicionar/retirar produtos
  const registrarMovimentacao = (e) => {
    e.preventDefault();
    if (!form.produtoId || form.quantidade <= 0) return;

    const produtoIndex = produtos.findIndex(
      (p) => p.id === parseInt(form.produtoId)
    );
    if (produtoIndex === -1) return;

    const novaQuantidade =
      form.tipo === "entrada"
        ? produtos[produtoIndex].quantidade + parseInt(form.quantidade)
        : produtos[produtoIndex].quantidade - parseInt(form.quantidade);

    if (novaQuantidade < 0) {
      alert("Quantidade insuficiente no estoque!");
      return;
    }

    const novoProdutos = [...produtos];
    novoProdutos[produtoIndex].quantidade = novaQuantidade;
    setProdutos(novoProdutos);

    // Adiciona ao histórico
    const agora = new Date();
    setHistorico([
      {
        id: historico.length + 1,
        produto: novoProdutos[produtoIndex].nome,
        tipo: form.tipo,
        quantidade: form.quantidade,
        data: agora.toLocaleDateString(),
        hora: agora.toLocaleTimeString(),
      },
      ...historico,
    ]);

    // Reset formulário
    setForm({ produtoId: "", tipo: "entrada", quantidade: 1 });
  };

  return (
    <div className="estoque-container">
      <h2>Estoque de Produtos</h2>

      {/* Lista de produtos */}
      <div className="produtos-lista">
        {produtos.map((p) => (
          <div key={p.id} className="produto-card">
            <h3>{p.nome}</h3>
            <p>Quantidade: {p.quantidade}</p>
          </div>
        ))}
      </div>

      {/* Formulário de entrada/saída */}
      <div className="form-estoque">
        <h3>Registrar Movimentação</h3>
        <form onSubmit={registrarMovimentacao}>
          <select
            name="produtoId"
            value={form.produtoId}
            onChange={handleChange}
          >
            <option value="">Selecione um produto</option>
            {produtos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nome}
              </option>
            ))}
          </select>

          <select name="tipo" value={form.tipo} onChange={handleChange}>
            <option value="entrada">Entrada</option>
            <option value="saida">Saída</option>
          </select>

          <input
            type="number"
            name="quantidade"
            value={form.quantidade}
            onChange={handleChange}
            min="1"
          />

          <button type="submit">Registrar</button>
        </form>
      </div>

      {/* Histórico */}
      <div className="historico">
        <h3>Histórico de Movimentações</h3>
        <ul>
          {historico.map((h) => (
            <li key={h.id}>
              [{h.data} {h.hora}] {h.tipo.toUpperCase()} - {h.produto} (Qtd:{" "}
              {h.quantidade})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
