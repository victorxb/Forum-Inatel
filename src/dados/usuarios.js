export const usuarios = {
  1: {
    id: 1,
    nome: "Administrador",
    email: "admin@forum.local",
    senha: "1234",
    tipo: "administrador",
    aluno: false,
  },

  2: {
    id: 2,
    nome: "Aluno exemplo",
    email: "aluno@forum.local",
    tipo: "aluno",
    aluno: true,
  },

  3: {
    id: 3,
    nome: "Outro aluno",
    email: "outro@forum.local",
    tipo: "aluno",
    aluno: true,
  },
};

export const CHAVE_CONTAS = "contasForum";

export function obterContas() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_CONTAS)) || [];
  } catch {
    return [];
  }
}

export function salvarContas(contas) {
  localStorage.setItem(CHAVE_CONTAS, JSON.stringify(contas));
}

export function getNomePublicoAtual(user) {
  if (!user) return "Usuário";

  const salvo = localStorage.getItem(`perfilUsuario_${user.id}`);
  const perfil = salvo ? JSON.parse(salvo) : {};

  if (perfil.anonimo ?? user.anonimo) return "Anônimo";

  return perfil.nome?.trim() || user.nome;
}