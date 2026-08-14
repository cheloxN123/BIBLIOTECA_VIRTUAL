const fs=require('fs');
function contarLibrosCallback(libros, callback){ setTimeout(()=>callback(null,libros.length),10); }
function disponibilidadPromise(libros){ return Promise.resolve(libros.filter(l=>Number(l.disponible)!==0)); }
async function resumenAsync(libros){ const disponibles=await disponibilidadPromise(libros); return {total:libros.length,disponibles:disponibles.length}; }
function leerArchivoSincrono(path){ return fs.readFileSync(path,'utf8'); }
module.exports={contarLibrosCallback,disponibilidadPromise,resumenAsync,leerArchivoSincrono};
