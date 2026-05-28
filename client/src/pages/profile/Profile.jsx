import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Phone, Book, Code, FileText, Upload, CheckCircle, AlertCircle } from 'lucide-react';

const Profile = () => {
    const { user, token, fetchUser } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        education: '',
        skills: ''
    });
    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '',
                education: user.education || '',
                skills: user.skills ? (Array.isArray(user.skills) ? user.skills.join(', ') : user.skills) : ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setResume(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });
        try {
            const skillsArray = typeof formData.skills === 'string' ? formData.skills.split(',').map(s => s.trim()) : formData.skills;
            await axios.put('/api/users/updatedetails', { ...formData, skills: skillsArray });
            await fetchUser();
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to update profile' });
        } finally {
            setLoading(false);
        }
    };

    const handleResumeUpload = async () => {
        if (!resume) return;
        setLoading(true);
        setMessage({ type: '', text: '' });
        const data = new FormData();
        data.append('resume', resume);
        try {
            const res = await axios.post('/api/users/uploadresume', data);
            
            // Re-fetch user to get updated resumeUrl and extracted details from DB
            await fetchUser();
            
            setMessage({ type: 'success', text: 'Resume uploaded and details extracted!' });
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to upload resume' });
        } finally {
            setLoading(false);
        }
    };

    if (!user) return <div className="text-center py-20">Loading profile...</div>;

    return (
        <div className="max-w-6xl mx-auto space-y-8 px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h1 className="text-3xl font-bold">Your Profile</h1>
                <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-bold uppercase tracking-wider">
                    <User size={16} />
                    {user.role}
                </div>
            </div>

            {message.text && (
                <div className={`p-4 rounded-xl flex items-center gap-2 border ${message.type === 'success' ? 'bg-green-50 border-green-100 text-green-600' : 'bg-red-50 border-red-100 text-red-600'}`}>
                    {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                    <span className="font-medium">{message.text}</span>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Form */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <User size={20} className="text-primary" /> Personal Information
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700 ml-1">Full Name</label>
                                    <input 
                                        type="text" name="name"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary transition"
                                        value={formData.name} onChange={handleChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700 ml-1">Email</label>
                                    <input 
                                        type="email" name="email"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary transition"
                                        value={formData.email} onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700 ml-1">Phone</label>
                                    <input 
                                        type="text" name="phone"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary transition"
                                        value={formData.phone} onChange={handleChange}
                                        placeholder="Add your phone number"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700 ml-1">Education</label>
                                    <input 
                                        type="text" name="education"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary transition"
                                        value={formData.education} onChange={handleChange}
                                        placeholder="Add your education"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Skills (comma separated)</label>
                                <textarea 
                                    name="skills" rows="3"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary transition"
                                    value={formData.skills} onChange={handleChange}
                                    placeholder="React, Node.js, Python..."
                                />
                            </div>

                            <button 
                                type="submit" disabled={loading}
                                className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 transition shadow-lg shadow-blue-200 disabled:opacity-50"
                            >
                                {loading ? 'Updating...' : 'Save Changes'}
                            </button>
                        </form>
                    </div>

                    {/* Extracted Details Section */}
                    {user.role === 'student' && (
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <CheckCircle size={20} className="text-green-500" /> Professional Summary
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Detected Skills</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {user.skills && Array.isArray(user.skills) && user.skills.length > 0 ? (
                                            user.skills.map((skill, index) => (
                                                <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">
                                                    {skill}
                                                </span>
                                            ))
                                        ) : user.skills && typeof user.skills === 'string' ? (
                                            user.skills.split(',').map((skill, index) => (
                                                <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">
                                                    {skill.trim()}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-gray-400 text-sm italic">No skills detected yet. Upload a resume.</span>
                                        )}
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Education Detail</h3>
                                    <p className="text-gray-700 font-medium">
                                        {user.education || <span className="text-gray-400 text-sm italic">No education details found.</span>}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Resume Section */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <FileText size={20} className="text-primary" /> Resume Management
                        </h3>
                        
                        {user?.resumeUrl ? (
                            <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100 flex flex-col gap-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-bold text-blue-800">Current Resume</span>
                                    <a 
                                        href={user.resumeUrl} target="_blank" rel="noreferrer"
                                        className="bg-white px-3 py-1 rounded-lg text-xs font-bold text-primary shadow-sm hover:shadow-md transition"
                                    >
                                        View File
                                    </a>
                                </div>
                                <p className="text-xs text-blue-600">Last updated: {new Date(user.updatedAt).toLocaleDateString()}</p>
                            </div>
                        ) : (
                            <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                                <AlertCircle size={24} className="mx-auto text-gray-400 mb-2" />
                                <p className="text-sm text-gray-500">No resume uploaded yet.</p>
                            </div>
                        )}

                        <div className="space-y-4">
                            <div className="relative group">
                                <label className="block p-8 border-2 border-dashed border-gray-200 rounded-2xl group-hover:border-primary group-hover:bg-blue-50/50 transition cursor-pointer text-center">
                                    <Upload size={32} className="mx-auto text-gray-400 group-hover:text-primary transition mb-3" />
                                    <span className="text-sm text-gray-600 font-bold block mb-1">Select New Resume</span>
                                    <span className="text-xs text-gray-400">PDF, DOCX (Max 5MB)</span>
                                    <input type="file" className="hidden" onChange={handleFileChange} accept=".pdf,.doc,.docx" />
                                </label>
                            </div>
                            
                            {resume && (
                                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-100">
                                    <FileText size={16} className="text-gray-400" />
                                    <p className="text-xs text-gray-600 truncate font-medium flex-1">{resume.name}</p>
                                    <button onClick={() => setResume(null)} className="text-red-500 text-xs font-bold">Clear</button>
                                </div>
                            )}
                            
                            <button 
                                onClick={handleResumeUpload} disabled={!resume || loading}
                                className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition disabled:opacity-50 shadow-lg shadow-gray-200"
                            >
                                {loading ? 'Processing...' : 'Upload & Extract Details'}
                            </button>
                        </div>
                        
                        <div className="mt-6 pt-6 border-t border-gray-100">
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">How it works</h4>
                            <p className="text-[11px] text-gray-500 leading-relaxed">
                                Our AI system automatically reads your resume to extract skills, education, and contact details to keep your profile up-to-date.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
