const { pool, isDatabaseAvailable } = require('../config/db');

const memory = {
  libros: [
    {id:1,titulo:'Clean Code',autor:'Robert C. Martin',categoria:'Programación',isbn:'9780132350884',disponible:1},
    {id:2,titulo:'JavaScript: The Good Parts',autor:'Douglas Crockford',categoria:'Desarrollo Web',isbn:'9780596517748',disponible:1},
    {id:3,titulo:'Design Patterns',autor:'Erich Gamma',categoria:'Programación',isbn:'9780201633610',disponible:1},
    {id:4,titulo:'Artificial Intelligence',autor:'Stuart Russell',categoria:'Inteligencia Artificial',isbn:'9780134610993',disponible:1},
    {id:5,titulo:'Database System Concepts',autor:'Silberschatz',categoria:'Bases de Datos',isbn:'9780073523323',disponible:1}
  ],
  usuarios: [{id:1,nombre:'Administrador',apellido:'IDAT',correo:'admin@idat.edu.pe',usuario:'admin',password:'admin123',rol:'admin'}]
};

function tableAllowed(table){
  if(!['libros','usuarios'].includes(table)) throw new Error('Tabla no permitida');
  return table;
}

async function list(table){
  tableAllowed(table);
  if(isDatabaseAvailable()){
    const [rows] = await pool.query(`SELECT * FROM ${table} ORDER BY id DESC`);
    return rows;
  }
  return [...memory[table]];
}
async function get(table,id){
  tableAllowed(table); id=Number(id);
  if(isDatabaseAvailable()){
    const [rows] = await pool.query(`SELECT * FROM ${table} WHERE id=?`,[id]);
    return rows[0] || null;
  }
  return memory[table].find(x=>x.id===id) || null;
}
async function create(table,data){
  tableAllowed(table);
  if(isDatabaseAvailable()){
    const keys=Object.keys(data); const vals=Object.values(data);
    const [r]=await pool.query(`INSERT INTO ${table} (${keys.join(',')}) VALUES (${keys.map(()=>'?').join(',')})`,vals);
    return get(table,r.insertId);
  }
  const id=Math.max(0,...memory[table].map(x=>x.id))+1;
  const row={id,...data}; memory[table].push(row); return row;
}
async function update(table,id,data){
  tableAllowed(table); id=Number(id);
  if(isDatabaseAvailable()){
    const keys=Object.keys(data); const vals=Object.values(data);
    await pool.query(`UPDATE ${table} SET ${keys.map(k=>`${k}=?`).join(',')} WHERE id=?`,[...vals,id]);
    return get(table,id);
  }
  const i=memory[table].findIndex(x=>x.id===id); if(i<0) return null;
  memory[table][i]={...memory[table][i],...data,id}; return memory[table][i];
}
async function remove(table,id){
  tableAllowed(table); id=Number(id);
  if(isDatabaseAvailable()){
    const [r]=await pool.query(`DELETE FROM ${table} WHERE id=?`,[id]); return r.affectedRows>0;
  }
  const i=memory[table].findIndex(x=>x.id===id); if(i<0) return false; memory[table].splice(i,1); return true;
}
module.exports={list,get,create,update,remove};
