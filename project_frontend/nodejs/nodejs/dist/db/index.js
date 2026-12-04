"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectionString = void 0;
const typeorm_1 = require("typeorm");
const category_entity_1 = require("../entities/category.entity");
exports.ConnectionString = new typeorm_1.DataSource({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'ShoeDB',
    synchronize: true,
    entities: [category_entity_1.Category],
});
