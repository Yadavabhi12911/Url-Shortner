import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="text-center py-20">
            <h1 className="text-9xl font-bold text-indigo-100">404</h1>
            <h2 className="text-3xl font-bold text-gray-900 mt-4">Page Not Found</h2>
            <p className="text-gray-500 mt-4 mb-8">The page you are looking for doesn't exist or has been moved.</p>
            <Link
                to="/"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
            >
                <ArrowLeft className="mr-2" size={20} />
                Back to Home
            </Link>
        </div>
    );
};

export default NotFound;
