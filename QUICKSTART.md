# 🚀 Quick Start Guide - Tourist Management System

## ✅ Project Setup Complete!

All files have been created successfully. Follow these steps to run the application:

## 📋 Step-by-Step Instructions

### Step 1: Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

This will install all required dependencies including:
- React & React DOM
- Vite
- TailwindCSS
- React Router DOM
- Axios
- React Icons
- React Toastify
- JSON Server

**Note**: Installation may take 2-3 minutes depending on your internet connection.

### Step 2: Start the Backend Server

After installation completes, open a **NEW terminal window** and run:

```bash
npm run server
```

You should see:
```
JSON Server is running on http://localhost:5000
```

**Keep this terminal window open!** This is your backend server.

### Step 3: Start the Frontend Development Server

Open **ANOTHER terminal window** (so you have 2 terminals running) and run:

```bash
npm run dev
```

You should see something like:
```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 4: Open in Browser

Click on the URL shown (usually `http://localhost:5173`) or manually open your browser and navigate to:

```
http://localhost:5173
```

## 🎉 You're All Set!

You should now see the Tourist Management System with:
- ✨ Beautiful glassmorphism UI
- 🏖️ Featured destinations on the home page
- 🧭 Working navigation
- 📦 All CRUD operations functional

## 🔍 What to Try

1. **Home Page**: See the hero section and featured destinations
2. **Destinations**: View all destinations, search, add new ones, edit, or delete
3. **Packages**: Create tour packages linked to destinations
4. **Bookings**: Make customer bookings

## ⚠️ Troubleshooting

### Port Already in Use

If you see "Port 5173 is already in use", either:
- Close the other application using that port
- Or Vite will automatically use the next available port (5174, 5175, etc.)

### JSON Server Port Issue

If port 5000 is in use, edit `package.json` and change:
```json
"server": "json-server --watch db.json --port 5001"
```

Then update `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5001';
```

### Dependencies Not Installing

Make sure you have Node.js installed:
```bash
node --version
npm --version
```

If not installed, download from: https://nodejs.org/

## 📁 Project Structure

```
tourist-management-system/
├── src/
│   ├── components/     # Reusable components
│   ├── pages/          # Page components
│   ├── services/       # API services
│   ├── App.jsx         # Main app
│   └── index.css       # Global styles
├── db.json             # Database
├── package.json        # Dependencies
└── README.md           # Full documentation
```

## 🎨 Features Included

✅ Glassmorphism UI with backdrop blur
✅ Cool gradient color scheme (indigo/purple/cyan)
✅ Responsive design (mobile, tablet, desktop)
✅ Full CRUD for Destinations
✅ Full CRUD for Packages
✅ Full CRUD for Bookings
✅ Search functionality
✅ Form validation
✅ Toast notifications
✅ Loading spinners
✅ Smooth animations
✅ React Router navigation
✅ Sample data included

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: TailwindCSS (glassmorphism)
- **Routing**: React Router DOM
- **HTTP**: Axios
- **Backend**: JSON Server
- **Icons**: React Icons
- **Notifications**: React Toastify

## 📝 Next Steps

After running the app:
1. Explore the existing destinations
2. Try adding a new destination
3. Create packages for destinations
4. Make some test bookings
5. Test the search functionality
6. Try editing and deleting items

## 💡 Tips

- Keep both terminal windows open while developing
- Changes to code will auto-reload (Hot Module Replacement)
- Data persists in `db.json` file
- Check browser console for any errors

---

**Need help?** Check the full README.md for detailed documentation!

**Enjoy building! 🌍✈️**
