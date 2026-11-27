import { useState } from "react";
import { obterContas } from "../dados/usuarios";    
import { SidebarForum } from "../componentes/sidebar";

export function PaginaPerfil({ onBack, currentUser, onUpdateUser }) {
    const chavePerfil = `perfilUsuario_${currentUser.id}`;

    const dadosIniciais = {
        nome: currentUser.nome,
        email: currentUser.email,
        anonimo: currentUser.anonimo ?? false,
    };

    const [dados, setDados] = useState(() => {
        const salvo = localStorage.getItem(chavePerfil);

        return salvo ? JSON.parse(salvo) : dadosIniciais;
    });

    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");

    const handleChange = (campo, valor) => {
        setDados((prev) => ({
        ...prev,
        [campo]: valor,
        }));
    };

    const handleConfirmar = (e) => {
        e.preventDefault();

        if (!dados.nome.trim() || !dados.email.trim()) {
            alert("Preencha o nome e o email.");
            return;
        }

        const emailNormalizado = dados.email.trim().toLowerCase();

        const emailEmUso = obterContas().some(
            (conta) =>
                conta.id !== currentUser.id &&
                conta.email.toLowerCase() === emailNormalizado
        );

        if (emailEmUso) {
            alert("Este email já está sendo utilizado por outra conta.");
            return;
        }

        if (senha && senha !== confirmarSenha) {
            alert("As senhas não coincidem.");
            return;
        }

        const dadosAtualizados = {
            ...dados,
            nome: dados.nome.trim(),
            email: emailNormalizado,
        };

        localStorage.setItem(
            chavePerfil,
            JSON.stringify(dadosAtualizados)
        );

        onUpdateUser(
            {
                ...currentUser,
                nome: dadosAtualizados.nome,
                email: dadosAtualizados.email,
                anonimo: dadosAtualizados.anonimo,
            },
            senha || null
        );

        setDados(dadosAtualizados);
        setSenha("");
        setConfirmarSenha("");

        alert("Alterações salvas!");
    };

    const handleDescartar = () => {
        const salvo = localStorage.getItem(chavePerfil);

        setDados(salvo ? JSON.parse(salvo) : dadosIniciais);
        setSenha("");
        setConfirmarSenha("");
    };

return (
    <main className="flex h-dvh w-full overflow-hidden bg-[#F2F5F9] text-[#183247]">

        {/* Barra lateral - mantida */}
        <SidebarForum
            onBack={onBack}
            onOpenProfile={() => {}}
            activePage="profile"
        />

        {/* Conteúdo do perfil */}
        <section className="min-w-0 flex-1 overflow-y-auto px-6 py-10 md:px-10">

            <div className="mx-auto flex w-full max-w-3xl flex-col gap-7">

                {/* Cabeçalho */}
                <div>
                    <span className="text-sm font-semibold uppercase tracking-wider text-[#2672B8]">
                        Minha conta
                    </span>

                    <h1 className="mt-1 text-3xl font-bold text-[#073B70]">
                        Perfil do usuário
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Gerencie suas informações pessoais e preferências da conta.
                    </p>
                </div>

                {/* Cartão do perfil */}
                <form
                    onSubmit={handleConfirmar}
                    className="overflow-hidden rounded-2xl border border-[#DCE5EE] bg-white shadow-sm"
                >

                    {/* Faixa superior */}
                    <div className="h-3 bg-[#073B70]" />

                    <div className="p-6 md:p-9">

                        {/* Foto de perfil */}
                        <div className="mb-8 flex flex-col items-center gap-3">
                            <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-[#E4EDF6] bg-[#F2F6FA] text-[#073B70] shadow-sm">
                                <svg
                                    viewBox="0 0 100 100"
                                    className="h-20 w-20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                >
                                    <circle cx="50" cy="32" r="17" />
                                    <path d="M16 88 C16 64 31 50 50 50 C69 50 84 64 84 88" />
                                </svg>
                            </div>

                            <div className="text-center">
                                <h2 className="text-lg font-bold text-[#073B70]">
                                    {dados.nome || "Seu nome"}
                                </h2>

                                <p className="text-sm text-gray-500">
                                    Informações da sua conta
                                </p>
                            </div>
                        </div>

                        {/* Informações pessoais */}
                        <div className="mb-8">
                            <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-3">
                                <span className="h-5 w-1 rounded-full bg-[#2672B8]" />
                                <h3 className="font-semibold text-[#073B70]">
                                    Dados pessoais
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-gray-700">
                                        Nome
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Digite seu nome"
                                        value={dados.nome}
                                        onChange={(e) => handleChange("nome", e.target.value)}
                                        className="h-11 rounded-lg border border-gray-300 bg-[#FAFCFE] px-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-[#2672B8] focus:bg-white focus:ring-2 focus:ring-[#2672B8]/15"
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-gray-700">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        placeholder="Digite seu email"
                                        value={dados.email}
                                        onChange={(e) => handleChange("email", e.target.value)}
                                        className="h-11 rounded-lg border border-gray-300 bg-[#FAFCFE] px-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-[#2672B8] focus:bg-white focus:ring-2 focus:ring-[#2672B8]/15"
                                    />
                                </div>

                            </div>
                        </div>

                        {/* Segurança */}
                        <div className="mb-8">
                            <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-3">
                                <span className="h-5 w-1 rounded-full bg-[#2672B8]" />
                                <h3 className="font-semibold text-[#073B70]">
                                    Segurança
                                </h3>
                            </div>

                            <p className="mb-4 text-xs text-gray-500">
                                Preencha os campos abaixo somente se desejar alterar sua senha.
                            </p>

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-gray-700">
                                        Nova senha
                                    </label>

                                    <input
                                        type="password"
                                        placeholder="Digite a nova senha"
                                        value={senha}
                                        onChange={(e) => setSenha(e.target.value)}
                                        className="h-11 rounded-lg border border-gray-300 bg-[#FAFCFE] px-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-[#2672B8] focus:bg-white focus:ring-2 focus:ring-[#2672B8]/15"
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-gray-700">
                                        Confirmar nova senha
                                    </label>

                                    <input
                                        type="password"
                                        placeholder="Repita a nova senha"
                                        value={confirmarSenha}
                                        onChange={(e) => setConfirmarSenha(e.target.value)}
                                        className="h-11 rounded-lg border border-gray-300 bg-[#FAFCFE] px-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-[#2672B8] focus:bg-white focus:ring-2 focus:ring-[#2672B8]/15"
                                    />
                                </div>

                            </div>
                        </div>

                        {/* Preferências */}
                        <div className="mb-8">
                            <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-3">
                                <span className="h-5 w-1 rounded-full bg-[#2672B8]" />
                                <h3 className="font-semibold text-[#073B70]">
                                    Preferências
                                </h3>
                            </div>

                            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-200 bg-[#FAFCFE] p-4 transition hover:border-[#9BBBD8] hover:bg-[#F4F8FC]">
                                <input
                                    type="checkbox"
                                    checked={dados.anonimo}
                                    onChange={(e) => handleChange("anonimo", e.target.checked)}
                                    className="mt-0.5 h-5 w-5 cursor-pointer accent-[#073B70]"
                                />

                                <div>
                                    <span className="block text-sm font-semibold text-[#183247]">
                                        Modo anônimo
                                    </span>

                                    <span className="mt-1 block text-xs leading-relaxed text-gray-500">
                                        Permite ocultar sua identificação pública nas publicações e comentários.
                                    </span>
                                </div>
                            </label>
                        </div>

                        {/* Botões */}
                        <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-6 sm:flex-row">

                            <button
                                type="button"
                                onClick={handleDescartar}
                                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:border-gray-400 hover:bg-gray-50"
                            >
                                Descartar
                            </button>

                            <button
                                type="submit"
                                className="rounded-lg bg-[#073B70] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#052C54] hover:shadow-md active:scale-[0.98]"
                            >
                                Confirmar mudanças
                            </button>

                        </div>

                    </div>
                </form>

                <p className="text-center text-xs text-gray-400">
                    Aplicativo Inatel • Configurações da conta
                </p>

            </div>
        </section>
    </main>
    );
}