"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = __importDefault(require("./database"));
require("../models");
(async () => {
    try {
        await database_1.default.sync({ force: true });
        console.log('Tablas sincronizadas correctamente.');
        process.exit(0);
    }
    catch (error) {
        console.error('Error al sincronizar tablas:', error);
        process.exit(1);
    }
})();
//# sourceMappingURL=sync.js.map