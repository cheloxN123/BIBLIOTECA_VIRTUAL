const store=require('../services/store');
function controller(table){
  return {
    list: async(req,res,next)=>{try{res.json(await store.list(table));}catch(e){next(e)}},
    get: async(req,res,next)=>{try{const row=await store.get(table,req.params.id); row?res.json(row):res.status(404).json({error:'Registro no encontrado'});}catch(e){next(e)}},
    create: async(req,res,next)=>{try{res.status(201).json(await store.create(table,req.body));}catch(e){next(e)}},
    update: async(req,res,next)=>{try{const row=await store.update(table,req.params.id,req.body); row?res.json(row):res.status(404).json({error:'Registro no encontrado'});}catch(e){next(e)}},
    remove: async(req,res,next)=>{try{const ok=await store.remove(table,req.params.id); ok?res.status(204).end():res.status(404).json({error:'Registro no encontrado'});}catch(e){next(e)}}
  }
}
module.exports=controller;
