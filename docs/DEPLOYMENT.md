# Production Deployment Guide

This guide covers deployment instructions for the **ZereFF Multi-Realm Anime Interactive Portfolio** on leading hosting platforms.

---

## 1. Quick Build Verification

Before deploying, always test the production bundle locally:

```bash
# Clean install dependencies
npm install

# Run Vite production build
npm run build

# Preview production build locally
npm run preview
```

Vite outputs static files into the `dist/` directory.

---

## 2. Deploy to Vercel

### Using Vercel CLI
```bash
npm install -g vercel
vercel
```

### Using Vercel Dashboard (GitHub Integration)
1. Push your code to your GitHub repository:
   ```bash
   git push origin main
   ```
2. Navigate to [Vercel Dashboard](https://vercel.com/dashboard) and click **"Add New Project"**.
3. Import the `modern-portfolio` repository.
4. Framework Preset will automatically detect **Vite**.
5. Build Settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
6. Click **Deploy**.

---

## 3. Deploy to Netlify

### Using Netlify CLI
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Using Netlify Dashboard
1. Connect your GitHub repository at [app.netlify.com](https://app.netlify.com).
2. Build Settings:
   - **Base directory**: (leave blank)
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
3. Optional: Add a `netlify.toml` file to handle SPA client routing:
   ```toml
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

---

## 4. Deploy to GitHub Pages

1. In `vite.config.js`, configure the base URL if deploying to a sub-path:
   ```javascript
   import { defineConfig } from 'vite';
   import react from '@vitejs/plugin-react';

   export default defineConfig({
     plugins: [react()],
     base: '/modern-portfolio/' // Set to your repo name if deploying to user.github.io/repo/
   });
   ```
2. Install `gh-pages`:
   ```bash
   npm install -D gh-pages
   ```
3. Add deployment scripts to `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
4. Run `npm run deploy`.

---

## 5. Deploy with Docker & Nginx

Create a `Dockerfile` at the root of the project:

```dockerfile
# Step 1: Build stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Step 2: Serve stage with Nginx
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf`:

```nginx
server {
    listen 80;
    server_name localhost;

    location / {
        root /usr/share/nginx/html;
        index index.html index.htm;
        try_files $uri $uri/ /index.html;
    }

    # Enable gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

Build and run container:

```bash
docker build -t anime-portfolio .
docker run -p 8080:80 anime-portfolio
```

Visit `http://localhost:8080/`.
