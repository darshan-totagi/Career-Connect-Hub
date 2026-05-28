import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { MapPin, Briefcase, DollarSign, Calendar, ChevronLeft, CheckCircle } from 'lucide-react';

const JobDetails = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [applied, setApplied] = useState(false);
    const [error, setError] = useState('');
    
    const { user, token } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchJob();
    }, [id]);

    const fetchJob = async () => {
        try {
            const res = await axios.get(`/api/jobs/${id}`);
            setJob(res.data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async () => {
        if (!token) {
            navigate('/login');
            return;
        }

        setApplying(true);
        setError('');
        try {
            await axios.post(`/api/applications/${id}`);
            setApplied(true);
        } catch (err) {
            const errorMsg = err.response?.data?.error || 'Failed to apply';
            setError(typeof errorMsg === 'string' ? errorMsg : JSON.stringify(errorMsg));
        } finally {
            setApplying(false);
        }
    };

    if (loading) return <div className="text-center py-20 text-2xl animate-pulse">Loading Job Details...</div>;
    if (!job) return <div className="text-center py-20 text-2xl">Job not found</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <button 
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-gray-500 hover:text-primary transition font-medium"
            >
                <ChevronLeft size={20} /> Back to Listings
            </button>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8 pb-8 border-b border-gray-100">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="bg-blue-100 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                {job.jobType}
                            </span>
                            <span className="text-gray-400 text-sm flex items-center gap-1">
                                <Calendar size={14} /> Posted on {new Date(job.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">{job.title}</h1>
                        <p className="text-xl text-gray-600 font-medium">{job.company}</p>
                    </div>
                    
                    {user?.role !== 'recruiter' && (
                        <button 
                            onClick={handleApply}
                            disabled={applying || applied}
                            className={`px-10 py-4 rounded-xl font-bold text-lg transition shadow-lg ${
                                applied 
                                ? 'bg-green-100 text-green-600 cursor-default flex items-center gap-2' 
                                : 'bg-primary text-white hover:bg-blue-600 shadow-blue-200'
                            }`}
                        >
                            {applied ? (
                                <><CheckCircle size={20} /> Applied Successfully</>
                            ) : applying ? (
                                'Applying...'
                            ) : (
                                'Apply Now'
                            )}
                        </button>
                    )}
                </div>

                {error && <p className="text-red-500 mb-6 font-medium p-4 bg-red-50 rounded-xl border border-red-100 flex items-center gap-2">
                    <AlertCircle size={20} /> {error}
                </p>}
                
                {!user?.resumeUrl && user?.role === 'student' && (
                    <div className="mb-6 p-4 bg-amber-50 border border-amber-100 text-amber-700 rounded-xl flex items-center gap-2">
                        <AlertCircle size={20} />
                        <p className="font-medium">You need to upload a resume in your <Link to="/profile" className="underline font-bold">Profile</Link> before applying.</p>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                    <div className="flex items-center gap-4">
                        <div className="bg-gray-100 p-3 rounded-xl text-gray-600">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Location</p>
                            <p className="font-bold">{job.location}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-gray-100 p-3 rounded-xl text-gray-600">
                            <DollarSign size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Salary</p>
                            <p className="font-bold">{job.salary || 'Competitive'}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-gray-100 p-3 rounded-xl text-gray-600">
                            <Briefcase size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Experience</p>
                            <p className="font-bold">{job.experience}</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Job Description</h2>
                        <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{job.description}</p>
                    </div>
                    
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Requirements</h2>
                        <ul className="space-y-3">
                            {Array.isArray(job.requirements) ? job.requirements.map((req, index) => (
                                <li key={index} className="flex items-start gap-3 text-gray-600">
                                    <span className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                                    {req}
                                </li>
                            )) : (
                                <li className="text-gray-600">{job.requirements}</li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetails;
