// src/pages/Ferramentas/Ferramentas.jsx
import React, { useState } from "react";
import "./Ferramentas.css";

export default function Ferramentas() {
  // Lista de ferramentas (exemplo)
  const [ferramentas] = useState([
    {
      id: 1,
      nome: "Chave de Boca",
      funcao: "Apertar ou afrouxar porcas e parafusos",
      tamanhos: "6mm, 8mm, 10mm, 12mm",
    },
    {
      id: 2,
      nome: "Martelo",
      funcao: "Preencher ou quebrar materiais",
      tamanhos: "300g, 500g, 1kg",
    },
    {
      id: 3,
      nome: "Furadeira",
      funcao: "Furar diferentes superfícies",
      tamanhos: "Velocidade variável, brocas 3-13mm",
    },
  ]);

  const [selected, setSelected] = useState(null);

  const abrirCard = (ferramenta) => {
    setSelected(ferramenta);
  };

  const fecharCard = () => {
    setSelected(null);
  };

  return (
    <div className="ferramentas-container">
      <h2>Ferramentas Disponíveis</h2>
      <ul className="ferramentas-lista">
        {ferramentas.map((f) => (
          <li key={f.id} onClick={() => abrirCard(f)}>
            {f.nome}
          </li>
        ))}
      </ul>

      {selected && (
        <div className="ferramenta-card">
          <button className="fechar-btn" onClick={fecharCard}>
            X
          </button>
          <h3>{selected.nome}</h3>
          <p><strong>Função:</strong> {selected.funcao}</p>
          <p><strong>Tamanhos:</strong> {selected.tamanhos}</p>
        </div>
      )}
    </div>
  );
}
