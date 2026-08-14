const test=require('node:test'); const assert=require('node:assert/strict');
const {contarLibrosCallback,disponibilidadPromise,resumenAsync}=require('../services/asyncExamples');
const libros=[{disponible:1},{disponible:0},{disponible:1}];
test('callback cuenta libros',(_,done)=>contarLibrosCallback(libros,(e,n)=>{assert.equal(n,3);done(e)}));
test('promesa filtra disponibles',async()=>assert.equal((await disponibilidadPromise(libros)).length,2));
test('async/await genera resumen',async()=>assert.deepEqual(await resumenAsync(libros),{total:3,disponibles:2}));
