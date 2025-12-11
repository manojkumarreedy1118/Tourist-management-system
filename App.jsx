import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import AddDestination from './pages/AddDestination';
import EditDestination from './pages/EditDestination';
import Packages from './pages/Packages';
import Bookings from './pages/Bookings';

function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col">
                <Navbar />

                <main className="flex-1">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/destinations" element={<Destinations />} />
                        <Route path="/destinations/add" element={<AddDestination />} />
                        <Route path="/destinations/edit/:id" element={<EditDestination />} />
                        <Route path="/packages" element={<Packages />} />
                        <Route path="/bookings" element={<Bookings />} />
                    </Routes>
                </main>

                <Footer />

                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="dark"
                    toastClassName="bg-slate-800/90 backdrop-blur-xl"
                />
            </div>
        </Router>
    );
}

export default App;
