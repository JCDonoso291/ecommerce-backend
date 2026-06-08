import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const DetallePedido = sequelize.define('DetallePedido', {

  idPedido: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  idProducto: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  precioUnitario: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  }

}, {
  freezeTableName: true
});

export default DetallePedido;


