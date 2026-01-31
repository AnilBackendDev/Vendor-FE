# Vendor-FE

**QuickOnboardAI Vendor Frontend Application**

A modern vendor management platform for service providers to manage their operations, track orders, and grow their business.

---

## 🚀 Features

### 🏢 Core Features
- **Vendor Dashboard**: Comprehensive overview of business metrics
- **Order Management**: Track and manage orders efficiently
- **Service Management**: Manage service offerings and pricing
- **Performance Analytics**: Insights into business performance
- **Secure Authentication**: Enterprise-grade login system

### 📊 Dashboard Features
- Real-time order tracking
- Revenue analytics
- Growth metrics
- Recent activity feed
- Quick action buttons

---

## 🛠️ Tech Stack

- **Framework**: React 18.3.1
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui (Radix UI)
- **Routing**: React Router v6
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form + Zod
- **Backend**: Supabase (Ready)
- **Authentication**: Supabase Auth (Ready)

---

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn or bun
- Supabase account (for backend integration)

---

## 🔧 Installation

1. **Navigate to the project**
```bash
cd /Users/credr/Desktop/QuickOnboardAI/Vendor-FE
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_BASE_URL=your_backend_api_url
```

4. **Run the development server**
```bash
npm run dev
```

The application will start at `http://localhost:5175`

---

## 📁 Project Structure

```
Vendor-FE/
├── public/               # Static assets
├── src/
│   ├── assets/          # Images, fonts, etc.
│   ├── components/      # Reusable components
│   │   ├── ui/         # shadcn/ui components
│   │   └── common/     # Shared components
│   ├── contexts/        # React contexts
│   ├── hooks/           # Custom React hooks
│   ├── integrations/    # External service integrations
│   │   └── supabase/   # Supabase client
│   ├── lib/             # Utility functions
│   ├── pages/           # Page components
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx          # Main app component with routing
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── .env                 # Environment variables
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
└── tailwind.config.ts   # TailwindCSS configuration
```

---

## 🎯 Available Routes

| Route | Description |
|-------|-------------|
| `/` | Vendor landing page |
| `/login` | Vendor login |
| `/dashboard` | Vendor dashboard |

---

## 🔨 Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

---

## 🧪 Linting

```bash
npm run lint
```

---

## 🌐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_SUPABASE_URL` | Supabase project URL | Yes |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `VITE_API_BASE_URL` | Backend API base URL | Yes |

---

## 🎨 Design System

The application uses a modern indigo/purple color scheme:
- **Primary Gradient**: `from-indigo-600 to-purple-600`
- **Background**: `from-blue-50 via-indigo-50 to-purple-50`
- **Accent**: Blue, Cyan, Purple, Pink gradients

### UI Features
- Modern glassmorphism effects
- Smooth animations and transitions
- Responsive card-based layouts
- Tab-based navigation
- Toast notifications
- Modal dialogs

---

## 🔐 Authentication

**Demo Credentials** (for development):
- **Email**: vendor@example.com
- **Password**: vendor123

Production authentication will be integrated with Supabase Auth.

---

## 📱 Responsive Design

The application is fully responsive:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1440px+)

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the dist/ folder
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5175
CMD ["npm", "run", "preview"]
```

---

## 📝 Planned Features

### Phase 1 (Current)
- ✅ Landing page
- ✅ Login system
- ✅ Basic dashboard

### Phase 2 (Next)
- ⏳ Service management
- ⏳ Order tracking system
- ⏳ Invoice generation
- ⏳ Customer management

### Phase 3 (Future)
- ⏳ Advanced analytics
- ⏳ Payment integration
- ⏳ Multi-vendor collaboration
- ⏳ Mobile app

---

## 🤝 Contributing

This is a private repository for QuickOnboardAI. For contributions:

1. Create a feature branch
2. Make your changes
3. Submit a pull request
4. Wait for code review

---

## 📄 License

Private and Proprietary - QuickOnboardAI © 2026

---

## 👥 Support

For support, contact the development team or create an issue in the repository.

---

**Version**: 1.0.0  
**Last Updated**: January 31, 2026
# Vendor-FE
