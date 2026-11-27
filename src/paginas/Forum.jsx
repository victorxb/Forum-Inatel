import { useState, useEffect } from "react";
import { usuarios, getNomePublicoAtual } from "../dados/usuarios";
import { PostagemCard } from "../componentes/cards";
import { PaginaPostagem } from "./Postagens";
import { PaginaPerfil } from "./Perfil";
import { SidebarForum } from "../componentes/sidebar";
import { converterImagemParaDataURL } from "../dados/imagens";
import { carregarPosts, salvarPosts } from "../dados/armazenamento";
import { createPortal } from "react-dom";

{/*const navigate = useNavigate(); */}
function Icon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const icons = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21c0-4 3-7 7-7s7 3 7 7" />
      </>
    ),
    message: (
      <>
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
      </>
    ),
    pin: (
      <>
        <path d="m16 3 5 5-4 1-4 4-1 5-2-2-5 5" />
        <path d="m8 8 8 8" />
      </>
    ),
    chevron: <path d="m6 9 6 6 6-6" />,
    sort: (
      <>
        <path d="M8 3v18" />
        <path d="m4 7 4-4 4 4" />
        <path d="m20 17-4 4-4-4" />
        <path d="M16 3v18" />
      </>
    ),
    image: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
        </>
    ),
    home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />,
    graduation: (
        <>
            <path d="m2 10 10-6 10 6-10 6z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
            <path d="M22 10v6" />
        </>
    ),

    book: (
        <>
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </>
    ),

    calendar: (
        <>
            <rect x="3" y="4" width="18" height="17" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
        </>
    ),

    wallet: (
        <>
            <rect x="2" y="5" width="20" height="16" rx="2" />
            <path d="M2 9h20M16 15h.01" />
        </>
    ),

    mail: (
        <>
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m2 7 10 7 10-7" />
        </>
    ),

    settings: (
        <>
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 2.9-.2-.1a1.7 1.7 0 0 0-1.9.3l-.1.1h-3.4l-.1-.2a1.7 1.7 0 0 0-1.6-1.1 1.7 1.7 0 0 0-1.6 1.1l-.1.2H5.7L4 17.3l.1-.1a1.7 1.7 0 0 0 .3-1.9l-.1-.2v-3.4l.2-.1a1.7 1.7 0 0 0 1.1-1.6 1.7 1.7 0 0 0-1.1-1.6l-.2-.1V5.7l2.9-1.7.1.1a1.7 1.7 0 0 0 1.9.3l.2-.1h3.4l.1.2a1.7 1.7 0 0 0 1.6 1.1 1.7 1.7 0 0 0 1.6-1.1l.1-.2h3.4l1.7 2.9-.1.1a1.7 1.7 0 0 0-.3 1.9l.1.2v3.4z" />
        </>
    ),
  };

  return <svg {...common}>{icons[name]}</svg>;
}

function parseDate(date) {
  if (!date) return 0;

  const [day, month, year] = date.split("/");
  return new Date(year, month - 1, day).getTime();
}

function getCurrentDate() {
    const today = new Date();

    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = today.getFullYear();

    return `${day}/${month}/${year}`;
}

const initialPosts = [
    {
        id: 1,
        titulo: "Renovação de matrícula",
        desc: "Não estou conseguindo renovar minha matrícula e não sei o que poderia ser. Alguém já passou por isso?",
        autorID: usuarios[2].id,
        autor: usuarios[2].nome,
        dataCria: "06/10/2023",
        comments: [
            {
                id: 1,
                autorID: usuarios[2].id,
                autor: usuarios[2].nome,
                texto: "Deixa pra lá, já descobri XD",
                data: "06/10/2023",
                horario: "14:30",
            },
            {
                id: 2,
                autorID: usuarios[1].id,
                autor: usuarios[1].nome,
                texto: "Que bom que conseguiu resolver!",
                data: "06/10/2023",
                horario: "15:10",
            },
        ],
        tags: [1, 3],
        status: 1,
        fixado: true,
    },
    {
        id: 2,
        titulo: "Como solicitar a bolsa de estudos?",
        desc: "Gostaria de saber quais são os requisitos para solicitar uma bolsa e onde devo realizar o pedido.",
        autorID: usuarios[2].id,
        autor: usuarios[2].nome,
        dataCria: "12/10/2023",
        comments: [
            {
                id: 3,
                autorID: usuarios[1].id,
                autor: usuarios[1].nome,
                texto: "Você pode procurar o setor responsável pelo atendimento financeiro para receber as orientações.",
                data: "12/10/2023",
                horario: "09:15",
            },
            {
                id: 4,
                autorID: usuarios[2].id,
                autor: usuarios[2].nome,
                texto: "Obrigado! Vou entrar em contato.",
                data: "12/10/2023",
                horario: "10:20",
            },
            {
                id: 5,
                autorID: usuarios[2].id,
                autor: usuarios[2].nome,
                texto: "Consegui as informações que precisava.",
                data: "13/10/2023",
                horario: "11:00",
            },
        ],
        tags: [3, 5, 7],
        status: 1,
        fixado: false,
    },
    {
        id: 3,
        titulo: "Problema ao acessar a biblioteca",
        desc: "Não consigo acessar o sistema da biblioteca. A página fica carregando e depois apresenta um erro.",
        autorID: usuarios[2].id,
        autor: usuarios[2].nome,
        dataCria: "15/10/2023",
        comments: [],
        tags: [2, 4],
        status: 0,
        fixado: false,
    },
    {
        id: 4,
        titulo: "Dúvida sobre documentação do estágio",
        desc: "Quais documentos preciso entregar para formalizar meu estágio? Existe algum modelo disponível?",
        autorID: usuarios[2].id,
        autor: usuarios[2].nome,
        dataCria: "18/10/2023",
        comments: [
            {
                id: 6,
                autorID: usuarios[1].id,
                autor: usuarios[1].nome,
                texto: "Normalmente são necessários o termo de compromisso e o plano de atividades. Confira as orientações do setor responsável.",
                data: "18/10/2023",
                horario: "13:40",
            },
        ],
        tags: [9, 10],
        status: 0,
        fixado: false,
    },
    {
        id: 5,
        titulo: "Eventos e atividades no campus",
        desc: "Onde posso acompanhar a programação dos próximos eventos e atividades que acontecem no Inatel?",
        autorID: usuarios[2].id,
        autor: usuarios[2].nome,
        dataCria: "20/10/2023",
        comments: [
            {
                id: 7,
                autorID: usuarios[2].id,
                autor: usuarios[2].nome,
                texto: "Também gostaria de saber!",
                data: "20/10/2023",
                horario: "08:30",
            },
            {
                id: 8,
                autorID: usuarios[1].id,
                autor: usuarios[1].nome,
                texto: "Vale acompanhar os canais oficiais de comunicação da instituição.",
                data: "20/10/2023",
                horario: "09:45",
            },
        ],
        tags: [6, 11],
        status: 1,
        fixado: false,
    },
    {
        id: 6,
        titulo: "Dificuldade com o pagamento da mensalidade",
        desc: "Estou tentando acessar o boleto da mensalidade, mas não encontro a opção no sistema. Alguém sabe como resolver?",
        autorID: usuarios[2].id,
        autor: usuarios[2].nome,
        dataCria: "23/10/2023",
        comments: [],
        tags: [4, 7],
        status: 0,
        fixado: false,
    },
];

const initialTags = [
    { TagID: 1, TagDesc: "Matricula" },
    { TagID: 2, TagDesc: "Biblioteca" },
    { TagID: 3, TagDesc: "Bolsa" },
    { TagID: 4, TagDesc: "Problema" },
    { TagID: 5, TagDesc: "Duvida" },
    { TagID: 6, TagDesc: "Eventos" },
    { TagID: 7, TagDesc: "Financeiro" },
    { TagID: 8, TagDesc: "Moradia" },
    { TagID: 9, TagDesc: "Estagio" },
    { TagID: 10, TagDesc: "Documentacao" },
    { TagID: 11, TagDesc: "Inatel" }
];

const popularTagsIDs = [1, 2, 3, 4, 5, 6, 7];

export default function Forum({ currentUser, onLogout, onUpdateUser }) {
    const currentUserID = currentUser.id;
    const [Posts, setposts] = useState(initialPosts);
    const [postsCarregados, setPostsCarregados] = useState(false);

    // Carrega as postagens do IndexedDB
    useEffect(() => {
        let ativo = true;

        async function carregar() {
            try {
                const postsSalvos = await carregarPosts(initialPosts);

                if (ativo) {
                    setposts(postsSalvos);
                }
            } catch (erro) {
                console.error("Erro ao carregar postagens:", erro);
                alert("Não foi possível carregar as postagens salvas.");
            } finally {
                if (ativo) {
                    setPostsCarregados(true);
                }
            }
        }

        carregar();

        return () => {
            ativo = false;
        };
    }, []);

    // Salva as postagens no IndexedDB
    useEffect(() => {
        if (!postsCarregados) return;

        salvarPosts(Posts).catch((erro) => {
            console.error("Erro ao salvar postagens:", erro);
            alert("Não foi possível salvar as alterações das postagens.");
        });
    }, [Posts, postsCarregados]);
    const [search, setSearch] = useState("");
    const [activeTag,setActiveTag] = useState([]);
    const [showTags, setShowTags] = useState(false);
    const [tagsMenuPosition, setTagsMenuPosition] = useState({
        top: 0,
        left: 0,
    });

    const [orderBy, setOrderBy] = useState("activity");
    const [viewMode, setViewMode] = useState(() => {
        return localStorage.getItem("viewMode") || "list";
    });

    const handleViewMode = (mode) => {
        setViewMode(mode);
        localStorage.setItem("viewMode", mode);
    };

    const [showSort, setShowSort] = useState(false);
    const [tagMatch, setTagMatch] = useState("partial");
    const [statusFilter, setStatusFilter] = useState("unresolved");

    const [isCreating, setIsCreating] = useState(false);

    const [newTitle, setNewTitle] = useState("");
    const [newDesc, setNewDesc] = useState("");
    const [newPostTags, setNewPostTags] = useState([]);
    const [newImage, setNewImage] = useState(null);

    const [selectedPost, setSelectedPost] = useState(null);

    const [showProfile, setShowProfile] = useState(false);

    const [allTags, setAllTags] = useState(() => {
        try {
            const salvo = localStorage.getItem("forumTags");
            return salvo ? JSON.parse(salvo) : initialTags;
        } catch {
            return initialTags;
        }
    });

    useEffect(() => {
        localStorage.setItem("forumTags", JSON.stringify(allTags));
    }, [allTags]);
    const [showTagManager, setShowTagManager] = useState(false);
    const [newTagName, setNewTagName] = useState("");
    const [postContextMenu, setPostContextMenu] = useState(null);

    const isAdmin = currentUser.tipo === "administrador";
    const canManagePost = (post) => {
        return isAdmin || post.autorID === currentUserID;
    };

    const [editingPost, setEditingPost] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editPostTags, setEditPostTags] = useState([]);

    const handleCancelEdit = () => {
        setEditingPost(null);
        setEditTitle("");
        setEditPostTags([]);
    };

    const handleStartEdit = (post) => {
        if (!canManagePost(post)) return;

        setEditingPost(post);
        setEditTitle(post.titulo);
        setEditPostTags([...post.tags]);
        setPostContextMenu(null);
    };

    const handleEditPost = () => {
        if (!editingPost || !canManagePost(editingPost)) return;

        if (!editTitle.trim()) {
            alert("O título não pode ficar vazio.");
            return;
        }

        setposts(prev =>
            prev.map(post =>
                post.id === editingPost.id
                    ? {
                        ...post,
                        titulo: editTitle.trim(),
                        tags: editPostTags,
                    }
                    : post
            )
        );

        handleCancelEdit();
    };
    const handlePostContextMenu = (e, post) => {
        const podeGerenciar =
            isAdmin || Number(post.autorID) === Number(currentUserID);

        if (!podeGerenciar) {
            setPostContextMenu(null);
            return;
        }

        setPostContextMenu({
            postID: post.id,
            x: e.clientX,
            y: e.clientY,
        });
    };

    const handleEditTagChange = (tagID) => {
        setEditPostTags(prev =>
            prev.includes(tagID)
                ? prev.filter(id => id !== tagID)
                : [...prev, tagID]
        );
    };

    const handleToggleStatus = (postID) => {
        const post = Posts.find(item => item.id === postID);

        if (!post || !canManagePost(post)) return;

        const isResolved = post.resolvida ?? post.status === 1;
        const novoStatus = !isResolved;

        setposts(prev =>
            prev.map(item =>
                item.id === postID
                    ? {
                        ...item,
                        status: novoStatus ? 1 : 0,
                        resolvida: novoStatus,
                        ultimaAtividade: Date.now(),
                    }
                    : item
            )
        );

        setPostContextMenu(null);
    };

    // Selecionar tags da nova postagem
    const handleNewTag = (TagID) => {
        setNewPostTags((prev) =>
            prev.includes(TagID)
                ? prev.filter((item) => item !== TagID)
                : [...prev, TagID]
        );
    };

    const popularTags = allTags.filter(
        (tag) => popularTagsIDs.includes(tag.TagID)
    );

    // Criar postagem
        const handleCreatePost = async (e) => {
            e.preventDefault();

            if (!newTitle.trim() || !newDesc.trim()) return;

            try {
                const today = getCurrentDate();

                // Converte a imagem antes de salvar
                const imagemConvertida = await converterImagemParaDataURL(newImage);

                const newPost = {
                    id: Math.max(0, ...Posts.map((post) => post.id)) + 1,
                    titulo: newTitle.trim(),
                    desc: newDesc.trim(),

                    autorID: currentUserID,
                    autor: getNomePublicoAtual(currentUser),

                    tags: newPostTags,
                    comments: [],
                    dataCria: today,
                    ultimaAtividade: Date.now(),
                    status: 0,
                    resolvida: false,
                    fixado: false,
                    imagem: imagemConvertida,
                };

                setposts((prev) => [newPost, ...prev]);

                setNewTitle("");
                setNewDesc("");
                setNewPostTags([]);
                setNewImage(null);

                setIsCreating(false);

            } catch (erro) {
                console.error("Erro ao salvar imagem da postagem:", erro);
                alert("Não foi possível carregar a imagem.");
            }
        };

    const handleDeletePost = (postID) => {
        const post = Posts.find(item => item.id === postID);

        if (!post || !canManagePost(post)) return;

        const confirmar = window.confirm(
            "Tem certeza que deseja excluir esta postagem?"
        );

        if (!confirmar) return;

        setposts(prev =>
            prev.filter(item => item.id !== postID)
        );

        setPostContextMenu(null);
    };

    const handleTogglePin = (postID) => {
        if (!isAdmin) return;

        setposts((prev) =>
            prev.map((post) =>
                post.id === postID
                    ? { ...post, fixado: !post.fixado }
                    : post
            )
        );
    };

    const resetSort = () => {
        setOrderBy("activity");
        setTagMatch("partial");
        setStatusFilter("unresolved");
    };

    const handleTagChange = (tag) => {
        setActiveTag((prev) =>
            prev.includes(tag)
                ? prev.filter((item) => item !== tag)
                : [...prev, tag]
        );
    };

    const filteredPosts = Posts
        .filter((post) => {
        const searchLower = search.toLowerCase().trim();

        const matchesSearch =
            post.titulo.toLowerCase().includes(searchLower) ||
            post.desc.toLowerCase().includes(searchLower);

        // Correspondência total ou parcial das tags
        const matchesTags =
            activeTag.length === 0 ||
            (tagMatch === "total"
            ? activeTag.every((tag) => post.tags.includes(tag))
            : activeTag.some((tag) => post.tags.includes(tag)));

        // Filtragem por status
        const isResolved = post.resolvida ?? post.status === 1;

        const matchesStatus =
            statusFilter === "resolved"
                ? isResolved
                : !isResolved;

        return matchesSearch && matchesTags && matchesStatus;
        })
        .sort((a, b) => {
            // Postagens fixadas sempre aparecem primeiro
            if (a.fixado !== b.fixado) {
                return Number(b.fixado) - Number(a.fixado);
            }

            // Ordenação por atividade recente
            if (orderBy === "activity") {
                return (b.ultimaAtividade || parseDate(b.dataCria)) -
                    (a.ultimaAtividade || parseDate(a.dataCria));
            }

            // Ordenação por data de criação
            return parseDate(b.dataCria) - parseDate(a.dataCria);
        });

        const atualizarPostagem = (postAtualizado) => {
        setposts(prev =>
            prev.map(post =>
                post.id === postAtualizado.id
                    ? postAtualizado
                    : post
            )
        );

        setSelectedPost(postAtualizado);
    };

        if (showProfile) {
            return (
                <PaginaPerfil
                    onBack={() => setShowProfile(false)}
                    currentUser={currentUser}
                    onUpdateUser={onUpdateUser}
                />
            );
        }

    const handleCreateTag = (e) => {
        e.preventDefault();

        const nome = newTagName.trim();

        if (!nome) return;

        const jaExiste = allTags.some(
            (tag) => tag.TagDesc.toLowerCase() === nome.toLowerCase()
        );

        if (jaExiste) {
            alert("Já existe uma tag com esse nome.");
            return;
        }

        const novaTag = {
            TagID: Math.max(0, ...allTags.map(tag => tag.TagID)) + 1,
            TagDesc: nome,
        };

        setAllTags(prev => [...prev, novaTag]);
        setNewTagName("");
    };

    const handleEditTag = (tagID) => {
        const tag = allTags.find(item => item.TagID === tagID);

        if (!tag) return;

        const novoNome = window.prompt("Novo nome da tag:", tag.TagDesc);

        if (novoNome === null) return;

        const nome = novoNome.trim();

        if (!nome) {
            alert("O nome da tag não pode ficar vazio.");
            return;
        }

        const jaExiste = allTags.some(
            item =>
                item.TagID !== tagID &&
                item.TagDesc.toLowerCase() === nome.toLowerCase()
        );

        if (jaExiste) {
            alert("Já existe uma tag com esse nome.");
            return;
        }

        setAllTags(prev =>
            prev.map(item =>
                item.TagID === tagID
                    ? { ...item, TagDesc: nome }
                    : item
            )
        );

        setPostContextMenu(null);
    };

    const handleDeleteTag = (tagID) => {
        const tag = allTags.find(item => item.TagID === tagID);

        if (!tag) return;

        const confirmar = window.confirm(
            `Deseja excluir a tag "${tag.TagDesc}"? Ela também será removida das postagens.`
        );

        if (!confirmar) return;

        setAllTags(prev =>
            prev.filter(item => item.TagID !== tagID)
        );

        // Remove a tag das postagens
        setposts(prev =>
            prev.map(post => ({
                ...post,
                tags: post.tags.filter(id => id !== tagID)
            }))
        );

        // Remove dos filtros e do formulário de criação
        setActiveTag(prev => prev.filter(id => id !== tagID));
        setNewPostTags(prev => prev.filter(id => id !== tagID));
        setEditPostTags(prev => prev.filter(id => id !== tagID));
        setPostContextMenu(null);
    };

    return (
        <main className="mx-0 flex h-dvh w-full max-w-none flex-col gap-2 overflow-hidden bg-[#F2F5F9] pr-0 text-[#183247] lg:flex-row">
        {/* Barra lateral de sistemas Inatel */}
        <SidebarForum
            onOpenProfile={() => setShowProfile(true)}
            activePage="forum"
        />
        <section className="flex min-h-0 min-w-0 flex-1 flex-col gap-4 overflow-y-auto px-5 py-6 md:px-8 lg:w-[60%] lg:flex-none lg:px-10 lg:py-8">
        {/* Barra superior */}
        {!isCreating ? (

            // Modo normal
            <header className="flex gap-1">

                <div className="flex h-10 flex-1 items-center gap-2 rounded-lg border border-[#D5E0EA] bg-white px-3 shadow-sm transition focus-within:border-[#2672B8] focus-within:ring-2 focus-within:ring-[#2672B8]/15">
                    <Icon name="search" size={16} />

                    <input
                        type="text"
                        placeholder="Pesquisar..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="min-w-0 flex-1 bg-transparent text-sm text-[#183247] outline-none placeholder:text-gray-400"
                    />
                </div>

                <button
                    onClick={() => setIsCreating(true)}
                    className="h-10 rounded-lg bg-[#073B70] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#052C54]"
                >
                    Nova postagem
                </button>
                <button
                    type="button"
                    onClick={onLogout}
                    className="h-10 rounded-lg border border-[#D5E0EA] bg-white px-4 text-sm font-medium text-[#073B70] transition hover:bg-[#EAF2F8]"
                >
                    Sair
                </button>
            </header>

        ) : (
            // Modo de criação
            <form
                onSubmit={handleCreatePost}
                className="relative overflow-hidden rounded-xl border border-[#D5E0EA] bg-white shadow-sm"
            >

                {/* Título e imagem */}
                <div className="flex items-start gap-2 p-2">

                    {/* Cancelar */}
                    <button
                        type="button"
                        onClick={() => setIsCreating(false)}
                        className="mt-1 rounded-md p-1 text-gray-400 transition hover:bg-gray-100 hover:text-[#073B70]"
                        title="Cancelar"
                    >
                        <Icon name="chevron" size={18} />
                    </button>

                    {/* Campos de texto */}
                    <div className="flex flex-1 flex-col gap-1">

                        <input
                            type="text"
                            placeholder="Título"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            maxLength={100}
                            required
                            className="w-full bg-transparent text-lg font-semibold text-[#073B70] outline-none placeholder:text-gray-400"
                        />

                        <textarea
                            placeholder="Inserir mensagem..."
                            value={newDesc}
                            onChange={(e) => setNewDesc(e.target.value)}
                            maxLength={5000}
                            required
                            rows={4}
                            className="w-full resize-y bg-transparent text-sm text-[#183247] outline-none placeholder:text-gray-400"
                        />

                    </div>

                    {/* Quadrado para imagem */}
                    <label className="flex h-24 w-24 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-dashed border-[#9BBBD8] bg-[#F4F8FC] transition hover:bg-[#EAF2F8]">

                        {newImage ? (
                            <img
                                src={URL.createObjectURL(newImage)}
                                alt="Prévia da imagem"
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex flex-col items-center gap-1 text-gray-400">
                                <Icon name="image" size={24} />
                                <span className="text-[10px]">Adicionar</span>
                            </div>
                        )}

                        <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) =>
                                setNewImage(e.target.files?.[0] || null)
                            }
                        />

                    </label>

                </div>

                {/* Tags */}
                <div className="flex flex-wrap items-center gap-2 border-y border-[#E5EBF1] bg-[#FAFCFE] p-3">
                    {allTags.map((tag) => (
                        <button
                            key={tag.TagID}
                            type="button"
                            onClick={() => handleNewTag(tag.TagID)}
                            className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                                newPostTags.includes(tag.TagID)
                                    ? "border-[#073B70] bg-[#073B70] text-white"
                                    : "border-[#D5E0EA] bg-white text-[#496174] hover:border-[#2672B8] hover:bg-[#F2F7FC]"
                            }`}
                        >
                            {tag.TagDesc}
                        </button>
                    ))}

                </div>

                {/* Rodapé */}
                <div className="flex items-center justify-between p-2">

                    <div className="flex min-w-0 items-center gap-2">
                    </div>

                    <button
                        type="submit"
                        disabled={!newTitle.trim() || !newDesc.trim()}
                        className="rounded-lg bg-[#073B70] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#052C54] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Publicar
                    </button>

                </div>

            </form>

        )}
            {/* Filtros em si */}
            <nav className="relative mt-1 flex min-w-0 items-center gap-2 overflow-visible">

                {/* Ordenação */}
                <div className="relative shrink-0">
                    <button
                        onClick={() => setShowSort((prev) => !prev)}
                        aria-expanded={showSort}
                        className={`flex h-9 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition ${
                            showSort
                                ? "border-[#9BBBD8] bg-[#EAF2F8] text-[#073B70]"
                                : "border-[#D5E0EA] bg-white text-[#496174] hover:bg-[#F4F8FC]"
                        }`}
                    >
                        <Icon name="sort" size={14} />
                        Ordenar e ver
                        <Icon name="chevron" size={12} />
                    </button>

                    {showSort && (
                        <div className="absolute left-0 top-full z-50 mt-2 w-64 rounded-xl border border-[#D5E0EA] bg-white p-3 text-[#183247] shadow-xl">

                            {/* Ordenação */}
                            <div className="pb-3">
                                <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-wider text-[#7892A8]">
                                    Ordenar por
                                </p>

                                {[
                                    { value: "activity", label: "Atividade recente" },
                                    { value: "date", label: "Data de criação" },
                                ].map((option) => (
                                    <label
                                        key={option.value}
                                        className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-sm text-[#40576B] transition hover:bg-[#F2F6FA]"
                                    >
                                        {option.label}
                                        <input
                                            type="radio"
                                            name="orderBy"
                                            value={option.value}
                                            checked={orderBy === option.value}
                                            onChange={(e) => setOrderBy(e.target.value)}
                                            className="h-4 w-4 accent-[#073B70]"
                                        />
                                    </label>
                                ))}
                            </div>

                            <div className="border-t border-[#E5EBF1]" />

                            {/* Correspondência de tags */}
                            <div className="py-3">
                                <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-wider text-[#7892A8]">
                                    Correspondência de tags
                                </p>

                                {[
                                    { value: "total", label: "Correspondência total" },
                                    { value: "partial", label: "Correspondência parcial" },
                                ].map((option) => (
                                    <label
                                        key={option.value}
                                        className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-sm text-[#40576B] transition hover:bg-[#F2F6FA]"
                                    >
                                        {option.label}
                                        <input
                                            type="radio"
                                            name="tagMatch"
                                            value={option.value}
                                            checked={tagMatch === option.value}
                                            onChange={(e) => setTagMatch(e.target.value)}
                                            className="h-4 w-4 accent-[#073B70]"
                                        />
                                    </label>
                                ))}
                            </div>

                            <div className="border-t border-[#E5EBF1]" />

                            {/* Modo de visualização */}
                            <div className="py-3">
                                <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-wider text-[#7892A8]">
                                    Modo de visualização
                                </p>

                                {[
                                    { value: "list", label: "Modo lista" },
                                    { value: "gallery", label: "Modo galeria" },
                                ].map((option) => (
                                    <label
                                        key={option.value}
                                        className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-sm text-[#40576B] transition hover:bg-[#F2F6FA]"
                                    >
                                        {option.label}
                                        <input
                                            type="radio"
                                            name="viewMode"
                                            value={option.value}
                                            checked={viewMode === option.value}
                                            onChange={() => handleViewMode(option.value)}
                                            className="h-4 w-4 accent-[#073B70]"
                                        />
                                    </label>
                                ))}
                            </div>

                            <div className="border-t border-[#E5EBF1]" />

                            {/* Status */}
                            <div className="py-3">
                                <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-wider text-[#7892A8]">
                                    Status
                                </p>

                                {[
                                    { value: "resolved", label: "Resolvidas" },
                                    { value: "unresolved", label: "Não resolvidas" },
                                ].map((option) => (
                                    <label
                                        key={option.value}
                                        className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-sm text-[#40576B] transition hover:bg-[#F2F6FA]"
                                    >
                                        {option.label}
                                        <input
                                            type="radio"
                                            name="statusFilter"
                                            value={option.value}
                                            checked={statusFilter === option.value}
                                            onChange={(e) => setStatusFilter(e.target.value)}
                                            className="h-4 w-4 accent-[#073B70]"
                                        />
                                    </label>
                                ))}
                            </div>

                            <div className="border-t border-[#E5EBF1] pt-2">
                                <button
                                    onClick={resetSort}
                                    className="w-full rounded-lg px-2 py-2 text-left text-xs font-semibold text-[#52718A] transition hover:bg-[#F2F6FA] hover:text-[#073B70]"
                                >
                                    Redefinir para padrão
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Separador */}
                <div className="h-6 shrink-0 border-l border-[#D5E0EA]" />

                    {/* Tags populares */}
                    <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-1">
                        {popularTags.map((tag) => (
                            <button
                                key={tag.TagID}
                                onClick={() => handleTagChange(tag.TagID)}
                                className={`h-8 shrink-0 rounded-full border px-3 text-xs font-medium transition ${
                                    activeTag.includes(tag.TagID)
                                        ? "border-[#073B70] bg-[#073B70] text-white"
                                        : "border-[#D5E0EA] bg-white text-[#496174] hover:border-[#9BBBD8] hover:bg-[#EAF2F8] hover:text-[#073B70]"
                                }`}
                            >
                                {tag.TagDesc}
                            </button>
                        ))}
                    </div>

                    {/* Botão de todas as tags */}
                    <div className="relative z-[100] shrink-0">
                        <button
                            onClick={(e) => {
                                if (showTags) {
                                    setShowTags(false);
                                    setShowTagManager(false);
                                    return;
                                }

                                const rect = e.currentTarget.getBoundingClientRect();

                                setTagsMenuPosition({
                                    top: rect.bottom + 8,
                                    left: Math.max(
                                        8,
                                        Math.min(rect.left, window.innerWidth - 272)
                                    ),
                                });

                                setShowTags(true);
                                setShowTagManager(false);
                                setPostContextMenu(null);
                            }}
                            aria-expanded={showTags}
                            className={`flex h-8 items-center gap-2 rounded-full border px-3 text-xs font-semibold transition ${
                                showTags || allTags.some(tag => activeTag.includes(tag.TagID))
                                    ? "border-[#9BBBD8] bg-[#EAF2F8] text-[#073B70]"
                                    : "border-[#D5E0EA] bg-white text-[#496174] hover:bg-[#F4F8FC]"
                            }`}
                        >
                            Todas as tags
                            <Icon name="chevron" size={12} />
                        </button>
                    </div>

                    {/* Dropdown renderizado fora da área de rolagem */}
                    {showTags && createPortal(
                        <>
                            {/* Fundo para fechar ao clicar fora */}
                            <div
                                className="fixed inset-0 z-[190]"
                                onClick={() => {
                                    setShowTags(false);
                                    setShowTagManager(false);
                                }}
                            />

                            {/* Lista de tags */}
                            <div
                                className="fixed z-[200] w-52 rounded-xl border border-[#D5E0EA] bg-white p-2 shadow-xl"
                                style={{
                                    top: tagsMenuPosition.top,
                                    left: tagsMenuPosition.left,
                                }}
                            >
                                <p className="px-2 py-2 text-[10px] font-bold uppercase tracking-wider text-[#7892A8]">
                                    Filtrar por tag
                                </p>

                                <div className="max-h-52 overflow-y-auto">
                                    {allTags.map((tag) => (
                                        <button
                                            key={tag.TagID}
                                            onClick={() => handleTagChange(tag.TagID)}
                                            className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-xs transition ${
                                                activeTag.includes(tag.TagID)
                                                    ? "bg-[#EAF2F8] font-semibold text-[#073B70]"
                                                    : "text-[#496174] hover:bg-[#F2F6FA]"
                                            }`}
                                        >
                                            <span
                                                className={`flex h-4 w-4 items-center justify-center rounded border ${
                                                    activeTag.includes(tag.TagID)
                                                        ? "border-[#073B70] bg-[#073B70] text-white"
                                                        : "border-[#C8D5E1] bg-white"
                                                }`}
                                            >
                                                {activeTag.includes(tag.TagID) && "✓"}
                                            </span>

                                            {tag.TagDesc}
                                        </button>
                                    ))}
                                </div>

                                {isAdmin && (
                                    <>
                                        <div className="my-2 border-t border-[#E5EBF1]" />

                                        <button
                                            onClick={() => setShowTagManager(prev => !prev)}
                                            className="w-full rounded-lg px-2 py-2 text-left text-xs font-semibold text-[#2672B8] transition hover:bg-[#F2F6FA]"
                                        >
                                            Gerenciar tags
                                        </button>
                                    </>
                                )}
                            </div>

                            {/* Gerenciador de tags */}
                            {isAdmin && showTagManager && (
                                <div
                                    className="fixed z-[210] w-64 rounded-xl border border-[#D5E0EA] bg-white p-3 shadow-xl"
                                    style={{
                                        top: tagsMenuPosition.top,
                                        left: tagsMenuPosition.left,
                                    }}
                                >
                                    <div className="mb-3 flex items-center justify-between">
                                        <p className="text-sm font-bold text-[#073B70]">
                                            Gerenciar tags
                                        </p>

                                        <button
                                            onClick={() => setShowTagManager(false)}
                                            className="rounded-md p-1 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                                            title="Fechar"
                                        >
                                            ✕
                                        </button>
                                    </div>

                                    <form onSubmit={handleCreateTag} className="flex gap-2">
                                        <input
                                            type="text"
                                            value={newTagName}
                                            onChange={(e) => setNewTagName(e.target.value)}
                                            placeholder="Nome da nova tag"
                                            maxLength={30}
                                            className="min-w-0 flex-1 rounded-lg border border-[#D5E0EA] bg-[#FAFCFE] px-3 py-2 text-xs text-[#183247] outline-none focus:border-[#2672B8]"
                                        />

                                        <button
                                            type="submit"
                                            disabled={!newTagName.trim()}
                                            className="rounded-lg bg-[#073B70] px-3 text-sm font-semibold text-white transition hover:bg-[#052C54] disabled:opacity-40"
                                            title="Adicionar tag"
                                        >
                                            +
                                        </button>
                                    </form>

                                    <div className="my-3 border-t border-[#E5EBF1]" />

                                    <div className="max-h-56 overflow-y-auto">
                                        {allTags.map((tag) => (
                                            <div
                                                key={tag.TagID}
                                                className="rounded-lg border-b border-[#F0F3F6] px-2 py-3 text-xs text-[#496174]"
                                            >
                                                {tag.TagDesc}

                                                <div className="mt-2 flex gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleEditTag(tag.TagID)}
                                                        className="text-[11px] font-semibold text-[#2672B8] hover:underline"
                                                    >
                                                        Renomear
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleDeleteTag(tag.TagID)}
                                                        className="text-[11px] font-semibold text-red-600 hover:underline"
                                                    >
                                                        Excluir
                                                    </button>
                                                </div>
                                            </div>
                                        ))}

                                        {allTags.length === 0 && (
                                            <p className="py-3 text-center text-xs text-gray-400">
                                                Nenhuma tag cadastrada.
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </>,
                        document.body
                    )}
            </nav>

            {/* Lista de postagens */}
            <section
                className={`mt-2 ${
                    viewMode === "gallery"
                        ? "grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
                        : "flex flex-col gap-2"
                }`}
            >
                {filteredPosts.map((post) => (
                    <PostagemCard
                        key={post.id}
                        post={post}
                        allTags={allTags}
                        viewMode={viewMode}
                        onClick={() => setSelectedPost(post)}
                        onContextMenu={(e) => handlePostContextMenu(e, post)}
                        canDelete={isAdmin}
                        onDelete={() => handleDeletePost(post.id)}
                        canPin={isAdmin}
                        onTogglePin={() => handleTogglePin(post.id)}
                    />
                ))}

                {filteredPosts.length === 0 && (
                    <p className="col-span-full rounded-xl border border-dashed border-[#C8D5E1] bg-white p-8 text-center text-sm text-[#7892A8]">
                        Nenhuma postagem encontrada.
                    </p>
                )}
            </section>
            {/* Menu de contexto da postagem */}
            {postContextMenu && (() => {
                const post = Posts.find(
                    item => item.id === postContextMenu.postID
                );

                if (!post) return null;

                const podeGerenciar =
                    isAdmin || Number(post.autorID) === Number(currentUserID);

                if (!podeGerenciar) return null;

                const isResolved = post.resolvida ?? post.status === 1;

                return (
                    <>
                        <div
                            className="fixed inset-0 z-[99]"
                            onClick={() => setPostContextMenu(null)}
                            onContextMenu={(e) => {
                                e.preventDefault();
                                setPostContextMenu(null);
                            }}
                        />

                        <div
                            className="fixed z-[100] w-36 overflow-hidden rounded-lg border border-[#D5E0EA] bg-white py-1 text-[#183247] shadow-xl"
                            style={{
                                left: postContextMenu.x,
                                top: postContextMenu.y,
                            }}
                        >
                            <button
                                onClick={() => handleStartEdit(post)}
                                className="w-full px-3 py-2 text-left text-xs transition hover:bg-[#F2F6FA]"
                            >
                                Editar postagem
                            </button>

                            <button
                                onClick={() => handleToggleStatus(post.id)}
                                className="w-full px-3 py-2 text-left text-xs hover:bg-gray-100"
                            >
                                {isResolved
                                    ? "Reabrir postagem"
                                    : "Marcar como resolvida"}
                            </button>

                            <div className="my-1 border-t border-gray-200" />

                            <button
                                onClick={() => handleDeletePost(post.id)}
                                className="w-full px-3 py-2 text-left text-xs text-red-600 transition hover:bg-red-50"
                            >
                                Excluir postagem
                            </button>
                        </div>
                    </>
                );
            })()}
            {/* Popup de edição da postagem */}
            {editingPost && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg rounded-lg bg-white p-5 shadow-xl">

                        <h2 className="mb-4 text-lg font-semibold">
                            Editar postagem
                        </h2>

                        {/* Título */}
                        <label className="mb-1 block text-sm font-medium">
                            Título
                        </label>

                        <input
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            maxLength={100}
                            className="mb-4 w-full rounded border border-gray-300 p-2 text-sm outline-none focus:border-blue-500"
                        />

                        {/* Tags */}
                        <label className="mb-2 block text-sm font-medium">
                            Tags
                        </label>

                        <div className="mb-5 flex max-h-48 flex-wrap gap-2 overflow-y-auto rounded border border-gray-200 p-3">
                            {allTags.map(tag => {
                                const selected = editPostTags.includes(tag.TagID);

                                return (
                                    <button
                                        key={tag.TagID}
                                        type="button"
                                        onClick={() => handleEditTagChange(tag.TagID)}
                                        className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                                            selected
                                                ? "border-[#073B70] bg-[#073B70] text-white"
                                                : "border-[#D5E0EA] bg-white text-[#496174] hover:border-[#9BBBD8] hover:bg-[#EAF2F8]"
                                        }`}
                                    >
                                        {tag.TagDesc}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Botões */}
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={handleCancelEdit}
                                className="rounded-lg border border-[#D5E0EA] bg-white px-4 py-2 text-sm font-medium text-[#496174] transition hover:bg-[#F2F6FA]"
                            >
                                Cancelar
                            </button>

                            <button
                                onClick={handleEditPost}
                                className="rounded-lg bg-[#073B70] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#052C54]"
                            >
                                Salvar alterações
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </section>
        {selectedPost && (
            <div className="h-[65vh] min-w-0 flex-1 lg:h-full">
                <PaginaPostagem
                    post={selectedPost}
                    allTags={allTags}
                    onBack={() => setSelectedPost(null)}
                    onUpdatePost={atualizarPostagem}
                    currentUser={currentUser}
                />
            </div>
        )}
    </main>
    );
}
