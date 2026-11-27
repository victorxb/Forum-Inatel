import { useState } from "react";
import {
  usuarios,
  obterContas,
  salvarContas,
} from "../dados/usuarios";

export function PaginaLogin({ onLogin }) {
  const [modo, setModo] = useState("login");

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [usuario, setUsuario] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailNormalizado = email.trim().toLowerCase();

    if (!emailNormalizado || !senha.trim()) {
      alert("Preencha todos os campos.");
      return;
    }

    const contas = obterContas();

    if (modo === "login") {
        const conta = [
            ...Object.values(usuarios),
            ...contas,
        ].find(
            (item) =>
                item.email.toLowerCase() === emailNormalizado &&
                item.senha === senha
        );

        if (!conta) {
            alert("Email ou senha incorretos.");
            return;
        }

        const { senha: senhaSalva, ...usuarioLogado } = conta;

        onLogin(usuarioLogado);
        return;
    }

    if (!usuario.trim()) {
      alert("Informe seu nome de usuário.");
      return;
    }

    const emailJaExiste =
      contas.some((item) => item.email.toLowerCase() === emailNormalizado) ||
      Object.values(usuarios).some(
        (item) => item.email.toLowerCase() === emailNormalizado
      );

    if (emailJaExiste) {
      alert("Este email já está cadastrado.");
      return;
    }

    if (senha.length < 4) {
      alert("A senha deve ter pelo menos 4 caracteres.");
      return;
    }

    const todosIDs = [
      ...Object.keys(usuarios).map(Number),
      ...contas.map((item) => Number(item.id)),
    ];

    const novoUsuario = {
      id: Math.max(0, ...todosIDs) + 1,
      nome: usuario.trim(),
      email: emailNormalizado,
      senha,
      tipo: "aluno",
      aluno: true,
      anonimo: false,
    };

    salvarContas([...contas, novoUsuario]);

    const { senha: senhaSalva, ...usuarioLogado } = novoUsuario;

    alert("Cadastro realizado com sucesso!");

    onLogin(usuarioLogado);
  };

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#F2F5F9] px-4 py-8">
      <div className="w-full max-w-md overflow-hidden rounded-lg bg-white shadow-lg">

        <div className="bg-[#527BCB] px-6 py-5 text-center">
          <p className="mt-1 text-sm text-white/90">
            Fórum Inatel
          </p>
        </div>

        <div className="px-7 py-8">

          <div className="mb-7 flex justify-center">
            <img
              src="/logo-inatel.png"
              alt="Inatel"
              className="h-auto w-full max-w-[170px] object-contain"
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {modo === "cadastro" && (
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Usuário
                </label>

                <input
                  type="text"
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                  placeholder="Digite seu nome de usuário"
                  className="h-11 w-full rounded-md border border-gray-300 px-3 text-sm outline-none transition focus:border-[#527BCB] focus:ring-2 focus:ring-[#527BCB]/20"
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Digite seu email institucional"
                className="h-11 w-full rounded-md border border-gray-300 px-3 text-sm outline-none transition focus:border-[#527BCB] focus:ring-2 focus:ring-[#527BCB]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Senha
              </label>

              <input
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Digite sua senha"
                className="h-11 w-full rounded-md border border-gray-300 px-3 text-sm outline-none transition focus:border-[#527BCB] focus:ring-2 focus:ring-[#527BCB]/20"
              />
            </div>

            <button
              type="submit"
              className="h-11 w-full rounded-md bg-[#527BCB] text-sm font-semibold text-white transition hover:bg-[#4169B1] active:scale-[0.99]"
            >
              {modo === "login" ? "Entrar" : "Cadastrar"}
            </button>
          </form>

          <div className="mt-6 border-t border-gray-200 pt-5 text-center">
            <p className="text-sm text-gray-500">
              {modo === "login"
                ? "Ainda não possui acesso ao fórum?"
                : "Já possui acesso ao fórum?"}
            </p>

            <button
              type="button"
              onClick={() => {
                setModo(modo === "login" ? "cadastro" : "login");
                setSenha("");
              }}
              className="mt-2 text-sm font-semibold text-[#527BCB] hover:underline"
            >
              {modo === "login" ? "Primeiro acesso" : "Fazer login"}
            </button>
          </div>
        </div>

        <div className="border-t border-gray-100 bg-gray-50 px-6 py-4 text-center">
          <p className="text-xs text-gray-400">
            Fórum Inatel • Protótipo acadêmico
          </p>
        </div>
      </div>
    </main>
  );
}