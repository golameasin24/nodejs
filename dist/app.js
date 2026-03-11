import express, { Router } from "express";
import { router } from "./route/index.js";
const app = express();
app.use(express.json());
export default app;
app.use("/api", router);
//# sourceMappingURL=app.js.map