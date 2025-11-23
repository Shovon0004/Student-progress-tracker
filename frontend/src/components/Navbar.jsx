import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, User, LogOut, BookOpen, LayoutDashboard, FileText, CheckSquare, UserCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        if (user) {
            fetchNotifications();
        }
    }, [user]);

    const fetchNotifications = async () => {
        try {
            const token = localStorage.getItem('token');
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

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <nav style={{
            background: 'var(--primary-bg)',
            borderBottom: '3px solid var(--primary-border)',
            boxShadow: '0 3px 0px 0px var(--primary-shadow)',
            padding: '1rem 2rem'
        }}>
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2" style={{ textDecoration: 'none' }}>
                    <div style={{
                        background: 'var(--primary-button)',
                        padding: '8px 16px',
                        borderRadius: '10px',
                        border: '2px solid var(--primary-border)',
                        boxShadow: '2px 2px 0px 0px var(--primary-shadow)'
                    }}>
                        <span style={{
                            fontSize: '1.5rem',
                            fontWeight: '900',
                            color: 'white',
                            letterSpacing: '0.5px'
                        }}>
                            📚 Academic Tracker
                        </span>
                    </div>
                </Link>

                {/* Navigation Links */}
                <div className="flex items-center gap-6">
                    {user.role === 'STUDENT' && (
                        <>
                            <NavLink to="/student-dashboard" icon={<LayoutDashboard size={18} />}>Dashboard</NavLink>
                            <NavLink to="/library" icon={<BookOpen size={18} />}>Library</NavLink>
                        </>
                    )}
                    {user.role === 'TEACHER' && (
                        <NavLink to="/teacher-dashboard" icon={<LayoutDashboard size={18} />}>Dashboard</NavLink>
                    )}
                    {user.role === 'PARENT' && (
                        <NavLink to="/parent-dashboard" icon={<LayoutDashboard size={18} />}>Dashboard</NavLink>
                    )}

                    {/* Notifications */}
                    <div className="relative">
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            style={{
                                background: 'white',
                                border: '2px solid var(--primary-border)',
                                borderRadius: '10px',
                                padding: '8px 12px',
                                cursor: 'pointer',
                                boxShadow: '2px 2px 0px 0px var(--primary-shadow)',
                                transition: 'all 0.3s ease',
                                position: 'relative'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(2px)';
                                e.currentTarget.style.boxShadow = '1px 1px 0px 0px var(--primary-shadow)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '2px 2px 0px 0px var(--primary-shadow)';
                            }}
                        >
                            <Bell size={18} color="var(--primary-border)" />
                            {unreadCount > 0 && (
                                <span style={{
                                    position: 'absolute',
                                    top: '-5px',
                                    right: '-5px',
                                    background: 'var(--primary-button)',
                                    color: 'white',
                                    borderRadius: '50%',
                                    width: '20px',
                                    height: '20px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '11px',
                                    fontWeight: '800',
                                    border: '2px solid var(--primary-border)'
                                }}>
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        {showNotifications && (
                            <div style={{
                                position: 'absolute',
                                right: '0',
                                top: '50px',
                                width: '300px',
                                maxHeight: '400px',
                                overflowY: 'auto',
                                background: 'var(--primary-bg)',
                                border: '2px solid var(--primary-border)',
                                borderRadius: '15px',
                                boxShadow: '3px 4px 0px 1px var(--primary-shadow)',
                                zIndex: 1000
                            }}>
                                <div style={{ padding: '15px', borderBottom: '2px solid var(--primary-border)' }}>
                                    <h3 style={{ margin: 0, fontWeight: '800', color: 'var(--primary-border)' }}>Notifications</h3>
                                </div>
                                {notifications.length === 0 ? (
                                    <p style={{ padding: '15px', color: '#666', textAlign: 'center' }}>No notifications</p>
                                ) : (
                                    notifications.map(notif => (
                                        <div key={notif.id} style={{
                                            padding: '12px 15px',
                                            borderBottom: '1px solid #ddd',
                                            background: notif.read ? 'transparent' : 'rgba(222, 84, 153, 0.1)'
                                        }}>
                                            <p style={{ margin: 0, fontSize: '14px', color: 'var(--primary-border)', fontWeight: notif.read ? '400' : '600' }}>
                                                {notif.message}
                                            </p>
                                            <small style={{ color: '#666' }}>
                                                {new Date(notif.createdAt).toLocaleString()}
                                            </small>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}
                    </div>

                    {/* User Profile */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        paddingLeft: '20px',
                        borderLeft: '3px solid var(--primary-border)'
                    }}>
                        <Link to="/profile" style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            textDecoration: 'none',
                            transition: 'opacity 0.3s ease'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--primary-border)' }}>{user.name}</span>
                                <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--primary-button)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{user.role}</span>
                            </div>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: 'white',
                                border: '2px solid var(--primary-border)',
                                boxShadow: '2px 2px 0px 0px var(--primary-shadow)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden'
                            }}>
                                {user.profileImage ? (
                                    <img
                                        src={`http://localhost:8080/api/notes/download/${user.profileImage}`}
                                        alt="Profile"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <User size={20} color="var(--primary-border)" />
                                )}
                            </div>
                        </Link>
                        <button
                            onClick={handleLogout}
                            style={{
                                background: 'var(--primary-button)',
                                border: '2px solid var(--primary-border)',
                                borderRadius: '10px',
                                padding: '8px 12px',
                                cursor: 'pointer',
                                boxShadow: '2px 2px 0px 0px var(--primary-shadow)',
                                transition: 'all 0.3s ease',
                                color: 'white'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(2px)';
                                e.currentTarget.style.boxShadow = '1px 1px 0px 0px var(--primary-shadow)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '2px 2px 0px 0px var(--primary-shadow)';
                            }}
                            title="Logout"
                        >
                            <LogOut size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

const NavLink = ({ to, icon, children }) => (
    <Link
        to={to}
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 16px',
            background: 'white',
            border: '2px solid var(--primary-border)',
            borderRadius: '10px',
            textDecoration: 'none',
            color: 'var(--primary-border)',
            fontWeight: '700',
            fontSize: '14px',
            boxShadow: '2px 2px 0px 0px var(--primary-shadow)',
            transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(2px)';
            e.currentTarget.style.boxShadow = '1px 1px 0px 0px var(--primary-shadow)';
            e.currentTarget.style.background = 'var(--primary-button)';
            e.currentTarget.style.color = 'white';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '2px 2px 0px 0px var(--primary-shadow)';
            e.currentTarget.style.background = 'white';
            e.currentTarget.style.color = 'var(--primary-border)';
        }}
    >
        {icon}
        <span>{children}</span>
    </Link>
);

export default Navbar;
