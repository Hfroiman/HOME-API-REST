import { Router } from "express";
import * as Controller from '../Controllers/people.controllers.js'

const router = Router();

router.get('/', Controller.getAll);
//router.get('/login', Controller.getUser);

router.get('/:Id', Controller.getByID);
router.post('/', Controller.create);
router.post('/login', Controller.getUser);
router.post('/recuperatepassword', Controller.getbyUser);
router.post('/recuperateuser', Controller.getbyDNI);
router.put('/', Controller.Update);
router.delete('/:id', Controller.Delete);

export default router;