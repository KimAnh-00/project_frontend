"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const db_1 = require("./db");
const category_route_1 = __importDefault(require("./routes/category.route"));
var corsOptions = {
    origin: 'http://localhost:4200',
    //domain được phép gọi request mà server chấp nhận (vd: request đến từ http://localhost:4200  được server cho phép), 
    //giả sử node server là http://localhost:8000
    optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204 
};
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use('/category', category_route_1.default);
db_1.ConnectionString.initialize()
    .then(() => {
    app.listen(3000, () => console.log("Server running on http://localhost:3000"));
}).catch((err) => console.error("Data Source initialization failed:", err));
