import React from 'react';
import { ArrowDown, CheckSquare, Server, Eye, FileText, Database } from 'lucide-react';

export function SystemWorkflow() {
  return (
    <div className="bg-white border border-gray-300 p-4 shadow-sm">
      <h2 className="text-base font-bold text-[#1e3a8a] border-b border-gray-200 pb-2 mb-4 flex items-center gap-2">
        <Server size={18} /> System Operational Workflow
      </h2>
      
      <div className="space-y-0 relative">
        {/* Step 1 */}
        <div className="flex gap-4 relative z-10">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-[#1e3a8a] text-white flex items-center justify-center font-bold text-xs">01</div>
            <div className="w-0.5 h-full bg-gray-300 my-1"></div>
          </div>
          <div className="pb-6">
            <h3 className="font-bold text-sm text-gray-800">Drone Data Acquisition</h3>
            <p className="text-xs text-gray-600 mt-1 max-w-sm">
              Empanelled Service Providers (ESPs) conduct aerial LiDAR & photogrammetry surveys of assigned railway corridors. Raw data is geo-tagged.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex gap-4 relative z-10">
          <div className="flex flex-col items-center">
             <div className="w-8 h-8 rounded-full bg-white border-2 border-[#1e3a8a] text-[#1e3a8a] flex items-center justify-center font-bold text-xs">02</div>
            <div className="w-0.5 h-full bg-gray-300 my-1"></div>
          </div>
          <div className="pb-6">
            <h3 className="font-bold text-sm text-gray-800">Secure Upload & Ingestion</h3>
            <p className="text-xs text-gray-600 mt-1 max-w-sm">
              Data is uploaded to the RailEye secure cloud via encrypted VPN tunnels. Automated checksum validation ensures data integrity.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex gap-4 relative z-10">
          <div className="flex flex-col items-center">
             <div className="w-8 h-8 rounded-full bg-white border-2 border-[#1e3a8a] text-[#1e3a8a] flex items-center justify-center font-bold text-xs">03</div>
            <div className="w-0.5 h-full bg-gray-300 my-1"></div>
          </div>
          <div className="pb-6">
            <h3 className="font-bold text-sm text-gray-800">Asset Mapping & Risk Analysis</h3>
            <p className="text-xs text-gray-600 mt-1 max-w-sm">
              Processing engine maps point clouds to existing Asset Registry. AI algorithms flag anomalies (cracks, vegetation, ballast loss).
            </p>
          </div>
        </div>

        {/* Step 4 */}
        <div className="flex gap-4 relative z-10">
          <div className="flex flex-col items-center">
             <div className="w-8 h-8 rounded-full bg-white border-2 border-[#1e3a8a] text-[#1e3a8a] flex items-center justify-center font-bold text-xs">04</div>
          </div>
          <div className="pb-2">
            <h3 className="font-bold text-sm text-gray-800">Decision Support & Action</h3>
            <p className="text-xs text-gray-600 mt-1 max-w-sm">
              Flagged items appear on Divisional Engineer dashboard. Alerts are categorized by risk. Maintenance tickets are generated automatically.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
