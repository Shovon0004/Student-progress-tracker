import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Bell } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';

const Navbar = () => {
    const { user, token, logout } = useAuth();
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        if (user && token) {
            fetchNotifications();
        }
    }, [user, token]);

    const fetchNotifications = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/notifications/user/${user.userId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNotifications(response.data);
        } catch (error) {
            console.error("Error fetching notifications", error);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    return (
        <nav className="bg-white shadow-md p-4 relative z-50">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold text-blue-600">
                    Academic Tracker
                </Link>
                <div className="flex items-center gap-4">

                    {/* Notifications */}
                    <div className="relative">
                        <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-1 rounded-full hover:bg-gray-100">
                            <Bell size={20} />
                            {notifications.some(n => !n.read) && (
                                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                            )}
                        </button>

                        {showNotifications && (
                            <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5">
                                <div className="px-4 py-2 border-b text-sm font-semibold text-gray-700">Notifications</div>
                                {notifications.length === 0 ? (
                                    <div className="px-4 py-2 text-sm text-gray-500">No notifications</div>
                                ) : (
                                    notifications.map(notification => (
                                        <div key={notification.id} className={`px-4 py-3 text-sm border-b hover:bg-gray-50 ${!notification.read ? 'bg-blue-50' : ''}`}>
                                            <p className="text-gray-800">{notification.message}</p>
                                            <p className="text-xs text-gray-500 mt-1">{new Date(notification.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        <User size={20} />
                        <span className="font-medium">{user.name} ({user.role})</span>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-1 text-red-500 hover:text-red-700"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
