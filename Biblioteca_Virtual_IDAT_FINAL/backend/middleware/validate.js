function validateBook(req,res,next){
  const {titulo,autor,categoria,isbn}=req.body;
  if(!titulo || !autor || !categoria) return res.status(400).json({error:'Título, autor y categoría son obligatorios.'});
  if(isbn && !/^\d{10,13}$/.test(String(isbn))) return res.status(400).json({error:'ISBN debe tener entre 10 y 13 dígitos.'});
  next();
}
function validateUser(req,res,next){
  const {nombre,correo,usuario}=req.body;
  if(!nombre || !correo || !usuario) return res.status(400).json({error:'Nombre, correo y usuario son obligatorios.'});
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return res.status(400).json({error:'Correo inválido.'});
  next();
}
function errorHandler(err,req,res,next){
  console.error(err);
  res.status(500).json({error:'Error interno del servidor.'});
}
module.exports={validateBook,validateUser,errorHandler};
