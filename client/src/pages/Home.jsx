import { Link } from 'react-router-dom';
import { Search, Briefcase, Building, Users, ChevronRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="space-y-20">
            {/* Hero Section */}
            <section className="text-center py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl text-white">
                <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                    Find Your Dream <br /> Internship or Job
                </h1>
                <p className="text-xl mb-10 text-blue-100 max-w-2xl mx-auto">
                    The most reliable platform for students to kickstart their careers and recruiters to find top talent.
                </p>
                <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                    <Link to="/jobs" className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition shadow-lg flex items-center gap-2">
                        Browse Jobs <ChevronRight />
                    </Link>
                    <Link to="/register" className="bg-blue-900/30 backdrop-blur-md border border-blue-400 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-900/50 transition flex items-center gap-2">
                        Post a Job <ChevronRight />
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
                    <div className="bg-blue-100 p-4 rounded-xl w-fit mb-6">
                        <Search className="text-blue-600 w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">Easy Search</h3>
                    <p className="text-gray-600">Find jobs by title, location, or type with our advanced filtering system.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
                    <div className="bg-green-100 p-4 rounded-xl w-fit mb-6">
                        <Building className="text-green-600 w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">Top Companies</h3>
                    <p className="text-gray-600">Apply to opportunities from leading companies and growing startups.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
                    <div className="bg-purple-100 p-4 rounded-xl w-fit mb-6">
                        <Users className="text-purple-600 w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">Fast Hiring</h3>
                    <p className="text-gray-600">Our streamlined process connects candidates and recruiters instantly.</p>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gray-900 rounded-3xl p-12 text-center text-white">
                <h2 className="text-3xl font-bold mb-6">Ready to take the next step?</h2>
                <p className="text-gray-400 mb-8 max-w-xl mx-auto">Join thousands of students and recruiters already using our platform.</p>
                <Link to="/register" className="bg-primary px-10 py-4 rounded-xl font-bold hover:bg-blue-600 transition">
                    Get Started Now
                </Link>
            </section>
        </div>
    );
};

export default Home;
