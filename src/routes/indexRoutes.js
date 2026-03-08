import movieRoutes from "./movieRoutes.js";
import authRoutes from "./authRoutes.js";

const routes = (app) => {
  app.use("/api/v1/movies", movieRoutes);
  app.use("/api/v1/auth", authRoutes);
};

export default routes;
