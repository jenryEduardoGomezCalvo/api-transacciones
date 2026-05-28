import sequelize from './database';
import '../models';

(async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('Tablas sincronizadas correctamente.');
    process.exit(0);
  } catch (error) {
    console.error('Error al sincronizar tablas:', error);
    process.exit(1);
  }
})();
