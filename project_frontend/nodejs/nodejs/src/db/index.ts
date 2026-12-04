import { DataSource } from "typeorm";
import { Category } from "../entities/category.entity";

export const ConnectionString = new DataSource({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'shoedb',
    synchronize: true,
    entities: [Category],
})