const files = import.meta.glob('../../modules/*.json', { eager: true });

export const getNotes = () => {
  return Object.values(files).map((modulo) => {
    const conteudo = modulo.default || modulo;
    return {
      name: conteudo.name,
      html: conteudo.html,
      js: conteudo.js,
    };
  });
};