import React from 'react';
import { MapPin, Info, Layers, Crosshair, AlertTriangle, ShieldCheck } from 'lucide-react';
import { RailwayMap } from '../RailwayMap';

export function NetworkMap() {
  return (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex justify-between items-center border-b border-gray-300 pb-2">
        <div className="text-xs text-gray-500">
          Home &gt; Operations &gt; <span className="font-bold text-gray-700">Network Map</span>
        </div>
        <div className="text-xs font-mono text-gray-600">
          System Date: Thursday, 05 February 2026 | 14:35 HRS IST
        </div>
      </div>

      {/* KPI Header for Map */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white border border-gray-300 p-3 shadow-sm flex items-center justify-between">
           <div>
             <div className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">Zones Covered</div>
             <div className="text-2xl font-bold text-[#1e3a8a]">12 <span className="text-xs font-normal text-gray-400">/ 18</span></div>
           </div>
           <div className="bg-blue-50 p-2 rounded-full text-blue-700">
             <MapPin size={16} />
           </div>
        </div>
        <div className="bg-white border border-gray-300 p-3 shadow-sm flex items-center justify-between">
           <div>
             <div className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">Corridors Active</div>
             <div className="text-2xl font-bold text-gray-800">08 <span className="text-xs font-normal text-gray-400">Routes</span></div>
           </div>
           <div className="bg-green-50 p-2 rounded-full text-green-700">
             <ShieldCheck size={16} />
           </div>
        </div>
        <div className="bg-white border border-gray-300 p-3 shadow-sm flex items-center justify-between">
           <div>
             <div className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">Attention Areas</div>
             <div className="text-2xl font-bold text-red-700">03 <span className="text-xs font-normal text-gray-400">Critical</span></div>
           </div>
           <div className="bg-red-50 p-2 rounded-full text-red-700">
             <AlertTriangle size={16} />
           </div>
        </div>
        <div className="bg-white border border-gray-300 p-3 shadow-sm flex items-center justify-between">
           <div>
             <div className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">Drone Coverage</div>
             <div className="text-2xl font-bold text-gray-800">62% <span className="text-xs font-normal text-gray-400">Network</span></div>
           </div>
           <div className="bg-gray-100 p-2 rounded-full text-gray-600">
             <Crosshair size={16} />
           </div>
        </div>
      </div>

      {/* Main Map Container */}
      <div className="flex-1 bg-white border border-gray-300 shadow-sm flex flex-col min-h-[600px] relative">
        
        {/* Map Toolbar */}
        <div className="bg-gray-50 border-b border-gray-200 px-4 py-2 flex justify-between items-center">
          <div className="flex items-center gap-4">
             <h2 className="text-sm font-bold text-[#1e3a8a] flex items-center gap-2">
               <MapPin size={16} /> Operational View
             </h2>
             <div className="h-4 w-px bg-gray-300"></div>
             <div className="flex gap-2">
                <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-800 border border-blue-200 rounded-sm font-medium">Live Feed</span>
                <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 border border-gray-200 rounded-sm">Historical</span>
             </div>
          </div>
          <div className="flex gap-2 text-xs">
             <button className="px-3 py-1 bg-white border border-gray-300 hover:bg-gray-50 flex items-center gap-1 shadow-sm">
               <Layers size={14} /> Toggle Layers
             </button>
             <button className="px-3 py-1 bg-white border border-gray-300 hover:bg-gray-50 flex items-center gap-1 shadow-sm">
               <Info size={14} /> Overlay Details
             </button>
          </div>
        </div>

        {/* Map Viewport */}
        <div className="flex-1 bg-[#eef2ff] relative overflow-hidden flex items-center justify-center">
            {/* The SVG Map */}
            <div className="relative w-full h-full p-12">
               <RailwayMap className="w-full h-full opacity-90" />
               
               {/* Overlay: Zone Labels (Absolute Positioning) */}
               <div className="absolute top-[20%] left-[25%] bg-white/80 backdrop-blur-sm border border-gray-400 px-2 py-0.5 text-[10px] font-bold text-gray-800 shadow-sm rounded-sm">
                 NR: Northern Zone
               </div>
               <div className="absolute top-[45%] left-[20%] bg-white/80 backdrop-blur-sm border border-gray-400 px-2 py-0.5 text-[10px] font-bold text-gray-800 shadow-sm rounded-sm">
                 WR: Western Zone
               </div>
               <div className="absolute top-[40%] right-[25%] bg-white/80 backdrop-blur-sm border border-gray-400 px-2 py-0.5 text-[10px] font-bold text-gray-800 shadow-sm rounded-sm">
                 ER: Eastern Zone
               </div>
               <div className="absolute bottom-[20%] left-[45%] bg-white/80 backdrop-blur-sm border border-gray-400 px-2 py-0.5 text-[10px] font-bold text-gray-800 shadow-sm rounded-sm">
                 SR: Southern Zone
               </div>

               {/* Overlay: Status Blips */}
               <div className="absolute top-[30%] left-[40%]">
                 <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border border-white"></span>
                 </span>
               </div>
               <div className="absolute top-[50%] left-[55%]">
                 <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500 border border-white"></span>
                 </span>
               </div>
            </div>

            {/* Permanent Legend Panel (Bottom Right) */}
            <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur border border-gray-300 shadow-md p-3 min-w-[200px]">
               <h4 className="text-xs font-bold text-gray-700 border-b border-gray-200 pb-1 mb-2">Map Legend</h4>
               <div className="space-y-2 text-[11px]">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#1e3a8a] border border-white shadow-sm"></div>
                    <span className="text-gray-600">Zonal Headquarters</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-600 animate-pulse"></div>
                    <span className="text-gray-600 font-medium">Critical Defect Alert</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-gray-600">Monitoring In-Progress</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-1 w-6 bg-gray-400 rounded-full"></div>
                    <span className="text-gray-600">Electrified Double Line</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-1 w-6 bg-blue-300 border-t border-b border-blue-500 h-1.5"></div>
                    <span className="text-gray-600">High-Density Corridor</span>
                  </div>
               </div>
            </div>

            {/* Scale Indicator */}
            <div className="absolute bottom-4 left-4 bg-white/60 px-2 py-1 text-[10px] border border-gray-300 text-gray-600">
               Scale: 1:5,000,000
            </div>
        </div>
      </div>
    </div>
  );
}
