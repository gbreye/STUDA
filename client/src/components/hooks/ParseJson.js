const files = import.meta.glob("../../modules-default/*.json", { eager: true });

export const getCode = () => {
  return Object.values(files).map((modulo) => {
    const conteudo = modulo.default || modulo;
    return {
      name: conteudo.name,
      color: conteudo.color,
      html: conteudo.html,
      js: conteudo.js,
    };
  });
};

