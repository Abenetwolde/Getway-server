const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function createProxy(target) {
    return createProxyMiddleware({
        target,
        changeOrigin: true,
        on: {
            proxyReq: (proxyReq, req) => {
                // Inject trusted headers
                if (req.identity) {
                    proxyReq.setHeader('X-User-Id', req.identity.sub || '');
                    proxyReq.setHeader('X-User-Type', req.identity.type || '');
                    proxyReq.setHeader('X-Scopes', (req.identity.scopes || []).join(','));
                }
            }
        }
    });
};
