// src/pages/Equipamentos/Equipamentos.jsx
import React, { useState } from "react";
import "./Equipamentos.css";

export default function Equipamentos() {
  const [equipamentos] = useState([
    {
      id: 1,
      nome: "Gerador",
      funcao: "Fornecer energia elétrica para o canteiro de obras",
      historicoUso: [
        "01/10/2025 - Usado por João",
        "03/10/2025 - Usado por Maria",
      ],
      manutencoes: [
        "28/09/2025 - Troca de óleo",
        "05/10/2025 - Revisão elétrica",
      ],
    },
    {
      id: 2,
      nome: "Betoneira",
      funcao: "Misturar cimento, areia e água para concreto",
      historicoUso: [
        "02/10/2025 - Usado por Carlos",
        "04/10/2025 - Usado por Ana",
      ],
      manutencoes: [
        "30/09/2025 - Lubrificação",
        "06/10/2025 - Troca de correias",
      ],
    },
  ]);

  const [selected, setSelected] = useState(null);

  const abrirCard = (equip) => {
    setSelected(equip);
  };

  const fecharCard = () => {
    setSelected(null);
  };

  return (
    <div className="equipamentos-container">
      <h2>Equipamentos da Empresa</h2>
      <ul className="equipamentos-lista">
        {equipamentos.map((e) => (
          <li key={e.id} onClick={() => abrirCard(e)}>
            {e.nome}
          </li>
        ))}
      </ul>

      {selected && (
        <div className="equipamento-card">
          <button className="fechar-btn" onClick={fecharCard}>
            X
          </button>
          <h3>{selected.nome}</h3>
          <p><strong>Função:</strong> {selected.funcao}</p>

          <h4>Histórico de Uso</h4>
          <ul>
            {selected.historicoUso.map((uso, index) => (
              <li key={index}>{uso}</li>
            ))}
          </ul>

          <h4>Manutenções</h4>
          <ul>
            {selected.manutencoes.map((manut, index) => (
              <li key={index}>{manut}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
