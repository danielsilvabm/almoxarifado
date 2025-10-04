// src/pages/Config/Config.jsx
import React, { useState } from "react";
import "./Config.css";

export default function Config() {
  // Estado usuários
  const [usuarios, setUsuarios] = useState([
    { id: 1, nome: "Daniel", permissao: "Admin" },
    { id: 2, nome: "Maria", permissao: "Operador" },
  ]);

  // Estado integrações
  const [apiUrl, setApiUrl] = useState("");

  // Estado preferências
  const [notificacoes, setNotificacoes] = useState(false);
  const [relatoriosAuto, setRelatoriosAuto] = useState(false);

  // Estado seleção de permissão global
  const [permissaoGlobal, setPermissaoGlobal] = useState("Operador");

  // Funções

  // Adicionar usuário
  const adicionarUsuario = () => {
    const nome = prompt("Nome do usuário:");
    const permissao = prompt("Permissão do usuário (Admin / Operador / Leitura):");
    if (nome && permissao) {
      setUsuarios([...usuarios, { id: Date.now(), nome, permissao }]);
    }
  };

  // Editar usuário
  const editarUsuario = (id) => {
    const usuario = usuarios.find(u => u.id === id);
    const novoNome = prompt("Editar nome:", usuario.nome);
    const novaPermissao = prompt("Editar permissão:", usuario.permissao);
    if (novoNome && novaPermissao) {
      setUsuarios(
        usuarios.map(u => u.id === id ? { ...u, nome: novoNome, permissao: novaPermissao } : u)
      );
    }
  };

  // Atualizar permissão global
  const atualizarPermissao = () => {
    setUsuarios(usuarios.map(u => ({ ...u, permissao: permissaoGlobal })));
  };

  // Salvar integração
  const salvarIntegracao = () => {
    alert(`Integração salva: ${apiUrl}`);
  };

  return (
    <div className="config-container">

      {/* Seção Usuários */}
      <div className="config-section">
        <h3>Usuários</h3>
        <div className="config-list">
          {usuarios.map((user) => (
            <div key={user.id} className="config-list-item">
              <span>{user.nome}</span>
              <span>{user.permissao}</span>
              <button onClick={() => editarUsuario(user.id)}>Editar</button>
            </div>
          ))}
        </div>
        <button onClick={adicionarUsuario}>Adicionar Usuário</button>
      </div>

      {/* Seção Permissões */}
      <div className="config-section">
        <h3>Permissões</h3>
        <select value={permissaoGlobal} onChange={e => setPermissaoGlobal(e.target.value)}>
          <option>Admin</option>
          <option>Operador</option>
          <option>Leitura</option>
        </select>
        <button onClick={atualizarPermissao}>Atualizar Permissão</button>
      </div>

      {/* Seção Integrações */}
      <div className="config-section">
        <h3>Integrações (API / BD)</h3>
        <input
          type="text"
          placeholder="URL da API"
          value={apiUrl}
          onChange={(e) => setApiUrl(e.target.value)}
        />
        <button onClick={salvarIntegracao}>Salvar Integração</button>
      </div>

      {/* Seção Preferências */}
      <div className="config-section">
        <h3>Preferências do Sistema</h3>
        <label>
          <input
            type="checkbox"
            checked={notificacoes}
            onChange={e => setNotificacoes(e.target.checked)}
          />
          Receber notificações
        </label>
        <label>
          <input
            type="checkbox"
            checked={relatoriosAuto}
            onChange={e => setRelatoriosAuto(e.target.checked)}
          />
          Habilitar relatórios automáticos
        </label>
      </div>

    </div>
  );
}
