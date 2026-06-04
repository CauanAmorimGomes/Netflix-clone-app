# 🏗️ Architecture Overview

## Component Hierarchy

```
App.tsx (Main Container)
│
├── Header (Fixed Navigation)
│   ├── Logo
│   ├── Navigation Links
│   ├── Search Bar (Expandable)
│   └── User Profile
│
├── Banner (Hero Section)
│   ├── Background Image
│   ├── Title & Overview
│   └── Action Buttons
│
├── MovieRow (x8 Categories)
│   ├── Row Title
│   ├── Scroll Container
│   │   ├── Movie Card
│   │   ├── Movie Card
│   │   └── ...
│   ├── Left Arrow
│   └── Right Arrow
│
├── Footer
│   ├── Social Links
│   ├── Footer Links
│   └── Copyright
│
├── MovieModal (Conditional)
│   ├── Close Button
│   ├── Video/Backdrop
│   ├── Title & Actions
│   ├── Movie Details
│   └── Similar Movies
│
└── SearchResults (Conditional)
    ├── Results Header
    ├── Grid of Movies
    └── Back Button
```

## Data Flow

```
┌─────────────────────────────────────────────┐
│              TMDB API                       │
│  (The Movie Database)                       │
└─────────────────┬───────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────┐
│         src/services/tmdb.ts                │
│  • API Configuration                        │
│  • Type Definitions                         │
│  • Fetch Functions                          │
│  • Image URL Helpers                        │
└─────────────────┬───────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────┐
│              App.tsx                        │
│  • State Management (selectedMovie)         │
│  • State Management (searchResults)         │
│  • Search Handler                           │
│  • Movie Selection Handler                  │
└─────────────────┬───────────────────────────┘
                  │
        ┌─────────┴─────────┐
        ▼                   ▼
┌───────────────┐   ┌──────────────────┐
│  Components   │   │  Conditional     │
│  (Always)     │   │  Components      │
├───────────────┤   ├──────────────────┤
│ • Header      │   │ • MovieModal     │
│ • Banner      │   │ • SearchResults  │
│ • MovieRow x8 │   │                  │
│ • Footer      │   │                  │
└───────────────┘   └──────────────────┘
```

## State Management

### App.tsx State
```typescript
const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
const [searchResults, setSearchResults] = useState<Movie[]>([]);
const [searchQuery, setSearchQuery] = useState('');
const [isSearching, setIsSearching] = useState(false);
```

### Component-Level State

**Header.tsx**
- `isScrolled` - Header background change
- `showSearch` - Search bar visibility
- `searchQuery` - Search input value

**Banner.tsx**
- `movie` - Featured movie data

**MovieRow.tsx**
- `movies` - Array of movies
- `showLeftArrow` - Left scroll button visibility
- `showRightArrow` - Right scroll button visibility

**MovieModal.tsx**
- `details` - Full movie details
- `trailer` - YouTube trailer data
- `similar` - Similar movies array
- `loading` - Loading state

## API Service Layer

### tmdb.ts Structure

```typescript
// Configuration
const API_KEY = '...'
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p'

// Axios Instance
const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: { api_key: API_KEY }
})

// Type Definitions
interface Movie { ... }
interface MovieDetails { ... }
interface Video { ... }

// Helper Functions
getImageUrl(path, size)

// API Functions
getTrending()
getNetflixOriginals()
getTopRated()
getActionMovies()
getComedyMovies()
getHorrorMovies()
getRomanceMovies()
getDocumentaries()
searchMovies(query)
getMovieDetails(id, type)
getMovieVideos(id, type)
getSimilarMovies(id, type)
```

## Component Responsibilities

### Header.tsx
**Purpose:** Navigation and search functionality
- Display Netflix logo and nav links
- Expandable search bar
- Handle search input
- Trigger search on submit
- Show user profile section
- Change background on scroll

### Banner.tsx
**Purpose:** Hero section with featured content
- Fetch and display random trending movie
- Show large backdrop image
- Display title and overview
- Provide action buttons (Play, More Info)
- Trigger movie modal on "More Info"

### MovieRow.tsx
**Purpose:** Horizontal scrolling movie list
- Fetch movies from provided function
- Display in scrollable row
- Show/hide navigation arrows
- Handle smooth scrolling
- Support two display modes (large/small)
- Trigger movie modal on click

### MovieModal.tsx
**Purpose:** Detailed movie information overlay
- Fetch movie details, videos, similar
- Display trailer in YouTube embed
- Show comprehensive movie info
- Display similar movies grid
- Prevent body scroll when open
- Close on backdrop click or close button

### SearchResults.tsx
**Purpose:** Search results display
- Display search results in grid
- Show result count
- Handle empty states
- Provide back to browse button
- Responsive grid layout
- Trigger movie modal on click

### Footer.tsx
**Purpose:** Site footer with links
- Display social media icons
- Show footer link grid
- Service code button
- Copyright information

### Loading.tsx
**Purpose:** Loading state component
- Animated Netflix logo
- Bouncing loading dots
- Full-screen centered layout

### ErrorMessage.tsx
**Purpose:** Error state component
- Display error icon and message
- Provide reload button
- User-friendly error handling

## Routing & Navigation

### Current: Single Page Application
- No routing library needed
- State-based view switching
- Conditional rendering for views

### Views:
1. **Browse View** (Default)
   - Header + Banner + MovieRows + Footer
   
2. **Search View**
   - Header + SearchResults
   
3. **Modal View** (Overlay)
   - Current view + MovieModal overlay

### View Switching Logic:
```typescript
{isSearching ? (
  <SearchResults />
) : (
  <>
    <Banner />
    <MovieRow /> x8
    <Footer />
  </>
)}

{selectedMovie && (
  <MovieModal />
)}
```

## Styling Architecture

### Tailwind CSS Utility Classes

**Color Scheme:**
- Primary: Red (#E50914) - `bg-red-600`, `text-red-600`
- Background: Black - `bg-black`
- Text: White - `text-white`
- Accents: Gray - `bg-gray-800`, `text-gray-400`

**Responsive Breakpoints:**
- `sm:` - 640px (Tablet)
- `md:` - 768px (Desktop)
- `lg:` - 1024px (Large Desktop)
- `xl:` - 1280px (Extra Large)

**Common Patterns:**
```css
/* Gradient Overlays */
bg-gradient-to-t from-black to-transparent

/* Hover Effects */
hover:scale-105 transition-transform

/* Flex Layouts */
flex items-center justify-between

/* Grid Layouts */
grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6
```

### Custom CSS (index.css)

- Scrollbar hiding (`.scrollbar-hide`)
- Smooth scrolling behavior
- Custom animations (fadeIn)
- Font family (Helvetica Neue)

## Performance Optimizations

### Image Loading
```typescript
<img loading="lazy" />  // Native lazy loading
getImageUrl(path, 'w300')  // Appropriate image sizes
```

### API Calls
```typescript
// Parallel requests for modal
await Promise.all([
  getMovieDetails(id),
  getMovieVideos(id),
  getSimilarMovies(id)
])
```

### React Optimizations
- Functional components (faster than class)
- useEffect dependencies (prevent unnecessary fetches)
- useRef for DOM access (no re-renders)
- Conditional rendering (only render what's needed)

### Build Optimizations
- Vite's fast builds
- Code splitting
- Tree shaking
- Minification
- Single file output

## Error Handling Strategy

### Levels:
1. **API Level** (tmdb.ts)
   - Try/catch in fetch functions
   - Console logging for debugging

2. **Component Level**
   - Try/catch in useEffect
   - Fallback values (empty arrays)
   - Error state handling

3. **UI Level**
   - Placeholder images for missing posters
   - Empty states for no results
   - Loading states during fetches
   - Error messages for failures

### Example:
```typescript
try {
  const data = await fetchMovies();
  setMovies(data);
} catch (error) {
  console.error('Error:', error);
  setMovies([]);  // Fallback to empty
}
```

## Type System

### Core Types:
```typescript
Movie          // Basic movie data
MovieDetails   // Extended with genres, runtime, etc.
Video          // YouTube trailer data
```

### Type Safety Benefits:
- Autocomplete in IDE
- Compile-time error checking
- Self-documenting code
- Refactoring safety

## Build Process

### Development:
```
npm run dev
  ↓
Vite Dev Server
  ↓
Hot Module Replacement
  ↓
Fast Refresh
```

### Production:
```
npm run build
  ↓
TypeScript Compilation
  ↓
Vite Build (Rollup)
  ↓
Minification
  ↓
Single File Output
  ↓
dist/index.html (291KB)
```

## Security Considerations

### API Key:
- Demo key included (safe for public use)
- For production: Use environment variables
- TMDB API key is free and quota-limited

### XSS Prevention:
- React auto-escapes by default
- No dangerouslySetInnerHTML used
- User input sanitized

### CORS:
- TMDB API allows cross-origin requests
- No proxy needed

## Scalability Path

### Current Scale:
- Single page application
- Client-side rendering
- No backend needed
- Suitable for demo/portfolio

### To Scale Up:
1. Add React Router for multi-page
2. Implement Redux/Zustand for state
3. Add React Query for caching
4. Create backend for user data
5. Add database for watchlists
6. Implement authentication
7. Add CDN for images
8. Use SSR/SSG (Next.js)

---

This architecture provides a solid foundation that's easy to understand, maintain, and extend. Perfect for demonstrating professional development practices! 🚀
