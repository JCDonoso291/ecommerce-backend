import { Sequelize } from 'sequelize';
import 'dotenv/config';

export const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql'
  }
);

export const probarConexion = async () => {
  try {

    await sequelize.authenticate();

    console.log('Base de datos conectada');

  } catch (error) {

    console.error('Error de conexión:', error.message);

    process.exit(1);

  }
};


