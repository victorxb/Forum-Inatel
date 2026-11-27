import { useEffect, useState } from "react";
import { getNomePublicoAtual } from "../dados/usuarios";
import { converterImagemParaDataURL } from "../dados/imagens";

export function PaginaPostagem({
    post,
    allTags = [],
    onBack,
    onUpdatePost,
    currentUser
}) {
    const messages = Array.isArray(post.comments)
        ? post.comments
        : [];

    const [newMessage, setNewMessage] = useState("");
    const [newImage, setNewImage] = useState(null);
    const [postImageUrl, setPostImageUrl] = useState(null);
    const [editingMessage, setEditingMessage] = useState(null);
    const [editText, setEditText] = useState("");
    const [contextMenu, setContextMenu] = useState(null);

    useEffect(() => {
        setContextMenu(null);
        setEditingMessage(null);
        setEditText("");
    }, [post.id]);

    const handleEditMessage = (message) => {
    setEditingMessage(message.id);
    setEditText(message.texto);
    };

    // Salvar edição
    const handleSaveEdit = (e) => {
        e.preventDefault();

        if (!editText.trim()) return;

        const updatedComments = messages.map((message) =>
            message.id === editingMessage
                ? { ...message, texto: editText.trim() }
                : message
        );

        onUpdatePost({
            ...post,
            comments: updatedComments,
            ultimaAtividade: Date.now(),
        });

        setEditingMessage(null);
        setEditText("");
    };

    // Cancelar edição
    const handleCancelEdit = () => {
        setEditingMessage(null);
        setEditText("");
    };

    // Excluir mensagem
    const handleDeleteMessage = (messageID) => {
        const updatedComments = messages.filter(
            (message) => message.id !== messageID
        );

        onUpdatePost({
            ...post,
            comments: updatedComments,
            ultimaAtividade: Date.now(),
        });

        if (editingMessage === messageID) {
            handleCancelEdit();
        }
    };

    useEffect(() => {
        if (!post.imagem) {
            setPostImageUrl(null);
            return;
        }

        // Imagem armazenada como string
        if (typeof post.imagem === "string") {
            setPostImageUrl(post.imagem);
            return;
        }

        // Arquivo válido
        if (post.imagem instanceof Blob) {
            const url = URL.createObjectURL(post.imagem);

            setPostImageUrl(url);

            return () => URL.revokeObjectURL(url);
        }

        // Imagem inválida ou não recuperável
        setPostImageUrl(null);
    }, [post.imagem]);

    // Enviar mensagem
    const handleSendMessage = async (e) => {
        e.preventDefault();

        if (!newMessage.trim() && !newImage) return;

        try {
            const today = new Date();

            const date = today.toLocaleDateString("pt-BR");
            const time = today.toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
            });

            const imagemConvertida = await converterImagemParaDataURL(newImage);

            const message = {
                id: Date.now(),

                autorID: currentUser.id,
                autor: getNomePublicoAtual(currentUser),

                texto: newMessage.trim(),
                data: date,
                horario: time,
                imagem: imagemConvertida,
            };

            onUpdatePost({
                ...post,
                comments: [...messages, message],
                ultimaAtividade: Date.now(),
            });

            setNewMessage("");
            setNewImage(null);

        } catch (erro) {
            console.error("Erro ao salvar imagem do comentário:", erro);
            alert("Não foi possível carregar a imagem.");
        }
    };

    return (
        <aside className="flex h-full min-h-0 w-full flex-col overflow-hidden rounded-l-xl border-l border-[#DCE5EE] bg-white text-[#183247] shadow-sm">

            {/* Cabeçalho da postagem */}
            <header className="shrink-0 border-b border-[#DCE5EE] bg-[#F7FAFD] p-5">

                <button
                    onClick={onBack}
                    className="mb-4 flex items-center gap-2 text-sm font-medium text-[#52718A] transition hover:text-[#073B70]"
                >
                    ← Voltar
                </button>

                <h1 className="text-xl font-bold leading-snug text-[#073B70]">
                    {post.titulo}
                </h1>

                {/* Tags */}
                <div className="mt-2 flex flex-wrap gap-1">
                    {post.tags?.map((tagID) => {
                        const tag = allTags.find(
                            (item) => item.TagID === tagID
                        );

                        if (!tag) return null;

                        return (
                            <span
                                key={tag.TagID}
                                className="rounded-full border border-[#D5E5F2] bg-[#EAF2F8] px-3 py-1 text-xs font-medium text-[#245B88]"
                            >
                                {tag.TagDesc}
                            </span>
                        );
                    })}
                </div>

            </header>

            {/* Área de mensagens */}
            <section className="min-h-0 flex-1 overflow-y-auto bg-white">

                {/* Descrição original */}
                <article className="border-b border-[#E5EBF1] bg-white p-5">

                    <div className="mb-3 flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF2F8] text-sm font-bold text-[#073B70]">
                            {post.autor?.charAt(0)?.toUpperCase() ?? "U"}
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-[#073B70]">
                                {post.autor ?? `Usuário ${post.autorID ?? ""}`}
                            </p>

                            <p className="text-xs text-gray-400">
                                {post.dataCria}
                            </p>
                        </div>
                    </div>

                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#40576B]">
                        {post.desc}
                    </p>

                    {postImageUrl && (
                        <img
                            src={postImageUrl}
                            alt="Imagem anexada à postagem"
                            className="mt-4 max-h-[400px] max-w-full rounded-xl border border-[#E5EBF1] object-contain"
                        />
                    )}

                </article>

                {/* Divisor de data */}
                <div className="flex items-center gap-3 px-4 py-4">
                    <div className="h-px flex-1 bg-[#E5EBF1]" />
                    <span className="text-xs font-medium text-gray-400">
                        {post.dataCria}
                    </span>
                    <div className="h-px flex-1 bg-[#E5EBF1]" />
                </div>

                {/* Respostas */}
                <div className="flex flex-col gap-3 px-4 pb-5">

                    {messages.map((message) => (
                        <article
                            key={message.id}
                            onContextMenu={(e) => {
                                if (Number(message.autorID) !== Number(currentUser.id)) return;

                                e.preventDefault();

                                setContextMenu({
                                    id: message.id,
                                    x: e.clientX,
                                    y: e.clientY,
                                });
                            }}
                            className="relative rounded-xl border border-[#EDF1F5] bg-white p-3 transition hover:border-[#D5E0EA] hover:bg-[#FAFCFE]"
                        >

                            <div className="mb-1 flex items-center gap-2">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF2F8] text-xs font-bold text-[#073B70]">
                                    {message.autor?.charAt(0) ?? "U"}
                                </div>

                                <span className="text-sm font-semibold text-[#183247]">
                                    {message.autor ?? "Usuário"}
                                </span>

                                {message.autorID === post.autorID && (
                                    <span className="rounded-full border border-[#BBD4E9] bg-[#EAF2F8] px-2 py-0.5 text-[10px] font-semibold text-[#245B88]">
                                        Autor
                                    </span>
                                )}

                                <span className="text-xs text-gray-400">
                                    {message.data}
                                    {message.horario && ` ${message.horario}`}
                                </span>
                            </div>

                            {/* Edição da mensagem */}
                            {editingMessage === message.id ? (
                                <form
                                    onSubmit={handleSaveEdit}
                                    className="ml-11 flex flex-col gap-2"
                                >
                                    <textarea
                                        value={editText}
                                        onChange={(e) => setEditText(e.target.value)}
                                        className="w-full resize-y rounded-lg border border-[#D5E0EA] bg-[#FAFCFE] p-3 text-sm text-[#183247] outline-none focus:border-[#2672B8] focus:ring-2 focus:ring-[#2672B8]/15"
                                        rows={3}
                                        autoFocus
                                    />

                                    <div className="flex gap-2">
                                        <button
                                            type="submit"
                                            disabled={!editText.trim()}
                                            className="text-xs font-semibold text-[#2672B8] transition hover:text-[#073B70]"
                                        >
                                            Salvar
                                        </button>

                                        <button
                                            type="button"
                                            onClick={handleCancelEdit}
                                            className="text-xs text-gray-400 transition hover:text-[#073B70]"
                                        >
                                            Cancelar
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <>
                                    {message.texto && (
                                        <p className="ml-11 whitespace-pre-wrap text-sm leading-relaxed text-[#40576B]">
                                            {message.texto}
                                        </p>
                                    )}

                                    {message.imagem && (
                                        <img
                                            src={message.imagem}
                                            alt="Imagem enviada na mensagem"
                                            className="ml-11 mt-3 max-h-[350px] max-w-[80%] rounded-lg border border-[#E5EBF1] object-contain"
                                        />
                                    )}
                                </>
                            )}

                        </article>
                    ))}

                    {messages.length === 0 && (
                        <p className="py-8 text-center text-sm text-gray-400">
                            Nenhuma resposta ainda. Seja o primeiro a responder!
                        </p>
                    )}

                </div>

                {/* Menu de contexto */}
                {contextMenu && (
                    <>
                        <div
                            className="fixed inset-0 z-40"
                            onClick={() => setContextMenu(null)}
                            onContextMenu={(e) => {
                                e.preventDefault();
                                setContextMenu(null);
                            }}
                        />

                        <div
                            className="fixed z-50 min-w-32 overflow-hidden rounded-lg border border-[#D5E0EA] bg-white py-1 text-[#183247] shadow-xl"
                            style={{
                                left: contextMenu.x,
                                top: contextMenu.y,
                            }}
                        >
                            <button
                                onClick={() => {
                                    const message = messages.find(
                                        (item) => item.id === contextMenu.id
                                    );

                                    if (message) handleEditMessage(message);

                                    setContextMenu(null);
                                }}
                                className="w-full px-3 py-2 text-left text-sm transition hover:bg-[#F2F6FA]"
                            >
                                Editar
                            </button>

                            <button
                                onClick={() => {
                                    handleDeleteMessage(contextMenu.id);
                                    setContextMenu(null);
                                }}
                                className="w-full px-3 py-2 text-left text-sm text-red-600 transition hover:bg-red-50"
                            >
                                Excluir
                            </button>
                        </div>
                    </>
                )}

            </section>

            {/* Campo de envio fixado embaixo */}
            <form
                onSubmit={handleSendMessage}
                className="shrink-0 border-t border-[#DCE5EE] bg-[#F7FAFD] p-3"
            >

                {newImage && (
                    <div className="mb-2 flex items-center justify-between rounded-lg border border-[#DCE5EE] bg-white px-3 py-2 text-xs text-[#496174]">
                        <span className="truncate">{newImage.name}</span>

                        <button
                            type="button"
                            onClick={() => setNewImage(null)}
                            className="ml-2 text-gray-400 transition hover:text-red-600"
                        >
                            ✕
                        </button>
                    </div>
                )}

                <div className="flex items-center gap-2 rounded-xl border border-[#D5E0EA] bg-white px-3 shadow-sm transition focus-within:border-[#2672B8] focus-within:ring-2 focus-within:ring-[#2672B8]/15">

                    {/* Anexar imagem */}
                    <label
                        title="Anexar imagem"
                        className="cursor-pointer text-xl font-medium text-[#7892A8] transition hover:text-[#073B70]"
                    >
                        +

                        <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) =>
                                setNewImage(e.target.files?.[0] || null)
                            }
                        />
                    </label>

                    {/* Texto */}
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder={`Envie uma mensagem em "${post.titulo}"`}
                        className="min-w-0 flex-1 bg-transparent py-4 text-sm text-[#183247] outline-none placeholder:text-gray-400"
                    />

                    {/* Enviar */}
                    <button
                        type="submit"
                        disabled={!newMessage.trim() && !newImage}
                        className="rounded-lg bg-[#073B70] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#052C54] disabled:cursor-not-allowed disabled:opacity-30"
                    >
                        Enviar
                    </button>

                </div>

            </form>

        </aside>
    );
}