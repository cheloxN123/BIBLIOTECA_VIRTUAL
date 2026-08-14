const router=require('express').Router();
const path=require('path');
const {Worker}=require('worker_threads');
const store=require('../services/store');
router.get('/worker',async(req,res,next)=>{
  try{
    const libros=await store.list('libros');
    const worker=new Worker(path.join(__dirname,'../workers/report.worker.js'),{workerData:libros});
    worker.once('message',data=>res.json(data)); worker.once('error',next);
  }catch(e){next(e)}
});
module.exports=router;
