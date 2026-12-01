import assert from 'node:assert/strict';
import Fastify from 'fastify';
import { test } from 'node:test';
import eventos from './getAllEvents.js';

async function crearServidor() {
  const consultas = [];
  const app = Fastify();
  app.decorate('sql', async (strings, ...valores) => {
    consultas.push({ consulta: strings.join('?'), valores });
    return [];
  });
  await app.register(eventos);
  return { app, consultas };
}

test('filtra los listados general y cercano por estado disponible desde la vista', async () => {
  const { app, consultas } = await crearServidor();

  try {
    const general = await app.inject({
      method: 'GET',
      url: '/eventos'
    });
    const cercano = await app.inject({
      method: 'GET',
      url: '/eventos?lat=-33.45&lng=-70.66'
    });

    assert.equal(general.statusCode, 200);
    assert.equal(cercano.statusCode, 200);
    assert.equal(consultas.length, 2);

    for (const { consulta } of consultas) {
      assert.match(consulta, /FROM public\.v_eventos_estado e/);
      assert.match(consulta, /e\.estado IN \('programado', 'en_curso'\)/);
      assert.match(consulta, /e\.estado/);
      assert.match(consulta, /e\.inicio_global/);
      assert.match(consulta, /e\.fin_global/);
    }

    assert.match(consultas[0].consulta, /ORDER BY MIN\(fe\.fecha_inicio\) ASC NULLS LAST/);
    assert.match(consultas[1].consulta, /ORDER BY distancia_km ASC/);
  } finally {
    await app.close();
  }
});
