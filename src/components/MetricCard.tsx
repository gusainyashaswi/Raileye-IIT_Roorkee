import React from 'react';

interface MetricCardProps {
  label: string;
  value: string;
  subtext: string;
  isAlert?: boolean;
}

export function MetricCard({ label, value, subtext, isAlert = false }: MetricCardProps) {
  return (
    <div className={`bg-white p-4 border border-l-4 shadow-sm h-full flex flex-col justify-between ${isAlert ? 'border-red-600 border-t-gray-300 border-r-gray-300 border-b-gray-300' : 'border-l-[#1e3a8a] border-t-gray-300 border-r-gray-300 border-b-gray-300'}`}>
      <div>
        <h3 className="text-xs font-bold uppercase text-gray-500 tracking-wide">{label}</h3>
        <div className={`text-2xl font-bold mt-1 ${isAlert ? 'text-red-700' : 'text-[#1a1a1a]'}`}>{value}</div>
      </div>
      <div className="mt-2 pt-2 border-t border-gray-100">
        <p className="text-[10px] text-gray-500 font-medium">{subtext}</p>
      </div>
    </div>
  );
}
