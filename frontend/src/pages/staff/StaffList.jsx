import { useState, useEffect } from 'react';
import api from '../../services/api';
import { User, Shield, Activity } from 'lucide-react';

const StaffList = () => {
    const [staff, setStaff] = useState([]);
    const [logs, setLogs] = useState([]);
    const [activeTab, setActiveTab] = useState('staff'); // 'staff' or 'logs'

    useEffect(() => {
        if (activeTab === 'staff') fetchStaff();
        else fetchLogs();
    }, [activeTab]);

    const fetchStaff = async () => {
        try {
            const { data } = await api.get('/staff');
            setStaff(data);
        } catch (error) { console.error(error); }
    };

    const fetchLogs = async () => {
        try {
            const { data } = await api.get('/staff/logs');
            setLogs(data);
        } catch (error) { console.error(error); }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-white">Staff Management</h1>

            <div className="flex gap-4 border-b border-gray-700 pb-2">
                <button
                    onClick={() => setActiveTab('staff')}
                    className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'staff' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
                >
                    Staff Members
                </button>
                <button
                    onClick={() => setActiveTab('logs')}
                    className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'logs' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
                >
                    Activity Logs
                </button>
            </div>

            {activeTab === 'staff' && (
                <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700">
                    <table className="min-w-full divide-y divide-gray-700">
                        <thead className="bg-gray-750">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Email</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Role</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {staff.map(s => (
                                <tr key={s._id} className="hover:bg-gray-750">
                                    <td className="px-6 py-4 text-white flex items-center gap-3">
                                        <div className="bg-gray-600 p-2 rounded-full"><User size={16} /></div>
                                        {s.name}
                                    </td>
                                    <td className="px-6 py-4 text-gray-300">{s.email}</td>
                                    <td className="px-6 py-4">
                                        <span className="bg-blue-900 text-blue-200 px-2 py-1 rounded text-xs uppercase">{s.role}</span>
                                    </td>
                                </tr>
                            ))}
                            {staff.length === 0 && <tr><td colSpan="3" className="px-6 py-4 text-center text-gray-500">No staff found</td></tr>}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === 'logs' && (
                <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700">
                    <table className="min-w-full divide-y divide-gray-700">
                        <thead className="bg-gray-750">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">User</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Action</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Module</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Time</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {logs.map(log => (
                                <tr key={log._id} className="hover:bg-gray-750">
                                    <td className="px-6 py-4 text-white">{log.user?.name || 'Unknown'}</td>
                                    <td className="px-6 py-4 text-gray-300">{log.action}</td>
                                    <td className="px-6 py-4 text-gray-400">{log.module}</td>
                                    <td className="px-6 py-4 text-gray-500 text-xs">{new Date(log.createdAt).toLocaleString()}</td>
                                </tr>
                            ))}
                            {logs.length === 0 && <tr><td colSpan="4" className="px-6 py-4 text-center text-gray-500">No logs found</td></tr>}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default StaffList;
