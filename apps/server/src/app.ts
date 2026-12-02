import express, { type NextFunction, type Request, type Response } from "express";
import { availabilityRouter } from "./modules/availability/availability.route.js";

export const app = express();

app.disable("x-powered-by");
app.use(express.json());

app.use('/availability', availabilityRouter)

app.get("/", (_req: Request, res: Response) => {
  res.send("Hello World");
});

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: {
      status: "ok",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: { code: "NOT_FOUND", message: "Route not found" },
  });
});

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(error);
  res.status(500).json({
    success: false,
    error: { code: "SERVER", message: "Internal server error" },
  });
});