import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Briefcase, MapPin, DollarSign, FileText, Plus, ChevronLeft, AlertCircle } from 'lucide-react';

const PostJob = () => {
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        salary: '',
        experience: '',
        jobType: 'Full-time',
        description: '',
        requirements: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            const reqs = formData.requirements.split(',').map(r => r.trim()).filter(r => r !== '');
            await axios.post('/api/jobs', { ...formData, requirements: reqs });
            navigate('/recruiter');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to post job');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 px-4">
            <button 
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-gray-500 hover:text-primary transition font-medium"
            >
                <ChevronLeft size={20} /> Back to Dashboard
            </button>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        <Plus className="text-primary" size={32} /> Post a New Opportunity
                    </h1>
                    <p className="text-gray-500 mt-2">Fill in the details to reach potential candidates.</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-2">
                        <AlertCircle size={20} />
                        <span className="font-medium">{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                                <Briefcase size={16} /> Job Title
                            </label>
                            <input 
                                type="text" name="title" required
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary"
                                placeholder="e.g. Senior Frontend Engineer"
                                value={formData.title} onChange={handleChange}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                                <Briefcase size={16} /> Company Name
                            </label>
                            <input 
                                type="text" name="company" required
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary"
                                placeholder="e.g. Tech Solutions Inc."
                                value={formData.company} onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                                <MapPin size={16} /> Location
                            </label>
                            <input 
                                type="text" name="location" required
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary"
                                placeholder="e.g. Remote or New York, NY"
                                value={formData.location} onChange={handleChange}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                                <DollarSign size={16} /> Salary Range (Optional)
                            </label>
                            <input 
                                type="text" name="salary"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary"
                                placeholder="e.g. $80k - $120k"
                                value={formData.salary} onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">Experience Level</label>
                            <input 
                                type="text" name="experience" required
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary"
                                placeholder="e.g. 2+ years"
                                value={formData.experience} onChange={handleChange}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">Job Type</label>
                            <select 
                                name="jobType"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary appearance-none"
                                value={formData.jobType} onChange={handleChange}
                            >
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Internship">Internship</option>
                                <option value="Contract">Contract</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                            <FileText size={16} /> Job Description
                        </label>
                        <textarea 
                            name="description" rows="5" required
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Describe the role, responsibilities, and team..."
                            value={formData.description} onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">Requirements (comma separated)</label>
                        <textarea 
                            name="requirements" rows="3" required
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary"
                            placeholder="React, Node.js, Problem Solving..."
                            value={formData.requirements} onChange={handleChange}
                        />
                    </div>

                    <button 
                        type="submit" disabled={loading}
                        className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 transition shadow-lg shadow-blue-200 disabled:opacity-50"
                    >
                        {loading ? 'Posting Job...' : 'Publish Job'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PostJob;
