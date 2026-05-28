import { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Briefcase, FileText, PieChart, Trash2, ShieldCheck, AlertCircle } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const statsRes = await axios.get('/api/admin/dashboard');
                const usersRes = await axios.get('/api/admin/users');
                setStats(statsRes.data.data);
                setUsers(usersRes.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAdminData();
    }, []);

    const handleDeleteUser = async (id) => {
        if (window.confirm('Are you sure you want to delete this user? This will remove all their data.')) {
            try {
                await axios.delete(`/api/admin/users/${id}`);
                setUsers(users.filter(user => user._id !== id));
            } catch (err) {
                alert('Failed to delete user');
            }
        }
    };

    if (loading) return <div className="text-center py-20 animate-pulse">Loading Admin Dashboard...</div>;

    return (
        <div className="space-y-10">
            <h1 className="text-3xl font-bold flex items-center gap-3">
                <ShieldCheck className="text-primary" size={32} /> Admin Control Panel
            </h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Total Students', value: stats.totalStudents, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
                    { label: 'Total Recruiters', value: stats.totalRecruiters, icon: Briefcase, color: 'text-green-600', bg: 'bg-green-100' },
                    { label: 'Active Jobs', value: stats.totalJobs, icon: FileText, color: 'text-purple-600', bg: 'bg-purple-100' },
                    { label: 'Applications', value: stats.totalApplications, icon: PieChart, color: 'text-orange-600', bg: 'bg-orange-100' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <div className={`${stat.bg} ${stat.color} p-3 rounded-xl w-fit mb-4`}>
                            <stat.icon size={24} />
                        </div>
                        <p className="text-gray-500 text-sm font-bold uppercase tracking-wider">{stat.label}</p>
                        <h3 className="text-3xl font-black mt-1">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* User Management */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold">Manage All Users</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-bold text-gray-700">Name</th>
                                <th className="px-6 py-4 font-bold text-gray-700">Email</th>
                                <th className="px-6 py-4 font-bold text-gray-700">Role</th>
                                <th className="px-6 py-4 font-bold text-gray-700 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {users.map((user) => (
                                <tr key={user._id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-4 font-bold">{user.name}</td>
                                    <td className="px-6 py-4 text-gray-600">{user.email}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                            user.role === 'admin' ? 'bg-purple-100 text-purple-600' : 
                                            user.role === 'recruiter' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                                        }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-center">
                                            {user.role !== 'admin' && (
                                                <button 
                                                    onClick={() => handleDeleteUser(user._id)}
                                                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
