import express from 'express';
import {
  obtenerDetalles,
  obtenerDetallePorId,
  crearDetalle,
  actualizarDetalle,
  eliminarDetalle
} from '../controladores/detallePedidoController.js';

const router = express.Router();

router.get('/', obtenerDetalles);
router.get('/:id', obtenerDetallePorId);
router.post('/', crearDetalle);
router.put('/:id', actualizarDetalle);
router.delete('/:id', eliminarDetalle);

export default router;

