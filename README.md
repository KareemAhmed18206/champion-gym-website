# 🏋️ Champion Gym Website

A comprehensive, modern gym website for **Champion Gym** located in Ismailia Governorate, Egypt. Built with React, TypeScript, and Material-UI, featuring a complete membership management system, user dashboards, admin panel, and stunning 3D animations.

## ✨ Features

### 🎯 Core Functionality
- **Multi-tier Membership Plans**: Monthly, Quarterly, Semi-Annual, Annual, and Two-Month subscriptions
- **User Dashboard**: Members can view active subscriptions, track remaining days, and manage their membership
- **Pause/Resume System**: Members can pause their subscription for up to 7 days per month with automatic resumption
- **Admin Panel**: Complete control over member profiles, subscriptions, discounts, and website management
- **Guest Invitations**: Special system for loyal members to invite guests

### 🏢 Facilities Showcase
- **Fitness & Cardio**: Modern cardio equipment and training areas
- **Weight Training**: 3 machines per exercise type for comprehensive strength training
- **Wellness Zone**: Sauna, Spa, Massage rooms, and Jacuzzi
- **High-quality imagery**: Professional photos showcasing all facilities

### 🎨 Design & UX
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Modern UI/UX**: Clean, professional design with intuitive navigation
- **3D Effects & Animations**: Engaging visual effects using Motion (Framer Motion)
- **Material Design**: Leveraging Material-UI components for consistency
- **Dark-themed Hero**: Impactful hero section with training imagery

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.3.1
- **Language**: TypeScript
- **Routing**: React Router DOM 7.13.0
- **UI Library**: Material-UI (MUI) 7.3.5
- **Styling**: Tailwind CSS 4.1.12
- **Animations**: Motion (Framer Motion) 12.23.24
- **Icons**: Lucide React & MUI Icons
- **Build Tool**: Vite 6.3.5
- **Package Manager**: pnpm

### Additional Libraries
- **Form Management**: React Hook Form 7.55.0
- **UI Components**: Radix UI primitives
- **Charts**: Recharts 2.15.2
- **Notifications**: Sonner 2.0.3
- **Carousels**: React Slick 0.31.0
- **Date Handling**: date-fns 3.6.0

## 📦 Installation

### Prerequisites
- Node.js 16.x or higher
- pnpm (recommended) or npm

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/KareemAhmed18206/champion-gym-website.git
   cd champion-gym-website
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start development server**
   ```bash
   pnpm run dev
   # or
   npm run dev
   ```

4. **Build for production**
   ```bash
   pnpm run build
   # or
   npm run build
   ```

## 🚀 Usage

### Demo Accounts

**Member Account:**
- Email: `member@champion.com`
- Password: `member123`

**Admin Account:**
- Email: `admin@champion.com`
- Password: `admin123`

### Navigation
- **Home** (`/`): Landing page with hero section and gym overview
- **Pricing** (`/pricing`): View all membership plans and subscribe
- **Facilities** (`/facilities`): Explore gym equipment and amenities
- **Login** (`/login`): Member and admin authentication
- **User Dashboard** (`/dashboard`): Member subscription management
- **Admin Panel** (`/admin`): Complete administrative control

## 📁 Project Structure

```
champion-gym-website/
├── src/
│   ├── app/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── ui/          # shadcn/ui and Radix UI components
│   │   │   ├── figma/       # Figma-related components
│   │   │   └── Navigation.tsx
│   │   ├── contexts/        # React Context providers
│   │   │   └── AuthContext.tsx
│   │   ├── pages/           # Page components
│   │   │   ├── HomePage.tsx
│   │   │   ├── PricingPage.tsx
│   │   │   ├── FacilitiesPage.tsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── UserDashboard.tsx
│   │   │   └── AdminDashboard.tsx
│   │   └── App.tsx          # Main app component with routing
│   └── styles/              # CSS and Tailwind styles
│       ├── globals.css
│       ├── theme.css
│       └── fonts.css
├── guidelines/              # Design system guidelines
├── package.json
├── vite.config.ts
└── README.md
```

## 🎨 Color Scheme

The website uses a professional fitness-oriented color palette:
- **Primary**: Blue tones for trust and professionalism
- **Accent**: Vibrant highlights for CTAs and important elements
- **Background**: Dark themed for modern gym aesthetic
- **Text**: High contrast for readability

## 🔐 Authentication & Data Storage

Currently, the application uses **localStorage** for demo purposes. For production deployment, you should:
- Integrate a backend API (Node.js, Django, Laravel, etc.)
- Implement proper authentication (JWT, OAuth, etc.)
- Use a database (PostgreSQL, MongoDB, MySQL, etc.)
- Add server-side validation and security measures

## 🌟 Key Features in Detail

### Membership Management
- Real-time subscription status tracking
- Automatic expiration calculations
- Flexible pause/resume functionality with date tracking
- Multiple payment plan options

### Admin Dashboard
- Member overview and statistics
- Subscription management and modifications
- Discount system for loyal members
- Guest invitation tracking
- Complete CRUD operations for members

### User Dashboard
- Active subscription display with remaining days
- Pause/resume controls with 7-day monthly limit
- Subscription history
- Personal profile management

## 🤝 Contributing

Contributions are welcome! If you'd like to improve this project:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Kareem Ahmed**
- GitHub: [@KareemAhmed18206](https://github.com/KareemAhmed18206)

## 🏢 About Champion Gym

Champion Gym is a premier fitness facility located in Ismailia Governorate, Egypt, offering state-of-the-art equipment, professional training, and comprehensive wellness services.

---

## 📞 Contact

For questions, suggestions, or support, please open an issue on GitHub.

---

**Built with ❤️ for Champion Gym**
