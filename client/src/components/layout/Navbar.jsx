import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, User, Briefcase, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="bg-white shadow-sm border-b border-gray-100 py-4 px-4 md:px-8 flex justify-between items-center sticky top-0 z-50 w-full">
            <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
                    <Briefcase className="w-8 h-8" />
                    <span className="hidden sm:inline">JobPortal</span>
                </Link>

                <div className="flex items-center gap-3 md:gap-6">
                    <Link to="/jobs" className="text-gray-600 hover:text-primary transition font-medium text-sm md:text-base">Browse Jobs</Link>
                    
                    {user ? (
                        <>
                            <Link 
                                to={user.role === 'admin' ? '/admin' : user.role === 'recruiter' ? '/recruiter' : '/dashboard'} 
                                className="text-gray-600 hover:text-primary flex items-center gap-1 font-medium text-sm md:text-base"
                            >
                                <LayoutDashboard size={18} />
                                <span className="hidden md:inline">Dashboard</span>
                            </Link>
                            <Link to="/profile" className="text-gray-600 hover:text-primary flex items-center gap-1 font-medium text-sm md:text-base">
                                <User size={18} />
                                <span className="hidden md:inline">Profile</span>
                            </Link>
                            <button 
                                onClick={logout}
                                className="bg-red-500 text-white px-3 py-1.5 md:px-4 md:py-2 rounded-lg hover:bg-red-600 transition flex items-center gap-1 font-medium text-sm md:text-base"
                            >
                                <LogOut size={18} />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-gray-600 hover:text-primary font-medium text-sm md:text-base">Login</Link>
                            <Link to="/register" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition font-medium text-sm md:text-base">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
