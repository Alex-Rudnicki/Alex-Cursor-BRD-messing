'use client';

import { useState } from 'react';

type TabType = 'chart' | 'table' | 'compare' | 'detail';

interface ForecastData {
  year: number;
  optimistic: number;
  pessimistic: number;
  base: number;
  target: number;
}

const forecastData: ForecastData[] = [
  { year: 2025, optimistic: 22000, pessimistic: 26000, base: 24000, target: 18000 },
  { year: 2030, optimistic: 18000, pessimistic: 22000, base: 20000, target: 14000 },
  { year: 2035, optimistic: 14000, pessimistic: 18000, base: 16000, target: 10000 },
  { year: 2040, optimistic: 10000, pessimistic: 14000, base: 12000, target: 7000 },
  { year: 2045, optimistic: 5794, pessimistic: 13939, base: 7095, target: 5000 },
  { year: 2050, optimistic: 4000, pessimistic: 10000, base: 7000, target: 3000 },
];

export default function ForecastAnalysis() {
  const [activeTab, setActiveTab] = useState<TabType>('chart');

  const tabs: { id: TabType; label: string }[] = [
    { id: 'chart', label: 'Chart' },
    { id: 'table', label: 'Table' },
    { id: 'compare', label: 'Compare' },
    { id: 'detail', label: 'Detail' },
  ];

  const currentValues = forecastData[forecastData.length - 2]; // 2045 values

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Forecast comparison</h1>
            <p className="text-sm text-gray-500">Scope 1-3 (upstream)</p>
          </div>
          <div className="flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Content */}
      <div className="flex-1 p-6">
        {activeTab === 'chart' && (
          <div className="h-full">
            {/* Chart Container */}
            <div className="relative h-80 bg-white border border-gray-200 rounded-lg p-4">
              {/* Y-axis labels */}
              <div className="absolute left-4 top-4 bottom-4 flex flex-col justify-between text-xs text-gray-500">
                <span>26K</span>
                <span>19.5K</span>
                <span>13K</span>
                <span>6.5K</span>
                <span>0</span>
              </div>

              {/* Chart area */}
              <div className="ml-12 h-full relative">
                {/* Grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="border-t border-gray-100 h-0"></div>
                  ))}
                </div>

                {/* Chart lines */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
                  {/* Optimistic line (green) */}
                  <polyline
                    points="0,60 80,120 160,180 240,240 320,280 400,300"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="2"
                  />
                  
                  {/* Pessimistic line (blue) */}
                  <polyline
                    points="0,20 80,80 160,140 240,200 320,240 400,260"
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="2"
                  />
                  
                  {/* Base line (light blue) */}
                  <polyline
                    points="0,40 80,100 160,160 240,220 320,260 400,280"
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="2"
                  />
                  
                  {/* Target line (red dashed) */}
                  <polyline
                    points="0,80 80,140 160,200 240,260 320,280 400,290"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                  
                  {/* Hover indicator line at 2040 */}
                  <line
                    x1="240"
                    y1="0"
                    x2="240"
                    y2="300"
                    stroke="#D1D5DB"
                    strokeWidth="1"
                    strokeDasharray="3,3"
                  />
                </svg>

                {/* Current values box */}
                <div className="absolute top-4 right-4 bg-white border border-blue-200 rounded-md p-3 shadow-sm">
                  <div className="text-xs space-y-1">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded"></div>
                      <span className="text-gray-600">Optimistic: {currentValues.optimistic.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded"></div>
                      <span className="text-gray-600">Pessimistic: {currentValues.pessimistic.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-300 rounded"></div>
                      <span className="text-gray-600">Base: {currentValues.base.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded"></div>
                      <span className="text-gray-600">Target: {currentValues.target.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* X-axis labels */}
              <div className="mt-4 ml-12 flex justify-between text-xs text-gray-500">
                <span>2025</span>
                <span>2030</span>
                <span>2035</span>
                <span>2040</span>
                <span>2045</span>
                <span>2050</span>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-6 flex justify-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span className="text-sm text-gray-700">Optimistic</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span className="text-sm text-gray-700">Pessimistic</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-300 rounded"></div>
                <span className="text-sm text-gray-700">Base</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <span className="text-sm text-gray-700">Target</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'table' && (
          <div className="h-full">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Optimistic</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pessimistic</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Base</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Target</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {forecastData.map((data) => (
                    <tr key={data.year}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{data.year}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{data.optimistic.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{data.pessimistic.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{data.base.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{data.target.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'compare' && (
          <div className="h-full flex items-center justify-center">
            <p className="text-gray-500">Compare view coming soon...</p>
          </div>
        )}

        {activeTab === 'detail' && (
          <div className="h-full flex items-center justify-center">
            <p className="text-gray-500">Detail view coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
} 