# 🚀 Deployment Guide

This Netflix Clone can be deployed to various hosting platforms. Here are the most popular options:

## Vercel (Recommended)

Vercel offers the easiest deployment with automatic CI/CD.

### Steps:
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect the Vite configuration
6. Click "Deploy"

**Deploy URL:** Your app will be live at `https://your-project.vercel.app`

## Netlify

Another excellent option with drag-and-drop deployment.

### Steps:
1. Build your project: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop the `dist` folder
4. Or connect your GitHub repository for automatic deployments

**Build Settings:**
- Build command: `npm run build`
- Publish directory: `dist`

## GitHub Pages

Free hosting directly from your GitHub repository.

### Steps:
1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
3. Run: `npm run deploy`
4. Enable GitHub Pages in repository settings

**Note:** Update `vite.config.ts` base path:
```typescript
export default defineConfig({
  base: '/your-repo-name/',
  // ...
})
```

## Railway

Modern platform for full-stack applications.

### Steps:
1. Connect your GitHub repository
2. Railway auto-detects and deploys
3. Configure environment variables if needed

## Render

Simple and straightforward deployment.

### Steps:
1. Create a new Static Site
2. Connect your repository
3. Build command: `npm run build`
4. Publish directory: `dist`

## Custom Server (VPS/Cloud)

For deploying to your own server (AWS, DigitalOcean, etc.):

### Using Nginx:
1. Build the project: `npm run build`
2. Copy `dist` contents to your server
3. Configure Nginx:

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## Docker Deployment

### Dockerfile:
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Build and Run:
```bash
docker build -t netflix-clone .
docker run -p 80:80 netflix-clone
```

## Environment Variables

If you're using your own TMDB API key, make sure to:

1. Create a `.env` file:
```
VITE_TMDB_API_KEY=your_api_key_here
```

2. Update `src/services/tmdb.ts`:
```typescript
const API_KEY = import.meta.env.VITE_TMDB_API_KEY || 'fallback-key';
```

3. Add environment variables in your hosting platform's dashboard

## Performance Tips

### Before Deployment:
- ✅ Run `npm run build` locally to check for errors
- ✅ Test the production build: `npm run preview`
- ✅ Optimize images if you added custom ones
- ✅ Check bundle size: Should be < 500KB gzipped
- ✅ Test on multiple devices and browsers

### After Deployment:
- Set up CDN (most platforms do this automatically)
- Enable gzip/brotli compression
- Configure caching headers
- Set up SSL/HTTPS (usually automatic)
- Monitor performance with Lighthouse

## Troubleshooting

### White Screen After Deployment
- Check browser console for errors
- Verify base path in vite.config.ts
- Ensure all environment variables are set

### API Not Working
- Verify TMDB API key is correct
- Check CORS settings
- Ensure API requests use HTTPS

### Images Not Loading
- Check image paths are relative
- Verify public folder contents are deployed
- Check CDN configuration

## Custom Domain

Most platforms support custom domains:

1. Purchase a domain (Namecheap, GoDaddy, etc.)
2. Add domain in hosting platform settings
3. Update DNS records:
   - Type: A or CNAME
   - Name: @ or www
   - Value: Provided by hosting platform
4. Wait for DNS propagation (up to 48 hours)

## Monitoring

Consider adding:
- **Analytics:** Google Analytics, Plausible
- **Error Tracking:** Sentry, LogRocket
- **Performance:** Vercel Analytics, Lighthouse CI
- **Uptime:** UptimeRobot, Pingdom

---

Choose the platform that best fits your needs. For portfolio projects, **Vercel** or **Netlify** are highly recommended for their simplicity and free tier.

Happy deploying! 🚀
