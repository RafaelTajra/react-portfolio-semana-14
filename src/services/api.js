const URL = 'https://api.github.com/users/RafaelTajra/repos?sort=updated&per_page=12';

export async function buscarRepositorios(signal, requisicao = fetch) {
  const resposta = await requisicao(URL, { signal });

  if (!resposta.ok) {
    throw new Error(`Erro HTTP ${resposta.status}`);
  }

  const dados = await resposta.json();
  return dados.filter(repo => !repo.fork && repo.name !== 'RafaelTajra').slice(0, 6);
}
