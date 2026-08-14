const router=require('express').Router();
const c=require('../controllers/crudController')('usuarios');
const {validateUser}=require('../middleware/validate');
router.get('/',c.list); router.get('/:id',c.get); router.post('/',validateUser,c.create); router.put('/:id',validateUser,c.update); router.delete('/:id',c.remove);
module.exports=router;
