// src/pages/Home/Home.jsx
import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      {/* Área do logo */}
      <div className="logo-area">
        {/* Coloque sua imagem aqui */}
        <img src="" alt="Logo da Empresa" className="logo-placeholder" />
      </div>

      {/* Conteúdo principal */}
      <div className="home-card">
        <h1>Bem-vindo ao Sistema de Almoxarifado</h1>
        <p>
          Este sistema foi desenvolvido para gerenciar o estoque de ferramentas e equipamentos
          em obras. Ele permite registrar entradas e saídas de produtos, acompanhar o histórico
          de movimentações e garantir que os materiais certos estejam disponíveis no momento adequado,
          evitando desperdícios e prejuízos.
        </p>
      </div>
    </div>
  );
}
