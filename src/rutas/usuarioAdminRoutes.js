import express from 'express';
import {
  obtenerAdmins,
  obtenerAdminPorId,
  crearAdmin,
  actualizarAdmin,
  eliminarAdmin
} from '../controladores/usuarioAdminController.js';

const router = express.Router();

router.get('/', obtenerAdmins);
router.get('/:id', obtenerAdminPorId);
router.post('/', crearAdmin);
router.put('/:id', actualizarAdmin);
router.delete('/:id', eliminarAdmin);

export default router;




