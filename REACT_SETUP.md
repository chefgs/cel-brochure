# CloudEngine Labs Interactive Brochure — React/Next.js Version

**Interactive, expandable, mindmap-like navigation for the CloudEngine Labs brochure.**

## 🎯 What's New

✨ **Interactive Features:**
- Expandable/collapsible UI elements on every page
- Mindmap-style navigation sidebar with grouped sections
- Smooth animations with Framer Motion
- Responsive design (mobile, tablet, desktop)
- Page-by-page transitions with progress tracking

✨ **Technology Stack:**
- **Next.js 14** — React framework with App Router
- **TypeScript** — Type-safe components
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Smooth animations
- **Lucide React** — Beautiful icons

## 📦 Setup Instructions

### 1. Install Dependencies

```bash
cd /Users/gsaravanan/Documents/github/cel-brochure
npm install
# or
yarn install
# or
pnpm install
```

This installs:
- `react` & `react-dom` (v18)
- `next` (v14)
- `framer-motion` (animations)
- `lucide-react` (icons)
- `tailwindcss` (styling)
- TypeScript & dev dependencies

### 2. Run the Development Server

```bash
npm run dev
```

Output:
```
> Local:        http://localhost:3000
> Environments: .env.local
```

Open [http://localhost:3000](http://localhost:3000) in your browser. 🚀

### 3. Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
cel-brochure/
├── app/
│   ├── layout.tsx          # Root layout with globals.css
│   ├── page.tsx            # Home page (renders InteractiveBrochure)
│   └── globals.css         # Tailwind directives + custom styles
├── components/
│   ├── InteractiveBrochure.tsx  # Main container component
│   ├── Header.tsx               # Top navigation bar
│   ├── Navigation.tsx           # Bottom navigation footer
│   ├── Mindmap.tsx              # Expandable sidebar navigation
│   ├── ExpandableCard.tsx       # Reusable expandable component
│   └── pages/                   # Page components
│       ├── Cover.tsx            # Page 1: Hero intro
│       ├── Problem.tsx          # Page 2: Pain points
│       ├── Philosophy.tsx       # Page 3: "Process over Tools"
│       ├── EngagementLanes.tsx  # Page 4: Services
│       ├── Accelerators.tsx     # Page 5: Productised assets
│       ├── Journey.tsx          # Page 6: 4-step process
│       ├── Proof.tsx            # Page 7: Testimonials & outcomes
│       └── CTA.tsx              # Page 8: Contact
├── package.json            # Dependencies & scripts
├── tsconfig.json           # TypeScript config
├── tailwind.config.js      # Tailwind theme
├── postcss.config.js       # PostCSS + Tailwind
├── next.config.js          # Next.js configuration
└── .gitignore              # Git ignore rules
```

## 🎨 Key Features

### 1. **Interactive Pages**

Each page has expandable sections:

```tsx
// Example: Problem page with clickable cards
<ExpandableCard 
  title="Hero Engineers"
  icon={<Users className="w-6 h-6" />}
>
  <p>Detailed explanation when expanded...</p>
</ExpandableCard>
```

### 2. **Mindmap Navigation**

Left sidebar with collapsible sections:

```
📍 Foundation
  └ Cover
  └ Problem
  └ Philosophy

📍 Engagement  
  └ Services
  └ Accelerators
  └ Journey

📍 Closure
  └ Proof
  └ Contact
```

Click any item to jump to that page. Click "Mindmap" button in header to toggle sidebar.

### 3. **Smooth Animations**

All transitions use Framer Motion:

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
  Animated content
</motion.div>
```

### 4. **Responsive Design**

- Mobile-first approach with Tailwind
- Sidebar hides on mobile (toggle with button)
- All components adapt to screen size
- Touch-friendly buttons and navigation

## 🎬 Usage

### Viewing the Brochure

1. **Start dev server:**
   ```bash
   npm run dev
   ```

2. **Navigate:** Use bottom navigation or mindmap sidebar

3. **Interact:** Click expandable cards to reveal details

4. **Progress:** Progress bar shows your position through brochure

### Customizing Content

#### Change Copy

Edit page files directly in `components/pages/`:

```tsx
// Example: components/pages/Philosophy.tsx
<h2 className="text-5xl font-bold">
  Your New Headline Here
</h2>
```

#### Change Colors

Edit `tailwind.config.js`:

```js
colors: {
  primary: '#YOUR_PRIMARY',
  accent: '#YOUR_ACCENT',
}
```

Then use in components:

```tsx
className="text-primary bg-accent"
```

#### Add New Page

1. Create `components/pages/NewPage.tsx`
2. Add to pages array in `InteractiveBrochure.tsx`

```tsx
const PAGES = [
  // ... existing pages
  { id: 'newpage', title: 'New Page', component: NewPage },
];
```

#### Modify Animations

Edit animation config in Framer Motion calls:

```tsx
<motion.div
  initial={{ opacity: 0, x: -50 }}     // Start state
  animate={{ opacity: 1, x: 0 }}       // End state
  transition={{ delay: 0.2 }}          // Duration & delay
>
  Content
</motion.div>
```

## 🚀 Deploy

### Vercel (Recommended)

```bash
# Connect repo to Vercel dashboard
# Push to GitHub
# Auto-deploys on push
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
CMD ["npm", "start"]
```

```bash
docker build -t cel-brochure .
docker run -p 3000:3000 cel-brochure
```

### Self-Hosted

```bash
npm run build
npm start
# Runs on http://localhost:3000
```

## 📝 Development Notes

### Component Architecture

```
App (page.tsx)
  └─ InteractiveBrochure
      ├─ Header (with Mindmap toggle)
      ├─ Mindmap (sidebar navigation)
      ├─ Current Page Component (Cover, Problem, etc.)
      └─ Navigation (footer with progress)
```

### State Management

Uses React hooks (`useState`) for local state:

```tsx
const [currentPage, setCurrentPage] = useState(0);
const [sidebarOpen, setSidebarOpen] = useState(true);
```

Could upgrade to Zustand for global state if needed.

### Styling Approach

- **Tailwind CSS** for component styles
- **Framer Motion** for animations
- **CSS custom properties** in `globals.css` for advanced effects

### Performance Optimizations

- ✅ Image optimization (Next.js)
- ✅ Code splitting per page
- ✅ Lazy loading (default Next.js)
- ✅ CSS-in-JS only for necessary components

## 🐛 Troubleshooting

### Port 3000 Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
npm run dev -- -p 3001
```

### Module Not Found Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Tailwind Styles Not Applying

Ensure `globals.css` is imported in `app/layout.tsx`:

```tsx
import "./globals.css";
```

### Animations Not Smooth

Check Framer Motion transitions:

```tsx
transition={{ 
  type: "spring",       // smooth spring physics
  stiffness: 100, 
  damping: 20 
}}
```

## 📚 Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev)
- [TypeScript](https://www.typescriptlang.org)

## 🎯 Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Start dev server: `npm run dev`
3. ✅ Open http://localhost:3000
4. ✅ Explore interactive brochure
5. ✅ Customize as needed
6. ✅ Deploy to Vercel or self-hosted

---

**CloudEngine Labs® — Process-First DevSecOps & AI Accelerators**

Questions? Check the README.md for more details.
