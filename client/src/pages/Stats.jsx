import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MousePointer, Link as LinkIcon, Clock } from 'lucide-react';
import { format } from 'date-fns';
import api from '../api';

const Stats = () => {
    const { code } = useParams();
    const [link, setLink] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLink = async () => {
            try {
                const response = await api.get(`/links/${code}`);
                setLink(response.data.data);
            } catch (err) {
                setError('Link not found');
            } finally {
                setLoading(false);
            }
        };

        fetchLink();
    }, [code]);

    if (loading) return <div className="text-center py-10">Loading...</div>;

    if (error) return (
        <div className="text-center py-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Link Not Found</h2>
            <p className="text-gray-500 mb-8">The link you are looking for does not exist.</p>
            <Link to="/" className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center justify-center gap-2">
                <ArrowLeft size={20} /> Back to Dashboard
            </Link>
        </div>
    );

    return (
        <div className="max-w-3xl mx-auto">
            <Link to="/" className="inline-flex items-center text-gray-500 hover:text-gray-700 mb-6">
                <ArrowLeft size={20} className="mr-2" /> Back to Dashboard
            </Link>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-200 bg-gray-50">
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <LinkIcon className="text-indigo-600" />
                        Stats for /{link.code}
                    </h1>
                </div>

                <div className="p-6 space-y-6">
                    <div>
                        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Original URL</h3>
                        <div className="bg-gray-50 p-4 rounded-md break-all text-gray-900 font-mono text-sm border border-gray-200">
                            {link.originalUrl}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-100">
                            <div className="flex items-center gap-3 mb-2">
                                <MousePointer className="text-indigo-600" size={24} />
                                <h3 className="font-semibold text-indigo-900">Total Clicks</h3>
                            </div>
                            <p className="text-3xl font-bold text-indigo-700">{link.clicks}</p>
                        </div>

                        <div className="bg-green-50 p-6 rounded-lg border border-green-100">
                            <div className="flex items-center gap-3 mb-2">
                                <Calendar className="text-green-600" size={24} />
                                <h3 className="font-semibold text-green-900">Created At</h3>
                            </div>
                            <p className="text-lg font-medium text-green-800">
                                {format(new Date(link.createdAt), 'MMM d, yyyy')}
                            </p>
                            <p className="text-sm text-green-600">
                                {format(new Date(link.createdAt), 'h:mm a')}
                            </p>
                        </div>

                        <div className="bg-orange-50 p-6 rounded-lg border border-orange-100">
                            <div className="flex items-center gap-3 mb-2">
                                <Clock className="text-orange-600" size={24} />
                                <h3 className="font-semibold text-orange-900">Last Clicked</h3>
                            </div>
                            <p className="text-lg font-medium text-orange-800">
                                {link.lastClickedAt
                                    ? format(new Date(link.lastClickedAt), 'MMM d, yyyy')
                                    : 'Never'}
                            </p>
                            {link.lastClickedAt && (
                                <p className="text-sm text-orange-600">
                                    {format(new Date(link.lastClickedAt), 'h:mm a')}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Stats;
