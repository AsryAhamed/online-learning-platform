# 🎓 LearnHub — Online Learning Platform UI

A production-ready online learning platform built with **React 18**, **Vite**, **Tailwind CSS**, and **React Router**. Features course discovery, lesson playback, progress tracking, and a full user dashboard — all powered by `localStorage` with no backend required.

---

## 📸 Preview

```
Home → Courses → Course Detail → Lesson Player → Dashboard → Profile
```

---

## ✨ Features

### 🏠 Home / Landing
- Hero banner with CTA linking to the course catalog
- Featured courses grid/carousel
- Category browser (Development, Data Science, Design, Business, etc.)
- Popular instructors section with avatars and bios

### 📚 Courses Listing
- Real-time search by title or instructor name
- Filter by: category, difficulty (Beginner / Intermediate / Advanced), price (Free / Paid), minimum rating
- Sort by: popularity, rating, newest, price
- Responsive course card grid with thumbnail, rating, duration, and enroll button

### 📖 Course Detail Page
- Course hero with title, instructor, star rating, and enroll / unenroll CTA
- Tabbed layout:
  - **Overview** — description and learning outcomes
  - **Curriculum** — expandable module/lesson list with durations
  - **Reviews** — user ratings and comments (client-side submission)
  - **Instructor** — bio and course count
- Progress bar for enrolled courses
- Wishlist / favorite toggle

### 🎬 Course Player / Lesson View
- Video player placeholder with responsive embed area
- Sidebar lesson navigator with module grouping and completion checkmarks
- Markdown-style lesson notes area
- Controls: mark complete, previous / next lesson, download resources
- Module-level and course-level progress bars
- Keyboard accessible navigation

### 📊 Dashboard
- All enrolled courses with live progress bars
- Recent activity feed (last-watched lessons)
- Mock certificates and achievement badges
- Quick-action links (edit profile, settings)

### 👤 Profile & Settings
- Editable profile: avatar upload preview, name, bio, social links
- Preferences: dark / light mode toggle, default playback speed
- Export progress as a downloadable JSON file

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Build Tool | Vite |
| Styling | Tailwind CSS v3 |
| Routing | React Router v6 |
| State | React Context + `useState` / `useEffect` / `useMemo` |
| Icons | React Icons |
| Persistence | `localStorage` |
| Data | Local `data/courses.json` |

---

## 📁 Project Structure

```
learnhub/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/               # Static images, placeholder thumbnails
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── common/
│   │   │   ├── ProgressBar.jsx
│   │   │   ├── StarRating.jsx
│   │   │   ├── Badge.jsx
│   │   │   └── Modal.jsx
│   │   ├── course/
│   │   │   ├── CourseCard.jsx
│   │   │   ├── CourseList.jsx
│   │   │   ├── CourseFilters.jsx
│   │   │   └── CourseReviewForm.jsx
│   │   └── player/
│   │       ├── LessonPlayer.jsx
│   │       ├── LessonSidebar.jsx
│   │       └── VideoPlayer.jsx
│   ├── context/
│   │   ├── AuthContext.jsx     # Mock auth state
│   │   └── CourseContext.jsx   # Enrollments, progress, favorites
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Courses.jsx
│   │   ├── CourseDetail.jsx
│   │   ├── LessonView.jsx
│   │   ├── Dashboard.jsx
│   │   └── Profile.jsx
│   ├── utils/
│   │   ├── storage.js          # localStorage helpers
│   │   ├── progress.js         # Progress calculation logic
│   │   └── filters.js          # Filtering & sorting logic
│   ├── data/
│   │   └── courses.json        # 15 sample courses with modules & lessons
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               # Tailwind base + custom tokens
├── tailwind.config.js
├── vite.config.js
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher (or `pnpm` / `yarn`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/learnhub.git
cd learnhub

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder, ready to deploy to Vercel, Netlify, or any static host.

### Preview Production Build

```bash
npm run preview
```

---

## 📦 Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.0",
    "react-icons": "^5.0.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.17",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "vite": "^5.1.0"
  }
}
```

---

## 🗂 Data Model

### Course (`data/courses.json`)

```json
{
  "id": "course-001",
  "title": "Complete React Developer in 2024",
  "slug": "complete-react-developer",
  "instructor": {
    "id": "inst-001",
    "name": "Sarah Chen",
    "avatar": "/avatars/sarah.jpg",
    "bio": "Senior Frontend Engineer with 10+ years of experience.",
    "courseCount": 8
  },
  "category": "Development",
  "difficulty": "Intermediate",
  "price": 49.99,
  "isFree": false,
  "rating": 4.8,
  "reviewCount": 2341,
  "duration": "24h 30m",
  "thumbnail": "/thumbnails/react.jpg",
  "description": "Master React from fundamentals to advanced patterns.",
  "outcomes": ["Build full React apps", "Understand hooks deeply", "Deploy to production"],
  "modules": [
    {
      "id": "mod-001",
      "title": "Getting Started",
      "lessons": [
        {
          "id": "les-001",
          "title": "Course Introduction",
          "duration": "5:30",
          "type": "video",
          "notes": "## Welcome\nIn this lesson we cover..."
        }
      ]
    }
  ],
  "reviews": [
    {
      "id": "rev-001",
      "user": "Alex M.",
      "rating": 5,
      "comment": "Excellent course, very well structured!",
      "date": "2024-01-15"
    }
  ]
}
```

---

## 💾 localStorage Schema

| Key | Type | Description |
|---|---|---|
| `lh_theme` | `"light"` \| `"dark"` | User's theme preference |
| `lh_user` | `object` | Mock user profile (name, bio, avatar, links) |
| `lh_enrollments` | `string[]` | Array of enrolled course IDs |
| `lh_progress` | `object` | `{ [courseId]: { [lessonId]: boolean } }` |
| `lh_favorites` | `string[]` | Array of favorited course IDs |
| `lh_reviews` | `object` | `{ [courseId]: Review[] }` — user-submitted reviews |
| `lh_prefs` | `object` | `{ playbackSpeed: number }` |
| `lh_activity` | `object[]` | Recent lesson activity log |

---

## 🔒 Auth Simulation

There is no real authentication. A **mock user session** is stored in `localStorage` under `lh_user`. If this key is absent, the user is treated as a guest:

- Guests can browse courses and view details
- Enrolling, favoriting, and accessing the Dashboard require the mock "login" (simply setting a username in the Profile page)
- The Dashboard route uses a **protected route wrapper** that redirects unauthenticated users to the Profile page to set up their account

---

## 🌙 Dark Mode

Dark mode is implemented with Tailwind's `class` strategy. The `<html>` element receives a `dark` class when enabled. The preference is read from `localStorage` on first load to avoid flash-of-wrong-theme.

```js
// Persisted in localStorage as lh_theme = "dark" | "light"
// Applied at root: document.documentElement.classList.toggle('dark', isDark)
```

---

## ♿ Accessibility

- Semantic HTML throughout (`<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`)
- All interactive elements are keyboard navigable
- `aria-label` and `role` attributes on icon buttons and custom controls
- `alt` text on all images
- Color contrast ratios meet WCAG AA standards
- Focus ring styles preserved (Tailwind `focus-visible:ring`)

---

## 📱 Responsive Design

| Breakpoint | Layout |
|---|---|
| `< 640px` (mobile) | Single-column; player goes full-width; sidebar hidden behind toggle |
| `640px–1024px` (tablet) | Two-column course grid; collapsible sidebar |
| `> 1024px` (desktop) | Three/four-column course grid; persistent lesson sidebar |

---

## 🧪 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Production build (outputs to `dist/`) |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

---

## 🗺 Routing

| Path | Component | Protected |
|---|---|---|
| `/` | `Home` | No |
| `/courses` | `Courses` | No |
| `/courses/:slug` | `CourseDetail` | No |
| `/courses/:slug/learn/:lessonId` | `LessonView` | Yes (enrolled only) |
| `/dashboard` | `Dashboard` | Yes |
| `/profile` | `Profile` | No |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- Course thumbnails from [Unsplash](https://unsplash.com)
- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- Design inspiration from Udemy, Coursera, and Pluralsight

---

<p align="center">Built with ❤️ using React + Tailwind CSS</p>