
import React from 'react';
import { SystemLog } from '../types';
import { FiServer, FiActivity, FiUsers, FiDatabase, FiHelpCircle } from 'react-icons/fi';

interface AdminSystemProps {
  logs: SystemLog[];
  stats: {
    totalUsers: number;
    totalDocs: number;
    totalQueries: number;
  };
}

const AdminSystem: React.FC<AdminSystemProps> = ({ logs, stats }) => {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">System Dashboard</h1>
          <p className="text-gray-500">Real-time infrastructure & health monitoring</p>
        </div>
        <div className="px-4 py-2 bg-green-100 text-green-700 rounded-xl flex items-center gap-2 text-sm font-bold">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          All Systems Operational
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-pink-50">
          <div className="flex items-center gap-4">
            <div className="bg-blue-50 p-3 rounded-2xl"><FiUsers className="text-blue-500 text-xl" /></div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Active Users</p>
              <h4 className="text-2xl font-bold text-gray-800">{stats.totalUsers}</h4>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-pink-50">
          <div className="flex items-center gap-4">
            <div className="bg-purple-50 p-3 rounded-2xl"><FiDatabase className="text-purple-500 text-xl" /></div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Indexed Docs</p>
              <h4 className="text-2xl font-bold text-gray-800">{stats.totalDocs}</h4>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-pink-50">
          <div className="flex items-center gap-4">
            <div className="bg-pink-50 p-3 rounded-2xl"><FiHelpCircle className="text-pink-500 text-xl" /></div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Total Queries</p>
              <h4 className="text-2xl font-bold text-gray-800">{stats.totalQueries}</h4>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-pink-50">
          <div className="flex items-center gap-4">
            <div className="bg-green-50 p-3 rounded-2xl"><FiActivity className="text-green-500 text-xl" /></div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Uptime</p>
              <h4 className="text-2xl font-bold text-gray-800">99.9%</h4>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* System Logs */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-pink-50 overflow-hidden flex flex-col h-[500px]">
          <div className="p-6 border-b border-pink-50 flex items-center justify-between">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <FiServer /> System Event Logs
            </h3>
            <span className="text-xs text-gray-400">Last 50 events</span>
          </div>
          <div className="flex-grow overflow-y-auto p-4 space-y-2 bg-gray-900 font-mono text-xs">
            {logs.length === 0 ? (
              <p className="text-gray-600 italic">No events logged in this session.</p>
            ) : (
              logs.map(log => (
                <div key={log.id} className="flex gap-4">
                  <span className="text-gray-500 whitespace-nowrap">[{log.timestamp}]</span>
                  <span className={`${
                    log.level === 'error' ? 'text-red-400' : 
                    log.level === 'warn' ? 'text-yellow-400' : 'text-green-400'
                  } font-bold uppercase w-12`}>
                    {log.level}
                  </span>
                  <span className="text-gray-300">{log.message}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Resources & Status */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-pink-50">
            <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
              <FiActivity /> Endpoint Health
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Vector API</span>
                <span className="px-2 py-1 bg-green-50 text-green-600 text-[10px] font-bold rounded">200 OK</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Gemini LLM</span>
                <span className="px-2 py-1 bg-green-50 text-green-600 text-[10px] font-bold rounded">CONNECTED</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Auth Service</span>
                <span className="px-2 py-1 bg-green-50 text-green-600 text-[10px] font-bold rounded">94ms</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Web Fact-Check</span>
                <span className="px-2 py-1 bg-orange-50 text-orange-600 text-[10px] font-bold rounded">IDLE</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-3xl text-white shadow-xl">
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-4">Security Notice</p>
            <h4 className="text-xl font-bold mb-3">System-Level Access</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              This panel provides internal visibility into the vector engine and LLM state. All logs are cleared upon session logout to maintain user privacy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSystem;
