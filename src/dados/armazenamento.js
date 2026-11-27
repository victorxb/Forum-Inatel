
const NOME_BANCO = "ForumInatel";
const NOME_STORE = "dados";
const CHAVE_POSTS = "forumPosts";

// Fila que organiza os salvamentos
let filaSalvamento = Promise.resolve();

function abrirBanco() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(NOME_BANCO, 1);

        request.onupgradeneeded = () => {
            const banco = request.result;

            if (!banco.objectStoreNames.contains(NOME_STORE)) {
                banco.createObjectStore(NOME_STORE);
            }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

// Executa efetivamente a gravação
async function gravarPosts(posts) {
    const banco = await abrirBanco();

    return new Promise((resolve, reject) => {
        const transacao = banco.transaction(NOME_STORE, "readwrite");

        transacao.objectStore(NOME_STORE).put(posts, CHAVE_POSTS);

        transacao.oncomplete = () => {
            banco.close();
            resolve();
        };

        transacao.onerror = () => {
            banco.close();
            reject(transacao.error);
        };

        transacao.onabort = () => {
            banco.close();
            reject(transacao.error);
        };
    });
}

// Aguarda todos os salvamentos pendentes
async function aguardarSalvamentos() {
    while (true) {
        const pendente = filaSalvamento;

        await pendente.catch((erro) => {
            console.error("Erro em um salvamento anterior:", erro);
        });

        if (pendente === filaSalvamento) {
            break;
        }
    }
}

// Salva as postagens em sequência
export function salvarPosts(posts) {
    const operacao = filaSalvamento
        .catch(() => {})
        .then(() => gravarPosts(posts));

    filaSalvamento = operacao;

    return operacao;
}

// Carrega as postagens
export async function carregarPosts(postsIniciais) {
    // Espera os salvamentos anteriores terminarem
    await aguardarSalvamentos();

    const banco = await abrirBanco();

    const postsSalvos = await new Promise((resolve, reject) => {
        const transacao = banco.transaction(NOME_STORE, "readonly");
        const request = transacao.objectStore(NOME_STORE).get(CHAVE_POSTS);

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });

    banco.close();

    if (postsSalvos !== undefined) {
        return postsSalvos;
    }

    // Migração dos dados antigos do localStorage
    const antigo = localStorage.getItem("forumPosts");

    if (antigo) {
        const postsAntigos = JSON.parse(antigo);

        await salvarPosts(postsAntigos);

        localStorage.removeItem("forumPosts");

        return postsAntigos;
    }

    // Primeira utilização
    return postsIniciais;
}