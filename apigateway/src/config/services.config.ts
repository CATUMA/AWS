import { registerAs } from '@nestjs/config';

export default registerAs('services', () => ({
  productosUrl: process.env.PRODUCTOS_SERVICE_URL || 'http://localhost:3001/api',
  inventarioUrl: process.env.INVENTARIO_SERVICE_URL || 'http://localhost:3002/api',
}));
