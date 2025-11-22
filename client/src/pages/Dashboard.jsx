import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Trash2, BarChart2, ExternalLink, Plus, Search } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import api from '../api';

const Dashboard = () => {
    const [links, setLinks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({ url: '', code: '' });
    const [creating, setCreating] = useState(false);
    const [createError, setCreateError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchLinks();
    }, []);

    const fetchLinks = async () => {
        try {
            const response = await api.get('/links');
            setLinks(response.data.data);
        } catch (err) {
            setError('Failed to load links');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCreating(true);
        setCreateError(null);
        try {
            await api.post('/links', formData);
            setFormData({ url: '', code: '' });
            fetchLinks();
        } catch (err) {
            setCreateError(err.response?.data?.message || 'Failed to create link');
        } finally {
            setCreating(false);
        }
    };

    const handleDelete = async (code) => {
        if (!window.confirm('Are you sure you want to delete this link?')) return;
        try {
            await api.delete(`/links/${code}`);
            setLinks(links.filter(link => link.code !== code));
        } catch (err) {
            alert('Failed to delete link');
        }
    };

    const copyToClipboard = (code) => {
        const url = `${window.location.protocol}//${window.location.hostname}:3000/${code}`;
        navigator.clipboard.writeText(url);
        // Could add a toast notification here
    };

    const filteredLinks = links.filter(link =>
        link.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        link.originalUrl.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="text-center py-10">Loading...</div>;
    if (error) return <div className="text-center py-10 text-red-600">{error}</div>;

    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold mb-4">Create New Link</h2>
                <form onSubmit={handleSubmit} className="flex gap-4 items-start">
                    <div className="flex-1">
                        <input
                            type="url"
                            placeholder="Enter long URL"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                            value={formData.url}
                            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                        />
                    </div>
                    <div className="w-48">
                        <input
                            type="text"
                            placeholder="Custom code (optional)"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                            value={formData.code}
                            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                            pattern="[A-Za-z0-9]{6,8}"
                            title="6-8 alphanumeric characters"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={creating}
                        className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
                    >
                        {creating ? 'Creating...' : <><Plus size={20} /> Shorten</>}
                    </button>
                </form>
                {createError && <p className="mt-2 text-red-600 text-sm">{createError}</p>}
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                    <h2 className="text-lg font-semibold">Your Links</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search links..."
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Short Link</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Original URL</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Clicks</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Clicked</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredLinks.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-10 text-center text-gray-500">
                                        No links found. Create one above!
                                    </td>
                                </tr>
                            ) : (
                                filteredLinks.map((link) => (
                                    <tr key={link.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <span className="font-medium text-indigo-600">{link.code}</span>
                                                <button
                                                    onClick={() => copyToClipboard(link.code)}
                                                    className="text-gray-400 hover:text-gray-600"
                                                    title="Copy to clipboard"
                                                >
                                                    <Copy size={16} />
                                                </button>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="max-w-xs truncate text-gray-500" title={link.originalUrl}>
                                                {link.originalUrl}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                                            {link.clicks}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                                            {link.lastClickedAt
                                                ? formatDistanceToNow(new Date(link.lastClickedAt), { addSuffix: true })
                                                : 'Never'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end gap-3">
                                                <a
                                                    href={`http://localhost:3000/${link.code}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-gray-400 hover:text-gray-600"
                                                    title="Visit link"
                                                >
                                                    <ExternalLink size={18} />
                                                </a>
                                                <Link
                                                    to={`/code/${link.code}`}
                                                    className="text-indigo-600 hover:text-indigo-900"
                                                    title="View stats"
                                                >
                                                    <BarChart2 size={18} />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(link.code)}
                                                    className="text-red-600 hover:text-red-900"
                                                    title="Delete link"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
