import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Producto = sequelize.define('Producto', {

  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },

  descripcion: {
    type: DataTypes.STRING
  },

  precio: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },

  stock: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  marca: {
    type: DataTypes.STRING,
    allowNull: false
  },

  idCategoria: {
    type: DataTypes.INTEGER,
    allowNull: false
  }

}, {
  freezeTableName: true
});

export default Producto;
