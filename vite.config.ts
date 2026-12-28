import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { onRequestPost } from './functions/contact';

/** Runs the same Cloudflare Pages Function locally during `vite dev`. */
function contactDevPlugin(): Plugin {
  return {
    name: 'qcrs-contact-dev',
    configureServer(server) {
      server.middlewares.use('/contact', (req, res, next) => {
        if (req.method !== 'POST') return next();
        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
        });
        req.on('end', async () => {
          try {
            const request = new Request('http://localhost/contact', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'CF-Connecting-IP': req.socket.remoteAddress || '127.0.0.1',
              },
              body,
            });
            const response = await onRequestPost({
              request,
              env: {
                RESEND_API_KEY: process.env.RESEND_API_KEY,
                CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
                CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
                TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
              },
            });
            res.statusCode = response.status;
            res.setHeader('Content-Type', 'application/json');
            res.end(await response.text());
          } catch (error) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Local contact handler error.' }));
            console.error(error);
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), contactDevPlugin()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
});
