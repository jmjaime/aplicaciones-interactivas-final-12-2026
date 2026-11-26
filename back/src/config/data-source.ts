import { DataSource } from "typeorm";
import dotenv from "dotenv";

dotenv.config();

// TODO: Cambiar synchronize a false y usar migraciones en su lugar.
// Agregar las entidades al array entities[] una vez definidas.
// Agregar migrations: ["src/migrations/*.ts"] cuando estén listas.
export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "vet",
  synchronize: true,
  logging: false,
  entities: [],
});
