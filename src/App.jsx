import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Forum from "./paginas/Forum.jsx";
import { PaginaLogin } from "./paginas/CadastroLogin.jsx";

import "./index.css";

const CHAVE_SESSAO = "sessaoForum";

const App = () => {
  const [sessao, setSessao] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CHAVE_SESSAO));
    } catch {
      return null;
    }
  });

  const handleLogin = (usuario) => {
    localStorage.setItem(CHAVE_SESSAO, JSON.stringify(usuario));
    setSessao(usuario);
  };

  const handleLogout = () => {
    localStorage.removeItem(CHAVE_SESSAO);
    setSessao(null);
  };

  const handleUpdateUser = (usuarioAtualizado, novaSenha) => {
    const contas = JSON.parse(localStorage.getItem("contasForum")) || [];

    const novasContas = contas.map((conta) =>
      conta.id === usuarioAtualizado.id
        ? {
            ...conta,
            nome: usuarioAtualizado.nome,
            email: usuarioAtualizado.email,
            anonimo: usuarioAtualizado.anonimo,
            ...(novaSenha ? { senha: novaSenha } : {}),
          }
        : conta
    );

    localStorage.setItem("contasForum", JSON.stringify(novasContas));

    localStorage.setItem(
      CHAVE_SESSAO,
      JSON.stringify(usuarioAtualizado)
    );

    setSessao(usuarioAtualizado);
  };

  return (
    <Routes>
      <Route
        path="/Login"
        element={
          sessao ? (
            <Navigate to="/" replace />
          ) : (
            <PaginaLogin onLogin={handleLogin} />
          )
        }
      />
      <Route
        path="/"
        element={
          sessao ? (
            <Forum
              currentUser={sessao}
              onLogout={handleLogout}
              onUpdateUser={handleUpdateUser}
            />
          ) : (
            <Navigate to="/Login" replace />
          )
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;