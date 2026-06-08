import { UsuarioAdmin } from '../modelos/index.js';

export const obtenerAdmins = async (req, res) => {
  try {
    const admins = await UsuarioAdmin.findAll();
    res.status(200).json(admins);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

export const obtenerAdminPorId = async (req, res) => {
  try {
    const admin = await UsuarioAdmin.findByPk(req.params.id);

    if (!admin) {
      return res.status(404).json({ mensaje: 'Administrador no encontrado' });
    }

    res.status(200).json(admin);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

export const crearAdmin = async (req, res) => {
  try {
    const nuevo = await UsuarioAdmin.create(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

export const actualizarAdmin = async (req, res) => {
  try {
    const admin = await UsuarioAdmin.findByPk(req.params.id);

    if (!admin) {
      return res.status(404).json({ mensaje: 'Administrador no encontrado' });
    }

    await admin.update(req.body);
    res.status(200).json(admin);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

export const eliminarAdmin = async (req, res) => {
  try {
    const admin = await UsuarioAdmin.findByPk(req.params.id);

    if (!admin) {
      return res.status(404).json({ mensaje: 'Administrador no encontrado' });
    }

    await admin.destroy();
    res.status(200).json({ mensaje: 'Administrador eliminado' });
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};



