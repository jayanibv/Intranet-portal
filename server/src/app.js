import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { ENV } from './config/env.js';
import { notFound, errorHandler } from './middleware/error.js';
import routes from './routes/index.js';
import userRoutes from "./routes/user.routes.js";
import leaveRoutes from "./routes/leave.routes.js";
import policiesRoutes from "./routes/policies.routes.js";
import updatesRoutes from "./routes/updates.routes.js";
import helpdeskRoutes from "./routes/helpdesk.routes.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: ENV.CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan(ENV.NODE_ENV === 'development' ? 'dev' : 'combined'));


app.use("/api/policies", policiesRoutes);
app.use("/api/users", userRoutes);
app.use("/api/helpdesk", helpdeskRoutes);
app.use("/api/leaves", leaveRoutes);
app.use("/api/updates", updatesRoutes);
app.use('/api', routes);

app.get('/health', (_req, res) =>
  res.json({ ok: true, env: ENV.NODE_ENV })
);

app.use(notFound);
app.use(errorHandler);

export default app;
