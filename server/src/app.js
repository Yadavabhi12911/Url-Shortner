import express from 'express';
import cors from 'cors';
import { errorHandler } from './middlewares/error.middleware.js';
import linkRoutes from './routes/link.routes.js';
import { redirectLink } from './controllers/link.controller.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Health Check
app.get('/healthz', (req, res) => {
    res.status(200).json({ ok: true, version: '1.0' });
});

// API Routes
app.use('/api/links', linkRoutes);

// Redirect Route (Root level)
app.get('/:code', redirectLink);

// Error Handling Middleware
app.use(errorHandler);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

export default app;
