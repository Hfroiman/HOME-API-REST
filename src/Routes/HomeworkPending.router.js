import { Router } from "express";
import * as Controller from '../Controllers/HomeworkPending.controllers.js'

const router = Router();

router.get('/', Controller.getAll);
router.get('/Pendientes', Controller.getAllPending);
router.get('/TareasFinalizadas', Controller.getAllFinish);

router.get('/:Id', Controller.getByID);
router.post('/', Controller.create);
router.put('/:Id', Controller.Update);
router.delete('/:Id', Controller.Delete);

export default router;