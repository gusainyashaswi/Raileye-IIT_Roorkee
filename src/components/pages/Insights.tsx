import React from 'react';
import { Lightbulb, TrendingUp, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';

export function Insights() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-gray-300 pb-2">
        <div className="text-xs text-gray-500">
          Home &gt; Operations &gt; <span className="font-bold text-gray-700">AI Insights Log</span>
        </div>
        <div className="text-xs font-mono text-gray-600">
          System Date: Thursday, 05 February 2026 | 14:40 HRS IST
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Insight Card 1 */}
        <div className="bg-white border-t-4 border-green-500 shadow-sm p-4">
          <div className="flex justify-between items-start mb-3">
             <div className="bg-green-100 p-2 rounded-full text-green-700">
               <TrendingUp size={20} />
             </div>
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Trend Analysis</span>
          </div>
          <h3 className="font-bold text-[#1e3a8a] mb-1">Track Health Improving</h3>
          <p className="text-xs text-gray-600 leading-relaxed mb-4">
            Defect density per km has dropped by 14% in the Northern Zone compared to the previous quarter following targeted ballast replenishment.
          </p>
          <div className="flex items-center gap-2 text-xs font-bold text-green-700">
            <span>+14% Efficiency</span>
            <div className="h-1 flex-1 bg-gray-100 rounded-full overflow-hidden">
               <div className="h-full w-3/4 bg-green-500"></div>
            </div>
          </div>
        </div>

        {/* Insight Card 2 */}
        <div className="bg-white border-t-4 border-yellow-500 shadow-sm p-4">
          <div className="flex justify-between items-start mb-3">
             <div className="bg-yellow-100 p-2 rounded-full text-yellow-700">
               <AlertTriangle size={20} />
             </div>
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Predictive Alert</span>
          </div>
          <h3 className="font-bold text-[#1e3a8a] mb-1">Vegetation Encroachment Risk</h3>
          <p className="text-xs text-gray-600 leading-relaxed mb-4">
            Monsoon patterns suggest rapid vegetation growth along the Mumbai-Goa Konkan route. Pre-emptive clearing recommended for Section B.
          </p>
          <button className="text-xs text-[#1e3a8a] font-bold flex items-center gap-1 hover:underline">
            View Satellite Imagery <ArrowRight size={12} />
          </button>
        </div>

        {/* Insight Card 3 */}
        <div className="bg-white border-t-4 border-blue-500 shadow-sm p-4">
          <div className="flex justify-between items-start mb-3">
             <div className="bg-blue-100 p-2 rounded-full text-blue-700">
               <CheckCircle size={20} />
             </div>
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Compliance</span>
          </div>
          <h3 className="font-bold text-[#1e3a8a] mb-1">OHE Mast Alignment</h3>
          <p className="text-xs text-gray-600 leading-relaxed mb-4">
            99.2% of OHE Masts inspected in the last 30 days are within the verticality tolerance limits defined by RDSO standards.
          </p>
           <div className="text-xs text-gray-500">
             Sample size: 4,210 Masts
           </div>
        </div>

        {/* Insight Card 4 */}
        <div className="bg-white border-t-4 border-gray-500 shadow-sm p-4">
          <div className="flex justify-between items-start mb-3">
             <div className="bg-gray-100 p-2 rounded-full text-gray-700">
               <Lightbulb size={20} />
             </div>
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Optimization</span>
          </div>
          <h3 className="font-bold text-[#1e3a8a] mb-1">Drone Battery Utilization</h3>
          <p className="text-xs text-gray-600 leading-relaxed mb-4">
            Flight paths for Sector 4 can be optimized to reduce battery swaps by 20%, increasing daily coverage by approx 15km.
          </p>
        </div>

         {/* Insight Card 5 */}
         <div className="bg-white border-t-4 border-red-500 shadow-sm p-4">
          <div className="flex justify-between items-start mb-3">
             <div className="bg-red-100 p-2 rounded-full text-red-700">
               <AlertTriangle size={20} />
             </div>
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Critical Structure</span>
          </div>
          <h3 className="font-bold text-[#1e3a8a] mb-1">Bridge 214 Erosion</h3>
          <p className="text-xs text-gray-600 leading-relaxed mb-4">
            Comparison with 2024 LiDAR data shows 4cm soil erosion at the base of Pillar 3. Hydrological review advised.
          </p>
          <div className="bg-red-50 text-red-800 text-[10px] px-2 py-1 inline-block rounded-sm font-bold">
            ACTION REQUIRED
          </div>
        </div>
      </div>
    </div>
  );
}
