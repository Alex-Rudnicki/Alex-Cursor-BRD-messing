'use client';

import { useState } from 'react';

interface Supplier {
  id: string;
  name: string;
  spend: number;
  emissions: number;
  maturity: 'high' | 'medium' | 'low';
  disclosing: boolean;
  settingTargets: boolean;
  reducing: boolean;
  missingCriteria: string[];
}

interface SupplierFunnelProps {
  suppliers: Supplier[];
  selectedMetric: 'disclosing' | 'setting-targets' | 'reducing';
  setSelectedMetric: (metric: 'disclosing' | 'setting-targets' | 'reducing') => void;
  visualizationType: 'suppliers' | 'spend' | 'emissions';
  setVisualizationType: (type: 'suppliers' | 'spend' | 'emissions') => void;
}

export default function SupplierFunnel({
  suppliers,
  selectedMetric,
  setSelectedMetric,
  visualizationType,
  setVisualizationType
}: SupplierFunnelProps) {
  const [hoveredSection, setHoveredSection] = useState<'laggards' | 'progress' | 'leaders' | null>(null);
  const [showGearTooltip, setShowGearTooltip] = useState(false);

  const calculateFunnelData = () => {
    const high = suppliers.filter(s => s.maturity === 'high');
    const medium = suppliers.filter(s => s.maturity === 'medium');
    const low = suppliers.filter(s => s.maturity === 'low');

    const getValue = (segment: Supplier[]) => {
      switch (visualizationType) {
        case 'suppliers':
          return segment.length;
        case 'spend':
          return segment.reduce((sum, s) => sum + s.spend, 0);
        case 'emissions':
          return segment.reduce((sum, s) => sum + s.emissions, 0);
      }
    };

    const total = getValue(suppliers);
    const highValue = getValue(high);
    const mediumValue = getValue(medium);
    const lowValue = getValue(low);

    return {
      high: { count: high.length, value: highValue, percentage: (highValue / total) * 100 },
      medium: { count: medium.length, value: mediumValue, percentage: (mediumValue / total) * 100 },
      low: { count: low.length, value: lowValue, percentage: (lowValue / total) * 100 }
    };
  };

  const funnelData = calculateFunnelData();

  const formatValue = (value: number) => {
    switch (visualizationType) {
      case 'suppliers':
        return `${value} suppliers`;
      case 'spend':
        return `$${(value / 1000000).toFixed(1)}M`;
      case 'emissions':
        return `${(value / 1000).toFixed(1)}k tCO2e`;
    }
  };

  const getMetricLabel = (metric: string) => {
    switch (metric) {
      case 'disclosing': return 'Disclosing';
      case 'setting-targets': return 'Setting Targets';
      case 'reducing': return 'Reducing';
      default: return metric;
    }
  };

  const getVisualizationLabel = (type: string) => {
    switch (type) {
      case 'suppliers': return '% of Suppliers';
      case 'spend': return '% of Spend';
      case 'emissions': return '% of Embodied Emissions';
      default: return type;
    }
  };

  return (
    <div className="h-full">
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Supplier Maturity Funnel</h1>
            <p className="text-gray-600">Track your suppliers' progress across sustainability metrics</p>
          </div>
          <button 
            className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            onMouseEnter={() => setShowGearTooltip(true)}
            onMouseLeave={() => setShowGearTooltip(false)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {/* Custom tooltip */}
            {showGearTooltip && (
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap z-50">
                Configure criteria
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Side-by-side dropdowns */}
      <div className="mb-8 flex space-x-4">
        {/* Criteria Dropdown */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Criteria
          </label>
          <select
            key={selectedMetric}
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value as 'disclosing' | 'setting-targets' | 'reducing')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="disclosing">Disclosing</option>
            <option value="setting-targets">Setting Targets</option>
            <option value="reducing">Reducing</option>
          </select>
        </div>

        {/* Metric Dropdown */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Metric
          </label>
          <select
            key={visualizationType}
            value={visualizationType}
            onChange={(e) => setVisualizationType(e.target.value as 'suppliers' | 'spend' | 'emissions')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="emissions">% of Embodied Emissions</option>
            <option value="spend">% of Spend</option>
            <option value="suppliers">% of Suppliers</option>
          </select>
        </div>
      </div>

      {/* Funnel Visualization - Stacking Trapezoids */}
      <div className="relative w-full h-80 flex flex-col items-center">
        {/* Laggards (Low Maturity) Trapezoid - TOP */}
        <div 
          className="relative bg-red-600 text-white rounded-t-lg cursor-pointer hover:bg-red-700 transition-colors"
          style={{ 
            width: `${Math.max(30, funnelData.low.percentage * 1.5)}%`,
            height: '120px',
            clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)'
          }}
          onMouseEnter={() => setHoveredSection('laggards')}
          onMouseLeave={() => setHoveredSection(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <h3 className="text-lg font-semibold">Laggards</h3>
          </div>
        </div>

        {/* Making Progress (Medium Maturity) Trapezoid - MIDDLE */}
        <div 
          className="relative bg-amber-500 text-white cursor-pointer hover:bg-amber-600 transition-colors"
          style={{ 
            width: `${Math.max(30, funnelData.medium.percentage * 1.5)}%`,
            height: '120px',
            clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)'
          }}
          onMouseEnter={() => setHoveredSection('progress')}
          onMouseLeave={() => setHoveredSection(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <h3 className="text-lg font-semibold">Making Progress</h3>
          </div>
        </div>

        {/* Leaders (High Maturity) Trapezoid - BOTTOM */}
        <div 
          className="relative bg-green-600 text-white rounded-b-lg cursor-pointer hover:bg-green-700 transition-colors"
          style={{ 
            width: `${Math.max(30, funnelData.high.percentage * 1.5)}%`,
            height: '120px',
            clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)'
          }}
          onMouseEnter={() => setHoveredSection('leaders')}
          onMouseLeave={() => setHoveredSection(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <h3 className="text-lg font-semibold">Leaders</h3>
          </div>
        </div>

        {/* Tooltip container - positioned outside the trapezoids */}
        {hoveredSection && (
          <div className="fixed bg-gray-900 text-white px-3 py-2 rounded-lg text-sm z-50" 
               style={{
                 left: '50%',
                 top: '50%',
                 transform: 'translate(-50%, -50%)'
               }}>
            {hoveredSection === 'laggards' && (
              <div>
                {funnelData.low.count} suppliers • {formatValue(funnelData.low.value)} • {funnelData.low.percentage.toFixed(1)}%
              </div>
            )}
            {hoveredSection === 'progress' && (
              <div>
                {funnelData.medium.count} suppliers • {formatValue(funnelData.medium.value)} • {funnelData.medium.percentage.toFixed(1)}%
              </div>
            )}
            {hoveredSection === 'leaders' && (
              <div>
                {funnelData.high.count} suppliers • {formatValue(funnelData.high.value)} • {funnelData.high.percentage.toFixed(1)}%
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
} 