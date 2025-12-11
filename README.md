# 🌍 Tourist Management System

A modern, full-stack tourist management application built with React, Vite, TailwindCSS, and JSON Server. Features a stunning glassmorphism UI with complete CRUD operations for destinations, packages, and bookings.

![Tourist Management System](https://img.shields.io/badge/React-18.2.0-blue) ![Vite](https://img.shields.io/badge/Vite-5.0.8-purple) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3.6-cyan)

## ✨ Features

### 🎨 **Stunning Glassmorphism UI**
- Modern glassy design with backdrop blur effects
- Cool color palette (slate, indigo, purple, cyan)
- Smooth animations and hover effects
- Fully responsive design

### 🏖️ **Destinations Management**
- View all destinations in a beautiful card grid
- Search destinations by name or country
- Add new destinations with images and details
- Edit existing destinations
- Delete destinations with confirmation

### 📦 **Packages Management**
- Create tour packages linked to destinations
- Specify days, nights, price, and activities
- Edit and delete packages
- View packages in organized cards

### 📅 **Bookings Management**
- Create customer bookings
- Track customer details, destination, and travel dates
- Manage number of travelers
- Delete bookings

### 🚀 **Technical Features**
- Full CRUD operations with Axios
- JSON Server as backend
- React Router for navigation
- Toast notifications for user feedback
- Loading spinners for async operations
- Form validation
- Responsive design for all devices

## 📂 Project Structure

```
tourist-management-system/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky glassmorphism navbar
│   │   ├── Footer.jsx          # Footer with social links
│   │   ├── GlassCard.jsx       # Reusable glass card component
│   │   └── LoadingSpinner.jsx  # Animated loading spinner
│   ├── pages/
│   │   ├── Home.jsx            # Landing page with hero section
│   │   ├── Destinations.jsx    # Destinations listing
│   │   ├── AddDestination.jsx  # Add destination form
│   │   ├── EditDestination.jsx # Edit destination form
│   │   ├── Packages.jsx        # Packages CRUD
│   │   └── Bookings.jsx        # Bookings management
│   ├── services/
│   │   └── api.js              # Axios API service layer
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles with Tailwind
├── db.json                     # JSON Server database
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start JSON Server (Backend)

Open a terminal and run:

```bash
npm run server
```

This will start the JSON Server on `http://localhost:5000`

### Step 3: Start Development Server (Frontend)

Open another terminal and run:

```bash
npm run dev
```

This will start the Vite development server, typically on `http://localhost:5173`

### Step 4: Open in Browser

Navigate to the URL shown in your terminal (usually `http://localhost:5173`)

## 📋 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run server` | Start JSON Server on port 5000 |

## 🔌 API Endpoints

The JSON Server provides the following endpoints:

### Destinations
- `GET /destinations` - Get all destinations
- `GET /destinations/:id` - Get single destination
- `POST /destinations` - Create new destination
- `PUT /destinations/:id` - Update destination
- `DELETE /destinations/:id` - Delete destination

### Packages
- `GET /packages` - Get all packages
- `GET /packages/:id` - Get single package
- `POST /packages` - Create new package
- `PUT /packages/:id` - Update package
- `DELETE /packages/:id` - Delete package

### Bookings
- `GET /bookings` - Get all bookings
- `GET /bookings/:id` - Get single booking
- `POST /bookings` - Create new booking
- `PUT /bookings/:id` - Update booking
- `DELETE /bookings/:id` - Delete booking

## 🎨 Design System

### Color Palette
- **Primary**: Slate (#0f172a, #1e293b, #334155, #64748b)
- **Accent**: Indigo → Purple → Cyan gradient
- **Background**: Dark gradient (slate-900 → purple-900)

### Glassmorphism Effects
- `backdrop-blur-xl` for blur effect
- `bg-white/10` for transparency
- `shadow-lg shadow-black/20` for depth
- `rounded-2xl` for smooth corners

### Animations
- **fadeIn**: Smooth fade-in effect (0.6s)
- **slideUp**: Slide up with fade (0.5s)
- **Hover**: Scale and translate effects

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🧩 Key Components

### GlassCard
Reusable glassmorphism card component with optional hover effects.

```jsx
<GlassCard hover={true}>
  {/* Your content */}
</GlassCard>
```

### Navbar
Sticky navigation with glassmorphism, responsive mobile menu, and active link highlighting.

### LoadingSpinner
Animated dual-ring spinner for loading states.

## 🌟 Features Showcase

### Home Page
- Full-screen hero section with animated background
- Featured destinations grid
- Statistics section
- Call-to-action buttons

### Destinations
- Search functionality
- Grid layout with images
- Edit and delete actions
- Add new destination button

### Packages
- Inline form for adding/editing
- Destination dropdown (linked by ID)
- Activities as comma-separated tags
- Responsive card grid

### Bookings
- Booking form with validation
- Email validation
- Date picker (future dates only)
- Comprehensive booking cards

## 🔧 Technologies Used

- **Frontend Framework**: React 18.2.0
- **Build Tool**: Vite 5.0.8
- **Styling**: TailwindCSS 3.3.6
- **Routing**: React Router DOM 6.20.0
- **HTTP Client**: Axios 1.6.2
- **Icons**: React Icons 4.12.0
- **Notifications**: React Toastify 9.1.3
- **Backend**: JSON Server 0.17.4

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

### Deploy Backend
For production, replace JSON Server with a real backend (Node.js, Express, MongoDB, etc.)

## 📝 Sample Data

The `db.json` file includes sample data for:
- 6 destinations (Santorini, Bali, Machu Picchu, Dubai, Maldives, Paris)
- 4 packages with various activities
- 3 sample bookings

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**TouristHub Team**

---

Made with ❤️ using React, Vite, and TailwindCSS

## 🎯 Future Enhancements

- [ ] User authentication and authorization
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Reviews and ratings system
- [ ] Image upload functionality
- [ ] Advanced search and filters
- [ ] Booking calendar view
- [ ] Multi-language support
- [ ] Dark/Light mode toggle
- [ ] Export bookings to PDF/CSV

---

**Enjoy exploring the world! 🌍✈️**
