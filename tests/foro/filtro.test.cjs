// El filtro del navegador (aviso previo) tiene que coincidir con el de la base en el corpus de prueba.
// La base es la que decide; este test evita que el aviso diga una cosa y la base haga otra.
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const corpus = require('./corpus.json');
const fs = require('node:fs');
const vm = require('node:vm');
// El archivo es un script de navegador; se ejecuta en un contexto aislado sin document para sacar el filtro.
const ctx = { module: { exports: {} } };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../../public/academia/foro/inser-foro.js'), 'utf8'), ctx);
const { detectar } = ctx.module.exports;

test('textos clínicos comunes no se marcan', () => {
  for (const t of corpus.limpios) assert.deepEqual([...detectar(t)], [], t);
});
test('datos identificatorios se marcan', () => {
  for (const [t, motivo] of corpus.sensibles) assert.ok(detectar(t).includes(motivo), `${motivo}: ${t} -> ${detectar(t)}`);
});
