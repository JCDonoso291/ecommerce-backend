import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Cliente = sequelize.define('Cliente', {

  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },

  apellido: {
    type: DataTypes.STRING,
    allowNull: false
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },

  telefono: {
    type: DataTypes.STRING
  },

  direccion: {
    type: DataTypes.STRING
  }

}, {
  freezeTableName: true
});

export default Cliente;


