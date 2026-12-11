function curtir(botao) {
  const contador = botao.querySelector("span");
  let valorAtual = parseInt(contador.textContent, 10);
  contador.textContent = valorAtual + 1;
}
