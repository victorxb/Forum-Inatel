export function converterImagemParaDataURL(arquivo) {
    return new Promise((resolve, reject) => {
        if (!arquivo) {
            resolve(null);
            return;
        }

        // Se já estiver convertida, não precisa converter novamente
        if (typeof arquivo === "string") {
            resolve(arquivo);
            return;
        }

        if (!(arquivo instanceof Blob)) {
            reject(new Error("Formato de imagem inválido."));
            return;
        }

        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);

        reader.readAsDataURL(arquivo);
    });
}