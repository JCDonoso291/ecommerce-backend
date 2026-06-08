import { DetallePedido } from '../modelos/index.js';

// GET completo
export const obtenerDetalles = async (req, res) => {
  try {
    const detalles = await DetallePedido.findAll();
    res.status(200).json(detalles);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

// GET por id
export const obtenerDetallePorId = async (req, res) => {
  try {
    const detalle = await DetallePedido.findByPk(req.params.id);

    if (!detalle) {
      return res.status(404).json({ mensaje: 'Detalle de pedido no encontrado' });
    }

    res.status(200).json(detalle);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

// POST
export const crearDetalle = async (req, res) => {
  try {
    const nuevo = await DetallePedido.create(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

// PUT
export const actualizarDetalle = async (req, res) => {
  try {
    const detalle = await DetallePedido.findByPk(req.params.id);

    if (!detalle) {
      return res.status(404).json({ mensaje: 'Detalle de pedido no encontrado' });
    }

    await detalle.update(req.body);

    res.status(200).json(detalle);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

// DELETE
export const eliminarDetalle = async (req, res) => {
  try {
    const detalle = await DetallePedido.findByPk(req.params.id);

    if (!detalle) {
      return res.status(404).json({ mensaje: 'Detalle de pedido no encontrado' });
    }

    await detalle.destroy();

    res.status(200).json({ mensaje: 'Detalle eliminado' });
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

