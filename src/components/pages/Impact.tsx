import React from 'react';
import { ArrowUp, ArrowRight, Clock, ShieldCheck, Banknote, TrendingUp, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function Impact() {
  const safetyData = [
    { year: '2024', fractures: 120 },
    { year: '2025', fractures: 95 },
    { year: '2026', fractures: 72 },
  ];

  const efficiencyData = [
    { process: 'Manual', days: 180 },
    { process: 'Drone', days: 15 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-gray-300 pb-2">
        <div className="text-xs text-gray-500">
          Home &gt; Operations &gt; <span className="font-bold text-gray-700">Impact Assessment</span>
        </div>
        <div className="text-xs font-mono text-gray-600">
          System Date: Thursday, 05 February 2026 | 14:42 HRS IST
        </div>
      </div>

      {/* Row 1: High-Level KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#1e3a8a] text-white p-6 shadow-md flex flex-col justify-between relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-10">
             <ShieldCheck size={100} />
           </div>
           <div>
             <div className="text-sm font-medium opacity-80 uppercase tracking-widest mb-1">Safety Index</div>
             <div className="text-5xl font-bold mb-2">40%</div>
             <div className="text-lg font-medium opacity-90">Reduction in Rail Fractures</div>
           </div>
           <div className="mt-6 pt-4 border-t border-blue-700 flex items-center justify-between text-xs opacity-70">
             <span>Year-on-Year (2025-26)</span>
             <ArrowUp size={14} className="text-green-400 rotate-45" />
           </div>
        </div>

        <div className="bg-white border-t-4 border-green-600 p-6 shadow-sm flex flex-col justify-between">
           <div>
             <div className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Operational Speed</div>
             <div className="text-5xl font-bold text-gray-800 mb-2">12x</div>
             <div className="text-lg font-medium text-green-700">Faster Inspection Cycle</div>
           </div>
           <div className="mt-6 pt-4 border-t border-gray-100 text-xs text-gray-500">
             Reduced from <strong>6 months</strong> to <strong>15 days</strong> per zone.
           </div>
        </div>

        <div className="bg-white border-t-4 border-yellow-500 p-6 shadow-sm flex flex-col justify-between">
           <div>
             <div className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Cost Efficiency</div>
             <div className="text-5xl font-bold text-gray-800 mb-2">₹85 Cr</div>
             <div className="text-lg font-medium text-yellow-700">Annual Projected Savings</div>
           </div>
           <div className="mt-6 pt-4 border-t border-gray-100 text-xs text-gray-500">
             Preventive maintenance vs. emergency derailment repairs.
           </div>
        </div>
      </div>

      {/* Row 2: Analytical Comparisons (The "Before/After" Visuals) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-80">
        
        {/* Chart 1: Safety Trend */}
        <div className="bg-white border border-gray-300 p-5 shadow-sm flex flex-col">
           <div className="flex justify-between items-start mb-4">
             <h3 className="font-bold text-[#1e3a8a] text-sm flex items-center gap-2">
               <TrendingUp size={16} /> Rail Fracture Incidents (YoY)
             </h3>
             <span className="bg-green-100 text-green-800 text-[10px] px-2 py-1 font-bold rounded-sm">CONSISTENT DECLINE</span>
           </div>
           <div className="flex-1 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={safetyData} layout="horizontal" barSize={40}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="fractures" fill="#1e3a8a" radius={[4, 4, 0, 0]}>
                    {safetyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 2 ? '#16a34a' : '#1e3a8a'} />
                    ))}
                  </Bar>
               </BarChart>
             </ResponsiveContainer>
           </div>
           <div className="mt-2 text-center text-xs text-gray-500 italic">
             *2026 data projected based on Q1 actuals.
           </div>
        </div>

        {/* Chart 2: Time Efficiency Comparison */}
        <div className="bg-white border border-gray-300 p-5 shadow-sm flex flex-col">
           <div className="flex justify-between items-start mb-4">
             <h3 className="font-bold text-[#1e3a8a] text-sm flex items-center gap-2">
               <Clock size={16} /> Inspection Cycle Time (Days)
             </h3>
             <span className="bg-blue-100 text-blue-800 text-[10px] px-2 py-1 font-bold rounded-sm">DRONE AUTOMATION</span>
           </div>
           <div className="flex-1 w-full">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={efficiencyData} layout="vertical" barSize={30}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="process" type="category" width={80} tick={{fontSize: 12, fontWeight: 'bold'}} axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="days" radius={[0, 4, 4, 0]}>
                    {efficiencyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#9ca3af' : '#2563eb'} />
                    ))}
                  </Bar>
                </BarChart>
             </ResponsiveContainer>
           </div>
           <div className="mt-2 flex justify-between px-12 text-xs font-bold text-gray-600">
             <span>180 Days (Manual)</span>
             <span className="text-blue-600">15 Days (RailEye)</span>
           </div>
        </div>
      </div>

      {/* Row 3: Conclusive Summary */}
      <div className="bg-gray-100 border-l-4 border-[#1e3a8a] p-4 flex items-center gap-4">
         <div className="bg-[#1e3a8a] p-2 rounded-full text-white">
           <ShieldCheck size={20} />
         </div>
         <div className="flex-1">
           <p className="text-sm text-gray-800 font-medium">
             <span className="font-bold">Executive Summary:</span> RailEye implementation has successfully transitioned infrastructure monitoring from a reactive "Find & Fix" model to a predictive "Monitor & Prevent" strategy, aligning with Vision 2030 safety goals.
           </p>
         </div>
         <button className="text-xs bg-white border border-gray-300 px-3 py-2 font-bold text-[#1e3a8a] hover:bg-gray-50 uppercase tracking-wide">
           Download Full Report
         </button>
      </div>
    </div>
  );
}
