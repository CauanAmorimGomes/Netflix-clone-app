# ⚡ Quick Start Guide

## 🚀 Get Running in 60 Seconds

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# Visit: http://localhost:5173
```

That's it! 🎉

## 📝 Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Deployment
npm run build        # Creates dist/ folder
# Then deploy dist/ to your hosting platform
```

## 🎯 First Steps After Starting

1. **Browse the catalog** - Scroll through movie categories
2. **Try the search** - Click search icon, type a movie name
3. **Click on a movie** - See detailed information and trailer
4. **Test responsive** - Resize browser or open on mobile
5. **Check the code** - Look at src/App.tsx to understand structure

## 🔧 Quick Customization

### Change the API Key
Edit `src/services/tmdb.ts`:
```typescript
const API_KEY = 'your-api-key-here';
```
Get free key at: https://www.themoviedb.org/settings/api

### Add a New Movie Category
Edit `src/App.tsx`, add:
```typescript
<MovieRow
  title="Your Category Name"
  fetchMovies={yourFetchFunction}
  onMovieClick={setSelectedMovie}
/>
```

### Change Colors
Edit Tailwind classes in components:
- Red: `bg-red-600`, `text-red-600`
- Black: `bg-black`, `text-black`

## 📱 Test Responsive Design

### Browser DevTools
1. Open DevTools (F12)
2. Click device icon (Ctrl+Shift+M)
3. Select device or custom dimensions

### Recommended Test Sizes
- Mobile: 375px (iPhone)
- Tablet: 768px (iPad)
- Desktop: 1920px (Full HD)

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 5173
npx kill-port 5173
# Then run npm run dev again
```

### API not working
- Check internet connection
- Verify API key in tmdb.ts
- Check browser console for errors

### Build fails
```bash
# Clear cache and reinstall
rm -rf node_modules dist
npm install
npm run build
```

### Images not loading
- Check TMDB API is accessible
- Verify fallback image exists in public/
- Check browser console for CORS errors

## 📚 Project Structure at a Glance

```
src/
├── components/        # React components
│   ├── Header.tsx    # Top navigation
│   ├── Banner.tsx    # Hero section
│   ├── MovieRow.tsx  # Horizontal scroll
│   └── ...
├── services/         # API calls
│   └── tmdb.ts      # TMDB integration
└── App.tsx          # Main component
```

## 🎨 Key Files to Explore

1. **src/App.tsx** - Main app logic and layout
2. **src/components/MovieModal.tsx** - Detailed movie view
3. **src/services/tmdb.ts** - API integration
4. **src/components/Header.tsx** - Search functionality
5. **src/index.css** - Global styles

## 💡 Pro Tips

### Development
- Use React DevTools for debugging
- Check Network tab for API calls
- Use Tailwind IntelliSense in VS Code

### Performance
- Images lazy load automatically
- Build size is optimized
- Components render efficiently

### Customization
- All colors use Tailwind classes
- All text is easy to modify
- All components are well-documented

## 🚢 Deploy in 5 Minutes

### Vercel (Easiest)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify (Drag & Drop)
```bash
# Build
npm run build

# Go to netlify.com
# Drag dist/ folder
```

### GitHub Pages
```bash
# Install gh-pages
npm i -D gh-pages

# Add to package.json scripts:
"deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

## 📖 Learn More

- **Full Documentation:** README.md
- **Feature List:** FEATURES.md
- **Deployment Guide:** DEPLOYMENT.md
- **Interview Prep:** INTERVIEW_GUIDE.md
- **Project Summary:** PROJECT_SUMMARY.md

## 🆘 Need Help?

1. Check browser console for errors
2. Read error messages carefully
3. Verify all dependencies installed
4. Check Node version (need v18+)
5. Try `npm install` again

## ✅ Success Checklist

After starting the project, you should see:
- ✅ Movies loading in rows
- ✅ Search bar working
- ✅ Click on movie opens modal
- ✅ Responsive on mobile
- ✅ No console errors

## 🎯 What's Next?

### To Learn More
- Explore the component structure
- Read through the API service
- Understand the state management
- Check responsive breakpoints

### To Customize
- Change colors and fonts
- Add new movie categories
- Modify the layout
- Add new features

### To Deploy
- Build the project
- Choose a hosting platform
- Deploy and share!

---

**Ready to Go!** 🚀

Your Netflix clone is now running. Start exploring the code, customize it, and make it your own!

For detailed information, check the other documentation files.
