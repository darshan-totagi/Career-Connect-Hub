import { useState, useEffect } from 'react';
import axios from 'axios';
import { Briefcase, Clock, CheckCircle, XCircle, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const res = await axios.get('/api/applications/myapplications');
                setApplications(res.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchApplications();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Selected': return 'bg-green-100 text-green-600';
            case 'Shortlisted': return 'bg-blue-100 text-blue-600';
            case 'Rejected': return 'bg-red-100 text-red-600';
            default: return 'bg-yellow-100 text-yellow-600';
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">My Applications</h1>
                <Link to="/jobs" className="text-primary font-bold hover:underline flex items-center gap-1">
                    Find more jobs <ChevronRight size={20} />
                </Link>
            </div>

            {loading ? (
                <div className="space-y-4">
                    {[1, 2, 3].map(i => <div key={i} className="h-24 bg-white rounded-2xl animate-pulse"></div>)}
                </div>
            ) : applications.length > 0 ? (
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-bold text-gray-700">Job Title</th>
                                <th className="px-6 py-4 font-bold text-gray-700">Company</th>
                                <th className="px-6 py-4 font-bold text-gray-700">Date Applied</th>
                                <th className="px-6 py-4 font-bold text-gray-700">Status</th>
                                <th className="px-6 py-4 font-bold text-gray-700">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {applications.map((app) => (
                                <tr key={app._id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-6 font-bold">{app.jobId?.title}</td>
                                    <td className="px-6 py-6 text-gray-600">{app.jobId?.company}</td>
                                    <td className="px-6 py-6 text-gray-500">
                                        {new Date(app.appliedAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-6">
                                        <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(app.status)}`}>
                                            {app.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-6">
                                        <Link to={`/jobs/${app.jobId?._id}`} className="text-primary font-bold hover:text-blue-700 transition">
                                            View Job
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                    <Briefcase size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-xl font-bold text-gray-400">You haven't applied to any jobs yet.</h3>
                    <Link to="/jobs" className="mt-4 inline-block bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition">
                        Browse Jobs
                    </Link>
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
