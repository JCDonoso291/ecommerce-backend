import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Pedido = sequelize.define('Pedido', {

  fechaPedido: {
    type: DataTypes.DATE,
    allowNull: false
  },

  estado: {
    type: DataTypes.STRING,
    allowNull: false
  },

  total: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },

  idCliente: {
    type: DataTypes.INTEGER,
    allowNull: false
  }

}, {
  freezeTableName: true
});

export default Pedido;




