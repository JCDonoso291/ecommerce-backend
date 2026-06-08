import { Categoria } from '../modelos/index.js';

// GET
export const obtenerCategorias = async (req, res) => {

  try {

    const categorias = await Categoria.findAll();

    res.status(200).json(categorias);

  } catch (error) {

    res.status(500).json({
      mensaje: error.message
    });

  }

};

// GET por id
export const obtenerCategoriaPorId = async (req, res) => {

  try {

    const categoria = await Categoria.findByPk(req.params.id);

    if (categoria) {

      res.status(200).json(categoria);

    } else {

      res.status(404).json({
        mensaje: 'Categoría no encontrada'
      });

    }

  } catch (error) {

    res.status(500).json({
      mensaje: error.message
    });

  }

};

// POST
export const crearCategoria = async (req, res) => {

  try {

    const nuevaCategoria = await Categoria.create(req.body);

    res.status(201).json(nuevaCategoria);

  } catch (error) {

    res.status(500).json({
      mensaje: error.message
    });

  }

};

// PUT
export const actualizarCategoria = async (req, res) => {

  try {

    const categoria = await Categoria.findByPk(req.params.id);

    if (categoria) {

      await categoria.update(req.body);

      res.status(200).json(categoria);

      //res.status(200).json(categoriaActualizada);

    } else {

      res.status(404).json({
        mensaje: 'Categoría no encontrada'
      });

    }

  } catch (error) {

    res.status(500).json({
      mensaje: error.message
    });

  }

};

// DELETE
export const eliminarCategoria = async (req, res) => {

  try {

    const resultado = await Categoria.destroy({
      where: {
        id: req.params.id
      }
    });

    if (resultado > 0) {

      res.status(200).json({
        mensaje: 'Categoría eliminada'
      });

    } else {

      res.status(404).json({
        mensaje: 'Categoría no encontrada'
      });

    }

  } catch (error) {

    res.status(500).json({
      mensaje: error.message
    });

  }

};

