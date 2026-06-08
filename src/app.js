import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

// Rutas
import categoriaRoutes from './rutas/categoriaRoutes.js';
import clienteRoutes from './rutas/clienteRoutes.js';
import productoRoutes from './rutas/productoRoutes.js';
import pedidoRoutes from './rutas/pedidoRoutes.js';
import detallePedidoRoutes from './rutas/detallePedidoRoutes.js';
import usuarioAdminRoutes from './rutas/usuarioAdminRoutes.js';

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// ENDPOINTS
app.use('/api/categorias', categoriaRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/pedidos', pedidoRoutes);
app.use('/api/detalles', detallePedidoRoutes);
app.use('/api/admins', usuarioAdminRoutes);

export default app;


