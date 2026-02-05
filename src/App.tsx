import React, { useState } from 'react';
import { User } from 'lucide-react';
import { Overview } from './components/pages/Overview';
import { NetworkMap } from './components/pages/NetworkMap';
import { Analytics } from './components/pages/Analytics';
import { Insights } from './components/pages/Insights';
import { Impact } from './components/pages/Impact';

function App() {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = [
    { id: 'Overview', label: 'Dashboard' },
    { id: 'NetworkMap', label: 'Network Map' },
    { id: 'Analytics', label: 'Analytics' },
    { id: 'Insights', label: 'Insights' },
    { id: 'Impact', label: 'Impact' },
    { id: 'Admin', label: 'System Admin' }
  ];

  return (
    <div className="min-h-screen bg-[#f4f4f4] text-[#1a1a1a] font-sans text-sm">
      {/* Top Header - Government Style */}
      <header className="bg-white border-b-4 border-[#1e3a8a] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-wider font-bold text-gray-500">Government of India</span>
              <span className="text-xs uppercase tracking-wider font-bold text-gray-500">Ministry of Railways</span>
            </div>
            <div className="h-8 w-px bg-gray-300 mx-2"></div>
            <div>
              <h1 className="text-xl font-bold text-[#1e3a8a] leading-none">RailEye</h1>
              <p className="text-xs text-gray-600 mt-1">National Drone-Based Inspection & Decision Support System</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-xs font-medium text-gray-600">
            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 border border-yellow-200 rounded-sm">INTERNAL USE ONLY</span>
            <div className="flex items-center gap-2">
              <User size={16} />
              <span>Divisional Engineer (Safety)</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer hover:underline">
              <span>Logout</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="bg-[#1e3a8a] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex text-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 hover:bg-[#2c4ead] border-r border-[#2c4ead] focus:outline-none transition-colors ${
                  activeTab === tab.id ? 'bg-[#2c4ead] font-bold' : ''
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'Overview' && <Overview />}
        {activeTab === 'NetworkMap' && <NetworkMap />}
        {activeTab === 'Analytics' && <Analytics />}
        {activeTab === 'Insights' && <Insights />}
        {activeTab === 'Impact' && <Impact />}
        {activeTab === 'Admin' && (
          <div className="p-12 text-center border border-gray-300 bg-white shadow-sm">
            <div className="text-gray-400 font-mono mb-2">ACCESS RESTRICTED</div>
            <h2 className="text-xl font-bold text-[#1e3a8a]">Administrator Login Required</h2>
            <p className="text-gray-600 mt-2">You do not have sufficient privileges to access system configuration.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#1e3a8a] text-white mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
          <div>
            <h4 className="font-bold uppercase mb-2 text-gray-300">About RailEye</h4>
            <p className="opacity-80 leading-relaxed">
              RailEye is a specialized internal platform for Indian Railways to monitor infrastructure health using drone-based photogrammetry and LiDAR data. This system aids in predictive maintenance and operational safety.
            </p>
          </div>
          <div>
             <h4 className="font-bold uppercase mb-2 text-gray-300">Technical Support</h4>
             <p className="opacity-80">
               Centre for Railway Information Systems (CRIS)<br/>
               Chanakyapuri, New Delhi - 110021<br/>
               Helpdesk: 011-24104525 (Ext. 202)<br/>
               Email: support-raileye@cris.org.in
             </p>
          </div>
          <div>
            <h4 className="font-bold uppercase mb-2 text-gray-300">System Status</h4>
            <div className="opacity-80 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400"></div> All Systems Operational
            </div>
            <p className="opacity-80 mt-1">Version: 2.4.1 (Stable)</p>
            <p className="opacity-80 mt-1">Last Security Audit: Dec 2025</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-6 pt-4 border-t border-[#3b5eb5] text-center text-xs opacity-60">
          © 2026 Indian Railways. All rights reserved. Authorized personnel only. Unauthorized access is a punishable offense under the IT Act.
        </div>
      </footer>
    </div>
  );
}

export default App;
