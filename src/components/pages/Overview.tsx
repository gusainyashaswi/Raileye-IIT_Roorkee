import React from 'react';
import { MapPin } from 'lucide-react';
import { InspectionTable } from '../InspectionTable';
import { RailwayMap } from '../RailwayMap';
import { MetricCard } from '../MetricCard';
import { SystemWorkflow } from '../SystemWorkflow';
import { GovernanceSection } from '../GovernanceSection';

export function Overview() {
  return (
    <div className="space-y-6">
      {/* Breadcrumb & Date */}
      <div className="flex justify-between items-center border-b border-gray-300 pb-2">
        <div className="text-xs text-gray-500">
          Home &gt; Operations &gt; <span className="font-bold text-gray-700">Dashboard</span>
        </div>
        <div className="text-xs font-mono text-gray-600">
          System Date: Thursday, 05 February 2026 | 14:32 HRS IST
        </div>
      </div>

      {/* Section 1: System Summary */}
      <section aria-label="System Metrics">
        <h2 className="text-base font-bold text-[#1e3a8a] border-l-4 border-[#1e3a8a] pl-2 mb-3">System Summary (Real-time)</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <MetricCard 
            label="Track Monitored" 
            value="18,500 km" 
            subtext="Total Network Coverage"
          />
          <MetricCard 
            label="Zones Covered" 
            value="12" 
            subtext="Active Regions"
          />
          <MetricCard 
            label="Inspections (7 Days)" 
            value="1,284 km" 
            subtext="Last updated: Today 10:00"
          />
          <MetricCard 
            label="Flagged Assets" 
            value="17" 
            subtext="Requires Immediate Review"
            isAlert
          />
          <MetricCard 
            label="Service Providers" 
            value="05" 
            subtext="Authorized Drone Operators"
          />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Section 2: National Railway Map */}
        <div className="lg:col-span-2 bg-white border border-gray-300 p-4 shadow-sm">
          <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-2">
            <h2 className="text-base font-bold text-[#1e3a8a] flex items-center gap-2">
              <MapPin size={16} /> National Network Status
            </h2>
            <div className="flex gap-4 text-xs">
              <span className="flex items-center gap-1"><div className="w-3 h-3 bg-green-600"></div> Inspected</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 bg-yellow-500"></div> Monitoring Req.</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 bg-gray-300"></div> Standard</span>
            </div>
          </div>
          <div className="bg-gray-50 h-[400px] border border-gray-200 relative overflow-hidden flex items-center justify-center">
             <RailwayMap />
          </div>
          <div className="mt-2 text-xs text-gray-500 italic">
            * Schematic representation of major corridors (Golden Quadrilateral & Diagonals). Not to scale.
          </div>
        </div>

        {/* Side Panel: System Status / Alerts */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-300 shadow-sm">
            <div className="bg-gray-100 px-3 py-2 border-b border-gray-300 font-bold text-[#1e3a8a] text-xs uppercase">
              Active Notifications
            </div>
            <div className="divide-y divide-gray-200 text-xs">
              <div className="p-3 bg-red-50 border-l-4 border-red-600">
                <strong className="block text-red-800">High Priority Alert</strong>
                Bridge KM 214 (Kanpur–Prayagraj) reported abnormal vibration signatures.
              </div>
              <div className="p-3 border-l-4 border-yellow-500">
                <strong className="block text-gray-800">Inspection Scheduled</strong>
                New Delhi–Bhopal corridor drone survey initiates tomorrow at 06:00 HRS.
              </div>
              <div className="p-3 border-l-4 border-blue-500">
                <strong className="block text-gray-800">System Update</strong>
                Vendor upload portal maintenance scheduled for 15 Feb 2026.
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-300 shadow-sm p-4">
             <h3 className="font-bold text-[#1e3a8a] mb-2 text-sm border-b border-gray-200 pb-1">Quick Actions</h3>
             <div className="space-y-2">
               <button className="w-full text-left px-3 py-2 bg-gray-50 border border-gray-300 text-xs hover:bg-gray-100 font-medium">
                 + Upload Inspection Data (Vendor)
               </button>
               <button className="w-full text-left px-3 py-2 bg-gray-50 border border-gray-300 text-xs hover:bg-gray-100 font-medium">
                 + Generate Compliance Report
               </button>
               <button className="w-full text-left px-3 py-2 bg-gray-50 border border-gray-300 text-xs hover:bg-gray-100 font-medium">
                 + Search Asset Registry
               </button>
             </div>
          </div>
        </div>
      </div>

      {/* Section 3: Recent Inspection Observations */}
      <section aria-label="Inspection Log">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-base font-bold text-[#1e3a8a] border-l-4 border-[#1e3a8a] pl-2">Recent Inspection Observations</h2>
          <div className="flex gap-2">
            <input type="text" placeholder="Filter by Asset ID..." className="px-2 py-1 text-xs border border-gray-400 w-48" />
            <button className="bg-[#1e3a8a] text-white px-3 py-1 text-xs font-medium">Export CSV</button>
          </div>
        </div>
        <InspectionTable />
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Section 4: System Working Model */}
        <SystemWorkflow />
        
        {/* Section 5: Data Governance */}
        <GovernanceSection />
      </div>
    </div>
  );
}
