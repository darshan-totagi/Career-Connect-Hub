import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Users, Briefcase, FileText, CheckCircle, XCircle, ChevronRight, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const RecruiterDashboard = () => {
    const { user } = useAuth();
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('jobs');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const jobsRes = await axios.get('/api/jobs');
                const appsRes = await axios.get('/api/applications/recruiter');
                
                if (user) {
                    setJobs(jobsRes.data.data.filter(job => job.postedBy._id === user._id || job.postedBy === user._id));
                }
                setApplications(appsRes.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    const handleDeleteJob = async (id) => {
        if (window.confirm('Are you sure you want to delete this job?')) {
            try {
                await axios.delete(`/api/jobs/${id}`);
                setJobs(jobs.filter(job => job._id !== id));
            } catch (err) {
                alert('Failed to delete job');
            }
        }
    };

    const handleStatusUpdate = async (appId, status) => {
        try {
            await axios.put(`/api/applications/${appId}/status`, { status });
            setApplications(applications.map(app => app._id === appId ? { ...app, status } : app));
        } catch (err) {
            alert('Failed to update status');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Recruiter Dashboard</h1>
                <Link to="/post-job" className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-600 transition flex items-center gap-2 shadow-lg shadow-blue-200">
                    <Plus size={20} /> Post New Job
                </Link>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b border-gray-200">
                <button 
                    onClick={() => setActiveTab('jobs')}
                    className={`pb-4 px-2 font-bold transition ${activeTab === 'jobs' ? 'text-primary border-b-2 border-primary' : 'text-gray-400 hover:text-gray-600'}`}
                >
                    Manage Jobs ({jobs.length})
                </button>
                <button 
                    onClick={() => setActiveTab('applications')}
                    className={`pb-4 px-2 font-bold transition ${activeTab === 'applications' ? 'text-primary border-b-2 border-primary' : 'text-gray-400 hover:text-gray-600'}`}
                >
                    Recent Applications ({applications.length})
                </button>
            </div>

            {loading ? (
                <div className="space-y-4">
                    {[1, 2, 3].map(i => <div key={i} className="h-24 bg-white rounded-2xl animate-pulse"></div>)}
                </div>
            ) : activeTab === 'jobs' ? (
                <div className="grid grid-cols-1 gap-4">
                    {jobs.map(job => (
                        <div key={job._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                                <p className="text-gray-500">{job.location} • {new Date(job.createdAt).toLocaleDateString()}</p>
                            </div>
                            <div className="flex gap-3">
                                <button onClick={() => handleDeleteJob(job._id)} className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition">
                                    <Trash2 size={20} />
                                </button>
                                <Link to={`/jobs/${job._id}`} className="p-3 text-gray-500 hover:bg-gray-100 rounded-xl transition">
                                    <ChevronRight size={20} />
                                </Link>
                            </div>
                        </div>
                    ))}
                    {jobs.length === 0 && <p className="text-center py-20 text-gray-400">No jobs posted yet.</p>}
                </div>
            ) : (
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-bold text-gray-700">Applicant</th>
                                <th className="px-6 py-4 font-bold text-gray-700">Job</th>
                                <th className="px-6 py-4 font-bold text-gray-700">Resume</th>
                                <th className="px-6 py-4 font-bold text-gray-700">Status</th>
                                <th className="px-6 py-4 font-bold text-gray-700 text-center">Update Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {applications.map((app) => (
                                <tr key={app._id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-6">
                                        <div className="font-bold">{app.userId?.name}</div>
                                        <div className="text-xs text-gray-500">{app.userId?.email}</div>
                                    </td>
                                    <td className="px-6 py-6 text-gray-600 font-medium">{app.jobId?.title}</td>
                                    <td className="px-6 py-6">
                                        <a href={app.resumeUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline flex items-center gap-1 font-bold text-sm">
                                            <FileText size={16} /> View Resume
                                        </a>
                                    </td>
                                    <td className="px-6 py-6">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                            app.status === 'Selected' ? 'bg-green-100 text-green-600' : 
                                            app.status === 'Rejected' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                                        }`}>
                                            {app.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-6">
                                        <div className="flex justify-center gap-2">
                                            <button onClick={() => handleStatusUpdate(app._id, 'Shortlisted')} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Shortlist">
                                                <CheckCircle size={18} />
                                            </button>
                                            <button onClick={() => handleStatusUpdate(app._id, 'Selected')} className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition" title="Select">
                                                <Users size={18} />
                                            </button>
                                            <button onClick={() => handleStatusUpdate(app._id, 'Rejected')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition" title="Reject">
                                                <XCircle size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {applications.length === 0 && <p className="text-center py-20 text-gray-400">No applications received yet.</p>}
                </div>
            )}
        </div>
    );
};

export default RecruiterDashboard;
