import { useEffect, useState } from "react";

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
    trash: (
      <>
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2" />
        <path d="m19 6-1 14H6L5 6" />
        <path d="M10 11v5" />
        <path d="M14 11v5" />
      </>
    ),
  };

  return <svg {...common}>{icons[name]}</svg>;
}


export function PostagemCard({
    post,
    allTags,
    onClick,
    onContextMenu,
    canPin = false,
    onTogglePin,
    viewMode = "list"
}) {
    const isGallery = viewMode === "gallery";

    const [imagemUrl, setImagemUrl] = useState(null);

    useEffect(() => {
        if (!post.imagem) {
            setImagemUrl(null);
            return;
        }

        // Imagem já armazenada como string (Data URL ou URL)
        if (typeof post.imagem === "string") {
            setImagemUrl(post.imagem);
            return;
        }

        // Arquivo válido (File ou Blob)
        if (post.imagem instanceof Blob) {
            const url = URL.createObjectURL(post.imagem);

            setImagemUrl(url);

            return () => URL.revokeObjectURL(url);
        }

        // Valor inválido ou imagem não recuperável
        setImagemUrl(null);
    }, [post.imagem]);

    return (
        <article
            onClick={onClick}
            onContextMenu={(e) => {
                e.preventDefault();
                onContextMenu?.(e);
            }}
            className={`group relative cursor-pointer rounded-xl border border-[#DCE5EE] bg-white p-3 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#9BBBD8] hover:shadow-md ${
                isGallery ? "mt-0 flex h-full flex-col" : "mt-0"
            } ${
                post.fixado ? "border-l-4 border-l-[#2672B8]" : ""
            }`}
        >
            {/* Botão de fixar */}
            {canPin && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onTogglePin();
                    }}
                    title={post.fixado ? "Desafixar postagem" : "Fixar postagem"}
                    className={`absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border transition ${
                        post.fixado
                            ? "border-[#A9C8E3] bg-[#EAF2F8] text-[#073B70]"
                            : "border-[#DCE5EE] bg-white text-gray-400 hover:border-[#9BBBD8] hover:bg-[#F2F7FC] hover:text-[#073B70]"
                    }`}
                >
                    <Icon name="pin" size={15} />
                </button>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pr-10">
                {post.tags.map((tagID) => {
                    const tag = allTags.find(
                        (item) => item.TagID === tagID
                    );

                    if (!tag) return null;

                    return (
                        <span
                            key={tag.TagID}
                            className="rounded-full border border-[#D5E5F2] bg-[#F0F6FB] px-2.5 py-1 text-[10px] font-medium text-[#245B88]"
                        >
                            {tag.TagDesc}
                        </span>
                    );
                })}
            </div>

            {/* Título */}
            <p className="mt-3 text-sm font-bold leading-snug text-[#073B70] transition group-hover:text-[#2672B8]">
                {post.titulo}
            </p>

            {/* Descrição */}
            {!isGallery && (
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#617487]">
                    {post.desc}
                </p>
            )}

            {/* Imagem da postagem */}
            {isGallery && (
                <div className="mt-3 mb-2 aspect-video w-full overflow-hidden rounded-lg border border-[#E5EBF1] bg-[#F4F7FA]">
                    {imagemUrl ? (
                        <img
                            src={imagemUrl}
                            alt={`Imagem da postagem: ${post.titulo}`}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                        />
                    ) : (
                        <p className="line-clamp-5 h-full overflow-hidden p-3 text-xs leading-relaxed text-[#617487]">
                            {post.desc}
                        </p>
                    )}
                </div>
            )}

            {/* Informações */}
            <div className="mt-4 flex items-center gap-2 border-t border-[#EDF1F5] pt-3 text-[11px] text-[#718294]">
                <Icon name="message" size={15} />

                <span>
                    {Array.isArray(post.comments)
                        ? post.comments.length
                        : post.comments ?? 0}
                </span>

                <span className="mx-1 h-3 w-px bg-[#DCE5EE]" />

                <span>{post.dataCria}</span>

                {post.fixado && (
                    <span className="ml-auto flex items-center gap-1 font-semibold text-[#2672B8]">
                        <Icon name="pin" size={12} />
                        Fixada
                    </span>
                )}
            </div>
        </article>
    );
}