# SaaS Dashboard - Next.js
🚀 **Live Demo:**  
https://saas-dashboard-nextjs.vercel.app
## 🛠️ Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

#### 1. Clone the repository

```bash
git clone https://github.com/Nandan-k-s-27/saas-dashboard-nextjs.git
```

#### 2. Navigate to project directory

```bash
cd saas-dashboard-nextjs
```

#### 3. Install dependencies

```bash
npm install
```

#### 4. Run the development server

```bash
npm run dev
```

#### 5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

### Test Credentials
- **Email:** Any valid email (e.g., `admin@example.com`)
- **Password:** Any password with 6+ characters

---

## ✅ Features Checklist

### Part A: Landing Page (Figma Match)
- ✅ Hero section with gradient text and CTA buttons
- ✅ Logo cloud section
- ✅ Features section (6 cards with icons)
- ✅ Testimonials section (3 cards with star ratings)
- ✅ Pricing section (3 tiers with popular badge)
- ✅ CTA section
- ✅ Responsive navbar with mobile menu
- ✅ Footer with links
- ✅ Hover + focus states on all interactive elements

### Part B: Authentication
- ✅ `/login` page with form validation
- ✅ `/signup` page with password strength indicator
- ✅ Fake auth with localStorage token
- ✅ Protected dashboard routes
- ✅ Logout clears token

### Part C: Dashboard (API Integration)
- ✅ `/dashboard` - Summary with stats cards
- ✅ `/users` - Table view with search, sort, pagination
- ✅ `/settings` - Profile form + theme toggle
- ✅ JSONPlaceholder API integration
- ✅ User detail modal
- ✅ Loading states (skeletons)
- ✅ Error states with retry

### Part D: Project Quality
- ✅ Reusable UI components (Button, Input, Modal, Card, Alert, Badge, Pagination)
- ✅ TypeScript throughout
- ✅ No horizontal overflow on mobile
- ✅ Semantic HTML
- ✅ Keyboard accessible
- ✅ Visible focus states
- ✅ Dark/Light/System theme
- ✅ Settings persisted in localStorage

---

## 📸 Screenshots

### Landing Page
![Hero Section](screenshots/hero.png)
![Features Section](screenshots/features.png)
![Pricing Section](screenshots/pricing.png)

### Authentication
![Login Page](screenshots/login.png)
![Signup Page](screenshots/signup.png)

### Dashboard
![Dashboard Summary](screenshots/dashboard.png)
![Users Page](screenshots/users.png)
![User Detail Modal](screenshots/user-modal.png)
![Settings Page](screenshots/settings.png)

---

## 🤔 Decisions & Tradeoffs

### 1. Next.js 16 with App Router
- **Why:** Modern React patterns, better layouts, server components support
- **Tradeoff:** Steeper learning curve, but future-proof

### 2. Tailwind CSS v3 instead of v4
- **Why:** v4's `@import "tailwindcss"` had module resolution issues
- **Tradeoff:** Missing v4 features, but v3 is stable

### 3. Fake Authentication
- **Why:** Project allows fake auth; demonstrates auth flow concepts
- **Tradeoff:** Not production-ready

### 4. Client-Side Search/Sort/Pagination
- **Why:** JSONPlaceholder doesn't support server-side filtering
- **Tradeoff:** All data loaded at once; fine for 10 users

### 5. Custom UI Components (No shadcn/ui)
- **Why:** Demonstrates component design skills
- **Tradeoff:** More dev time, but shows reusable component architecture

### 6. No External State Management (Redux/Zustand)
- **Why:** App complexity doesn't require it; React hooks sufficient
- **Tradeoff:** Would need for larger apps

### 7. TypeScript Throughout
- **Why:** Type safety, better IDE support, self-documenting code
- **Tradeoff:** More verbose, but catches errors early
