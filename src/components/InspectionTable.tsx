import React from 'react';

const data = [
  { id: 'AS-214-KP', location: 'Bridge KM 214, Kanpur–Prayagraj', type: 'Bridge Structure', summary: 'Abnormal vibration trend detected on Pillar 4', risk: 'High', action: 'Manual inspection within 72 hrs', date: '04 Feb 2026' },
  { id: 'TR-045-IN', location: 'Track Segment B45, Itarsi–Nagpur', type: 'Track Bed', summary: 'Vegetation encroachment > 30cm from rail', risk: 'Medium', action: 'Schedule clearing (Zone B Team)', date: '03 Feb 2026' },
  { id: 'YD-003-DDU', location: 'Yard Section C, Pt. DDU Junction', type: 'Yard Infrastructure', summary: 'Routine scan completed. No anomalies.', risk: 'Low', action: 'No action required', date: '02 Feb 2026' },
  { id: 'OH-112-ND', location: 'OHE Mast 112, New Delhi Approach', type: 'OHE Equipment', summary: 'Thermal anomaly on cantilever assembly', risk: 'High', action: 'Urgent maintenance ticket raised', date: '01 Feb 2026' },
  { id: 'TR-889-MC', location: 'Track KM 889, Mumbai–Chennai', type: 'Track Bed', summary: 'Ballast deficiency detected in Section 4', risk: 'Medium', action: 'Replenishment scheduled', date: '01 Feb 2026' },
  { id: 'SIG-045-BPL', location: 'Signal Box 45, Bhopal Junction', type: 'Signaling Asset', summary: 'Structural integrity verified.', risk: 'Low', action: 'Next scan: 09 Mar 2026', date: '31 Jan 2026' },
];

export function InspectionTable() {
  return (
    <div className="bg-white border border-gray-300 shadow-sm overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b-2 border-gray-300 text-xs text-gray-700 uppercase tracking-wider">
            <th className="px-4 py-3 font-bold border-r border-gray-300">Asset ID / Location</th>
            <th className="px-4 py-3 font-bold border-r border-gray-300">Asset Type</th>
            <th className="px-4 py-3 font-bold border-r border-gray-300 w-1/4">Observation Summary</th>
            <th className="px-4 py-3 font-bold border-r border-gray-300">Risk Level</th>
            <th className="px-4 py-3 font-bold border-r border-gray-300">Suggested Follow-up</th>
            <th className="px-4 py-3 font-bold">Insp. Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 text-xs">
          {data.map((row, index) => (
            <tr key={index} className="hover:bg-blue-50 transition-colors">
              <td className="px-4 py-2 border-r border-gray-200 font-mono text-gray-600">
                <span className="font-bold text-[#1e3a8a] block">{row.id}</span>
                <span className="text-[10px] text-gray-500">{row.location}</span>
              </td>
              <td className="px-4 py-2 border-r border-gray-200">{row.type}</td>
              <td className="px-4 py-2 border-r border-gray-200 text-gray-800">{row.summary}</td>
              <td className="px-4 py-2 border-r border-gray-200">
                <span className={`px-2 py-1 font-bold rounded-sm border ${
                  row.risk === 'High' ? 'bg-red-100 text-red-800 border-red-200' :
                  row.risk === 'Medium' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
                  'bg-green-100 text-green-800 border-green-200'
                }`}>
                  {row.risk.toUpperCase()}
                </span>
              </td>
              <td className="px-4 py-2 border-r border-gray-200 text-gray-700">{row.action}</td>
              <td className="px-4 py-2 font-mono">{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="bg-gray-50 px-4 py-2 border-t border-gray-200 text-xs text-gray-500 flex justify-between items-center">
        <span>Showing 6 of 142 recent observations</span>
        <div className="flex gap-1">
          <button className="px-2 py-1 border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-50" disabled>&lt; Prev</button>
          <button className="px-2 py-1 border border-gray-300 bg-white hover:bg-gray-100">1</button>
          <button className="px-2 py-1 border border-gray-300 bg-white hover:bg-gray-100">2</button>
          <button className="px-2 py-1 border border-gray-300 bg-white hover:bg-gray-100">3</button>
          <button className="px-2 py-1 border border-gray-300 bg-white hover:bg-gray-100">Next &gt;</button>
        </div>
      </div>
    </div>
  );
}
