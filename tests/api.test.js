import test from 'node:test';
import assert from 'node:assert/strict';
import { buscarRepositorios } from '../src/services/api.js';

test('consulta a API pública e retorna até seis repositórios próprios', async () => {
  const controller = new AbortController();
  const repos = Array.from({ length: 8 }, (_, i) => ({ name: `projeto-${i}`, id: i, fork: false }));
  const resultado = await buscarRepositorios(controller.signal, async (url, options) => {
    assert.equal(url, 'https://api.github.com/users/RafaelTajra/repos?sort=updated&per_page=12');
    assert.equal(options.signal, controller.signal);
    return { ok: true, json: async () => [{ name: 'RafaelTajra' }, { name: 'fork', fork: true }, ...repos] };
  });
  assert.deepEqual(resultado, repos.slice(0, 6));
});
test('trata erro HTTP', async () => {
  await assert.rejects(buscarRepositorios(undefined, async () => ({ ok: false, status: 403 })), /HTTP 403/);
});
test('propaga falha de conexão', async () => {
  await assert.rejects(buscarRepositorios(undefined, async () => { throw new Error('Sem conexão'); }), /Sem conexão/);
});
