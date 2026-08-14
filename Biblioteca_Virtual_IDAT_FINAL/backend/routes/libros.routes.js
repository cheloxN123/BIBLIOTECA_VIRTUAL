const router=require('express').Router();
const c=require('../controllers/crudController')('libros');
const {validateBook}=require('../middleware/validate');
router.get('/',c.list); router.get('/:id',c.get); router.post('/',validateBook,c.create); router.put('/:id',validateBook,c.update); router.delete('/:id',c.remove);
module.exports=router;
