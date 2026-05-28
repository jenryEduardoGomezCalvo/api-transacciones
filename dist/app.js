"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const env_1 = require("./config/env");
const database_1 = __importDefault(require("./config/database"));
const routes_1 = __importDefault(require("./routes"));
const error_middleware_1 = require("./middlewares/error.middleware");
require("./models");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use('/api', routes_1.default);
app.use(error_middleware_1.notFoundHandler);
app.use(error_middleware_1.errorHandler);
const start = async () => {
    try {
        await database_1.default.authenticate();
        console.log('Conexión a MySQL establecida correctamente.');
        await database_1.default.sync({ alter: true });
        console.log('Tablas sincronizadas.');
        app.listen(env_1.env.PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${env_1.env.PORT}`);
        });
    }
    catch (error) {
        console.error('Error al iniciar el servidor:', error);
        process.exit(1);
    }
};
start();
exports.default = app;
//# sourceMappingURL=app.js.map