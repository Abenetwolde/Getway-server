require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authMiddleware = require('./authMiddleware');
const createProxy = require('./proxy');
const routes = require('./routeConfig');

const app = express();
app.use(cors());
app.use(express.json());

// Register routes dynamically
routes.forEach(route => {
    const targetUrl = process.env[route.target];

    if (targetUrl) {
        app[route.method.toLowerCase()](
            route.path,
            authMiddleware(route.scope),
            createProxy(targetUrl)
        );
    } else {
        console.warn(`Warning: Target URL for ${route.target} not found in .env`);
    }
});

// Health check
app.get('/health', (_, res) => {
    res.json({ status: 'Gateway running' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
});
