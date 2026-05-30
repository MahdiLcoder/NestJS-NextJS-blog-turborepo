# DevFlow Blog

> A full-stack, production-grade personal blogging platform built with a modern monorepo architecture — featuring a NestJS GraphQL API, Next.js 15 App Router frontend, JWT-based authentication, and cloud image storage.

---

## 🔗 Tech Stack

| Layer | Technology |
|---|---|
| **Monorepo** | [Turborepo](https://turbo.build/) |
| **Backend Framework** | [NestJS](https://nestjs.com/) |
| **API Layer** | [GraphQL](https://graphql.org/) (Apollo Server) + REST (OAuth only) |
| **ORM** | [Prisma](https://www.prisma.io/) |
| **Database** | SQLite (dev) — swap-ready for PostgreSQL/MySQL |
| **Authentication** | JWT · Argon2 password hashing · Passport.js |
| **Social Login** | Google OAuth 2.0 (via REST redirect flow) |
| **Frontend Framework** | [Next.js 15](https://nextjs.org/) (App Router, Server Actions) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) |
| **Server State** | [TanStack Query](https://tanstack.com/query) |
| **Form Validation** | [Zod](https://zod.dev/) |
| **File Storage** | [Supabase Storage](https://supabase.com/) |
| **Package Manager** | npm Workspaces |

---

## ✨ Features

### 🔐 Authentication
- **Local Auth**: Email/password sign-up & sign-in with Argon2-hashed passwords
- **Google OAuth**: One-click social login via server-side redirect flow
- **Secure Sessions**: JWT tokens persisted in encrypted HTTP-only cookies
- **Protected Routes**: Middleware-guarded dashboard pages

### 📝 Blog Engine
- Create, read, update, and delete blog posts (full CRUD)
- Rich text content with draft/publish workflow
- Thumbnail image upload directly to **Supabase Storage**
- URL-friendly slugs auto-generated from post titles
- Tag system for categorization

### 💬 Community & Engagement
- Nested comment system (per-article, paginated)
- Like / Unlike mechanic with live refetch via TanStack Query
- Author profiles with avatar support

### 🎨 Modern UI / UX
- Fully responsive — mobile & desktop layouts
- Animated glassmorphic Hero section with ambient mesh gradients
- Branded navigation with a custom `DevFlow Blog` logo
- Premium publication card grid with image hover zoom
- Interactive user account popover with role badge
- Color-coded post status badges (`Published` / `Draft`)
- Micro-animations and smooth page transitions throughout

---

## 🏗️ Architecture

This project is structured as a **Turborepo monorepo** with two independent applications that communicate over the network:

```
NestJS-NextJS-blog-turborepo/
├── apps/
│   ├── api/          # NestJS Backend
│   │   ├── src/
│   │   │   ├── auth/        # Auth module (local + Google OAuth)
│   │   │   ├── post/        # Post CRUD GraphQL resolvers
│   │   │   ├── comment/     # Comment resolvers
│   │   │   ├── like/        # Like/Unlike resolvers
│   │   │   └── user/        # User resolvers
│   │   └── prisma/
│   │       └── schema.prisma
│   │
│   └── front/        # Next.js 15 Frontend
│       └── src/
│           ├── app/         # App Router pages & layouts
│           ├── components/  # Reusable UI components
│           └── lib/         # Server Actions, GraphQL queries, session utils
│
├── turbo.json
└── package.json
```

### Communication Strategy

The frontend and backend communicate using a **hybrid model** chosen deliberately for each use case:

| Use Case | Protocol | Reason |
|---|---|---|
| Blog CRUD, Comments, Likes, Auth | **GraphQL** | Efficient, typed, single-endpoint data fetching |
| Google OAuth Login | **REST** | Required for browser redirect-based OAuth 2.0 flow |
| Image Uploads | **REST (Supabase SDK)** | Binary file handling is not suited for GraphQL |

---

## 🗃️ Data Model

```prisma
User      ─── has many ──► Posts
              has many ──► Comments
              has many ──► Likes

Post      ─── belongs to ► User (author)
              has many ──► Comments
              has many ──► Likes
              has many ──► Tags

Comment   ─── belongs to ► Post
              belongs to ► User

Like      ─── belongs to ► Post (unique per user)
              belongs to ► User
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js `>= 18`
- npm `>= 10`

### 1. Clone the repository

```bash
git clone https://github.com/your-username/NestJS-NextJS-blog-turborepo.git
cd NestJS-NextJS-blog-turborepo
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

**Backend** (`apps/api/.env`):

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-strong-jwt-secret"
JWT_EXPIRES_IN="7d"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GOOGLE_CALLBACK_URL="http://localhost:3001/auth/google/callback"
```

**Frontend** (`apps/front/.env`):

```env
NEXT_PUBLIC_API_URL="http://localhost:3001"
NEXT_PUBLIC_SUPABASE_URL="your-supabase-project-url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
SESSION_SECRET="your-strong-session-secret"
```

### 4. Set up the database

```bash
cd apps/api
npx prisma generate
npx prisma migrate dev --name init
npm run db:seed      # Optional: seed with sample data
```

### 5. Run in development mode

From the **project root**:

```bash
npm run dev
```

This starts both apps in parallel via Turborepo:

| Service | URL |
|---|---|
| **Frontend** | http://localhost:3000 |
| **Backend** (API + GraphQL Playground) | http://localhost:3001/graphql |

---

## 📋 Available Scripts

From the project root:

| Command | Description |
|---|---|
| `npm run dev` | Start both apps in parallel (hot reload) |
| `npm run build` | Build both apps for production |
| `npm run lint` | Lint all packages via Turborepo |

From `apps/api`:

| Command | Description |
|---|---|
| `npx prisma studio` | Open Prisma's visual database browser |
| `npx prisma migrate dev` | Apply schema migrations |
| `npm run db:seed` | Seed the database with sample data |

---

## 🔑 Authentication Flow

### Local Authentication
```
Client ──► POST /graphql (signIn mutation)
           ──► NestJS validates credentials with Argon2
           ──► Issues JWT
           ──► Stores JWT in encrypted cookie
           ──► Next.js reads cookie via iron-session
```

### Google OAuth
```
Client ──► GET /auth/google/login          (NestJS REST)
        ◄── Redirect to Google consent page
        ──► GET /auth/google/callback       (NestJS REST)
           ──► Passport.js verifies token
           ──► Issues JWT → encrypted cookie
           ──► Redirects to Next.js frontend
```

---

## 🌐 GraphQL API

The full GraphQL schema is available at **`http://localhost:3001/graphql`** when running locally.

Key operations:

| Type | Name | Description |
|---|---|---|
| **Query** | `posts` | Paginated list of published posts |
| **Query** | `post(id)` | Single post by ID |
| **Query** | `userPosts` | Current user's posts (auth required) |
| **Query** | `postLikeData(id)` | Like count + user liked status |
| **Mutation** | `createUser` | Register new account |
| **Mutation** | `signIn` | Authenticate and issue session |
| **Mutation** | `createPost` | Create a new post (auth required) |
| **Mutation** | `updatePost` | Edit an existing post (auth required) |
| **Mutation** | `deletePost` | Remove a post (auth required) |
| **Mutation** | `saveComment` | Add a comment to a post |
| **Mutation** | `likePost` | Like a post |
| **Mutation** | `unLikePost` | Remove a like |

---

## 📸 Screenshots

### 🏠 Landing Page

![DevFlow Blog Landing Page](./apps/blog%20screenshot.png)

> *Run the project locally and navigate to `http://localhost:3000` to see the live UI.*

| Page | Description |
|---|---|
| `/` | Hero landing page with animated dark nebula background and publication grid |
| `/auth/signin` | Glassmorphic sign-in card with Google OAuth |
| `/blog/[slug]/[id]` | Full-width widescreen article view with comments |
| `/user/posts` | Creator dashboard with status badges and pagination |
| `/user/create-post` | Publishing editor with image upload and tag support |
---

## 📄 License

This project is licensed under the **ISC License**.
