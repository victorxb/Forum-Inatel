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
        className: "shrink-0",
    };

    const icons = {
        home: (
            <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
        ),

        message: (
            <>
                <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
            </>
        ),

        user: (
            <>
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21a7 7 0 0 1 14 0" />
            </>
        ),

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

    return (
        <svg {...common}>
            {icons[name] || null}
        </svg>
    );
}

export function SidebarForum({
    onOpenProfile,
    onBack,
    activePage = "forum",
}) {
    const systems = [
        {
            icon: "graduation",
            label: "Portal do aluno",
            url: "https://siteseguro.inatel.br/PortalAcademico/WebLogin.aspx?ReturnUrl=%2fPortalAcademico%2fDefault.aspx",
        },
        {
            icon: "book",
            label: "Biblioteca",
            url: "https://inatel.br/biblioteca/",
        },
        {
            icon: "calendar",
            label: "Calendário",
            url: "https://inatel.br/estudante/documentos/gerais",
        },
        {
            icon: "mail",
            label: "Contato",
            url: "https://inatel.br/estudante/contato",
        },
        {
            icon: "message",
            label: "Notícias",
            url: "https://inatel.br/noticias/",
        },
    ];

    const baseClass =
        "flex h-10 items-center gap-3 rounded-md px-3 text-left text-sm transition";

    return (
        <aside className="flex h-full w-52 shrink-0 flex-col bg-[#073B70] px-3 py-4 text-white shadow-md">

            {/* Logo oficial */}
            <div className="mb-6 flex items-center justify-center px-2">
                <img 
                    src={`${import.meta.env.BASE_URL}inatel.png`} 
                    alt="Inatel"
                    className="h-auto w-full max-w-[170px] object-contain"
                />
            </div>

            <div className="mb-3 border-t border-white/25" />

            <p className="mb-2 px-2 text-[10px] font-semibold tracking-widest text-blue-200">
                SISTEMAS
            </p>

            {/* Fórum */}
            <button
                type="button"
                onClick={() => {
                    if (activePage === "profile") {
                        onBack?.();
                    }
                }}
                className={`mb-1 flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-sm font-semibold ${
                    activePage === "forum"
                        ? "bg-white text-[#073B70]"
                        : "text-white/80 transition hover:bg-white/15 hover:text-white"
                }`}
            >
                <Icon name="message" size={19} />
                Fórum
            </button>

            {/* Sistemas institucionais */}
            {systems.map((item) => (
                <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.label}
                    className={`${baseClass} text-white/80 hover:bg-white/15 hover:text-white`}
                >
                    <Icon name={item.icon} size={19} />
                    {item.label}
                </a>
            ))}

            <div className="flex-1" />

            <div className="mb-3 border-t border-white/25" />

            {/* Perfil */}
            <button
                type="button"
                onClick={onOpenProfile}
                className={`${baseClass} w-full ${
                    activePage === "profile"
                        ? "bg-white text-[#073B70] font-semibold"
                        : "text-white/80 hover:bg-white/15 hover:text-white"
                }`}
            >
                <Icon name="user" size={19} />
                Perfil do fórum
            </button>

        </aside>
    );
}
