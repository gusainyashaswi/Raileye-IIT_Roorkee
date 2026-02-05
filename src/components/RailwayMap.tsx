import React from 'react';

export function RailwayMap({ className = "w-full h-full max-w-[500px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 450" className={className} style={{ fontFamily: 'sans-serif' }}>
      {/* Background outline hint of India (very rough polygon) */}
      <path
        d="M 120 10 L 180 20 L 250 80 L 350 100 L 320 200 L 280 350 L 200 440 L 100 350 L 50 200 L 20 150 L 120 10 Z"
        fill="#e5e7eb"
        opacity="0.3"
      />

      {/* Corridor Lines */}
      {/* Delhi - Howrah */}
      <line x1="140" y1="80" x2="310" y2="180" stroke="#9ca3af" strokeWidth="3" />

      {/* Delhi - Mumbai */}
      <line x1="140" y1="80" x2="80" y2="280" stroke="#9ca3af" strokeWidth="3" />

      {/* Mumbai - Chennai */}
      <line x1="80" y1="280" x2="210" y2="380" stroke="#9ca3af" strokeWidth="3" />

      {/* Howrah - Chennai */}
      <line x1="310" y1="180" x2="210" y2="380" stroke="#9ca3af" strokeWidth="3" />

      {/* Delhi - Chennai (North-South / GT Route) */}
      <line x1="140" y1="80" x2="210" y2="380" stroke="#9ca3af" strokeWidth="3" strokeDasharray="4 2" />

      {/* Mumbai - Howrah (East-West) */}
      <line x1="80" y1="280" x2="310" y2="180" stroke="#9ca3af" strokeWidth="3" strokeDasharray="4 2" />

      {/* Highlighted Segments (Status Indication) */}

      {/* Kanpur - Prayagraj (High Alert Segment) */}
      <line x1="190" y1="110" x2="215" y2="125" stroke="#dc2626" strokeWidth="5" />

      {/* Itarsi - Nagpur (Medium Alert Segment) */}
      <line x1="160" y1="210" x2="180" y2="250" stroke="#f59e0b" strokeWidth="5" />

      {/* Cities / Junctions */}
      <MapNode x={140} y={80} label="New Delhi" align="top" isHub />
      <MapNode x={80} y={280} label="Mumbai" align="left" isHub />
      <MapNode x={310} y={180} label="Howrah (Kolkata)" align="right" isHub />
      <MapNode x={210} y={380} label="Chennai" align="bottom" isHub />

      <MapNode x={190} y={110} label="Kanpur" />
      <MapNode x={215} y={125} label="Prayagraj" />
      <MapNode x={250} y={145} label="Patna" />

      <MapNode x={160} y={210} label="Itarsi" align="left" />
      <MapNode x={180} y={250} label="Nagpur" align="right" />
      <MapNode x={130} y={180} label="Bhopal" align="left" />

      {/* Legend inside SVG for exportability */}
      <rect x="280" y="380" width="110" height="60" fill="white" stroke="#9ca3af" strokeWidth="1" />
      <circle cx="290" cy="395" r="4" fill="#dc2626" />
      <text x="300" y="398" fontSize="10" fill="#374151">Alert (Action Req)</text>

      <circle cx="290" cy="410" r="4" fill="#f59e0b" />
      <text x="300" y="413" fontSize="10" fill="#374151">Monitoring</text>

      <circle cx="290" cy="425" r="4" fill="#1e3a8a" />
      <text x="300" y="428" fontSize="10" fill="#374151">Major Hub</text>

    </svg>
  );
}

function MapNode({ x, y, label, align = 'bottom', isHub = false }: { x: number, y: number, label: string, align?: 'top' | 'bottom' | 'left' | 'right', isHub?: boolean }) {
  let textX = x;
  let textY = y;
  let anchor: "middle" | "end" | "start" = 'middle';

  const offset = isHub ? 14 : 10;

  switch (align) {
    case 'top': textY = y - offset; break;
    case 'bottom': textY = y + offset + 8; break;
    case 'left': textX = x - offset; anchor = 'end'; textY = y + 4; break;
    case 'right': textX = x + offset; anchor = 'start'; textY = y + 4; break;
  }

  return (
    <g>
      <circle cx={x} cy={y} r={isHub ? 6 : 3} fill={isHub ? "#1e3a8a" : "#4b5563"} stroke="white" strokeWidth="1.5" />
      <text x={textX} y={textY} textAnchor={anchor} fontSize={isHub ? "11" : "9"} fontWeight={isHub ? "bold" : "normal"} fill="#1f2937">
        {label}
      </text>
    </g>
  );
}
