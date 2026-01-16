import dotenv from "dotenv";

dotenv.config();

import express, { Application, Request, Response } from "express";

import { databaseConfig } from "./database/database";
import adminRoutes from "./routes/adminRoutes";
import bodyParser from "body-parser";
import cors from "cors";

const app: Application = express();
const host = process.env.EDEN_HOST || "localhost";
const port = process.env.EDEN_PORT || 3000;

databaseConfig();

// untuk bodyparser json
app.use(bodyParser.json());

// untuk form data
app.use(cors());

// untuk urlencoded
app.use(express.urlencoded({ extended: true }));

// untuk file public
app.use(express.static("public"));

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.use("/api/admin", adminRoutes);

app.listen(port, () => {
  console.log(`App run listening at http://${host}:${port}`);
});
