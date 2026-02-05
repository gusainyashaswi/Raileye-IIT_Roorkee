import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BarChart as BarChartIcon } from 'lucide-react';

const inspectionData = [
  { month: 'Sep', km: 1200 },
  { month: 'Oct', km: 1800 },
  { month: 'Nov', km: 2400 },
  { month: 'Dec', km: 2100 },
  { month: 'Jan', km: 2800 },
  { month: 'Feb', km: 1200 },
];

const defectData = [
  { type: 'Rail', count: 45 },
  { type: 'Sleeper', count: 120 },
  { type: 'Ballast', count: 85 },
  { type: 'OHE', count: 30 },
  { type: 'Civil', count: 65 },
];

const vendorData = [
  { name: 'SkyDrone', km: 4500 },
  { name: 'RailAero', km: 3200 },
  { name: 'InfraScan', km: 2800 },
  { name: 'BharatUAV', km: 1900 },
];

export function Analytics() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-gray-300 pb-2">
        <div className="text-xs text-gray-500">
          Home &gt; Operations &gt; <span className="font-bold text-gray-700">Analytics Dashboard</span>
        </div>
        <div className="text-xs font-mono text-gray-600">
          System Date: Thursday, 05 February 2026 | 14:38 HRS IST
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Chart 1: Inspection Progress */}
        <div className="bg-white border border-gray-300 p-4 shadow-sm">
          <h3 className="text-sm font-bold text-[#1e3a8a] mb-4 border-l-4 border-[#1e3a8a] pl-2">
            Monthly Inspection Coverage (KM)
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={inspectionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="km" stroke="#1e3a8a" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Defect Classification */}
        <div className="bg-white border border-gray-300 p-4 shadow-sm">
          <h3 className="text-sm font-bold text-[#1e3a8a] mb-4 border-l-4 border-[#1e3a8a] pl-2">
            Defect Identification by Asset Type
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={defectData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e5e7eb" />
                <XAxis type="number" hide />
                <YAxis dataKey="type" type="category" width={80} tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Vendor Performance */}
        <div className="bg-white border border-gray-300 p-4 shadow-sm">
          <h3 className="text-sm font-bold text-[#1e3a8a] mb-4 border-l-4 border-[#1e3a8a] pl-2">
            Vendor Performance (Cumulative KM)
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={vendorData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="km" fill="#1e3a8a" barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Summary Stats Table */}
        <div className="bg-white border border-gray-300 p-4 shadow-sm flex flex-col">
          <h3 className="text-sm font-bold text-[#1e3a8a] mb-4 border-l-4 border-[#1e3a8a] pl-2">
            Regional Analysis Summary
          </h3>
          <div className="flex-1 overflow-auto">
             <table className="w-full text-xs text-left">
               <thead className="bg-gray-100 text-gray-600 font-bold uppercase">
                 <tr>
                   <th className="p-2 border border-gray-200">Zone</th>
                   <th className="p-2 border border-gray-200">Inspected</th>
                   <th className="p-2 border border-gray-200">Critical Defects</th>
                   <th className="p-2 border border-gray-200">Health Index</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-200">
                 <tr>
                   <td className="p-2 border border-gray-200">Northern</td>
                   <td className="p-2 border border-gray-200">4,200 km</td>
                   <td className="p-2 border border-gray-200 text-red-600 font-bold">12</td>
                   <td className="p-2 border border-gray-200">92%</td>
                 </tr>
                 <tr>
                   <td className="p-2 border border-gray-200">Western</td>
                   <td className="p-2 border border-gray-200">3,800 km</td>
                   <td className="p-2 border border-gray-200 text-red-600 font-bold">08</td>
                   <td className="p-2 border border-gray-200">95%</td>
                 </tr>
                 <tr>
                   <td className="p-2 border border-gray-200">Central</td>
                   <td className="p-2 border border-gray-200">2,100 km</td>
                   <td className="p-2 border border-gray-200 text-red-600 font-bold">15</td>
                   <td className="p-2 border border-gray-200">88%</td>
                 </tr>
                 <tr>
                   <td className="p-2 border border-gray-200">Eastern</td>
                   <td className="p-2 border border-gray-200">1,900 km</td>
                   <td className="p-2 border border-gray-200 text-red-600 font-bold">05</td>
                   <td className="p-2 border border-gray-200">96%</td>
                 </tr>
               </tbody>
             </table>
          </div>
        </div>

      </div>
    </div>
  );
}
