import { workspaceRoutes } from "./workspace.routes.js";
export function registerRoutes(app) {
    app.use("/api/workspaces", workspaceRoutes);
}
