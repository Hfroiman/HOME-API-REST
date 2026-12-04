import { Router } from "express";
import * as Controller from '../Controllers/HomeworkPending.controllers.js'

const router = Router();

router.get('/', Controller.getAll);
router.get('/TareasPendientes', Controller.getAllPending);
router.get('/TareasFinalizadas', Controller.getAllFinish);
router.get('/TareasSinAsignar', Controller.getAllUnassigned);


router.get('/:Id', Controller.getByID);
router.post('/', Controller.create);
router.put('/', Controller.Update);
router.delete('/:Id', Controller.Delete);

export default router;