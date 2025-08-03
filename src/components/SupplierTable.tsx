'use client';

import { useState, useEffect, useRef } from 'react';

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

interface SupplierTableProps {
  suppliers: Supplier[];
  selectedSuppliers: string[];
  onSelectSupplier: (supplierId: string) => void;
  onSelectAll: () => void;
  onRequest: () => void;
  selectedMetric: 'disclosing' | 'setting-targets' | 'reducing';
}

export default function SupplierTable({
  suppliers,
  selectedSuppliers,
  onSelectSupplier,
  onSelectAll,
  onRequest,
  selectedMetric
}: SupplierTableProps) {
  const [selectedMaturities, setSelectedMaturities] = useState<string[]>(['low', 'medium', 'high']);
  const [isMaturityDropdownOpen, setIsMaturityDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle clicking outside the dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsMaturityDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const getMaturityColor = (maturity: string) => {
    switch (maturity) {
      case 'high': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMaturityLabel = (maturity: string) => {
    switch (maturity) {
      case 'high': return 'Leader';
      case 'medium': return 'Making Progress';
      case 'low': return 'Laggard';
      default: return maturity;
    }
  };

  const getCriteriaStatus = (supplier: Supplier, criteria: string) => {
    switch (criteria) {
      case 'disclosing':
        return supplier.disclosing;
      case 'setting-targets':
        return supplier.settingTargets;
      case 'reducing':
        return supplier.reducing;
      default:
        return false;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatEmissions = (emissions: number) => {
    return `${(emissions / 1000).toFixed(1)}k tCO2e`;
  };

  // Generate column headers based on selected criteria
  const getColumnHeaders = () => {
    switch (selectedMetric) {
      case 'disclosing':
        return [
          'Disclosed (2024)',
          'Disclosing All Relevant Cats',
          'Total Upstream Emission Factor',
          '3rd Party Assured'
        ];
      case 'setting-targets':
        return [
          'Near Term (all scopes)',
          'Near Term SBTi (all scopes)',
          'Net Zero (all scopes)',
          'Net Zero SBTi (all scopes)'
        ];
      case 'reducing':
        return [
          'Reducing',
          'Setting Targets',
          'Disclosing'
        ];
      default:
        return [];
    }
  };

  // Generate mock data for columns based on selected criteria
  const getColumnData = (supplier: Supplier, columnIndex: number) => {
    const random = Math.random();
    
    switch (selectedMetric) {
      case 'disclosing':
        switch (columnIndex) {
          case 0: // Disclosed (2024)
            return random > 0.3;
          case 1: // Disclosing All Relevant Cats
            return random > 0.5;
          case 2: // Has Total Upstream Emission Factor
            return random > 0.7;
          case 3: // 3rd Party Assured
            return random > 0.8;
          default:
            return false;
        }
      case 'setting-targets':
        switch (columnIndex) {
          case 0: // Near Term (all scopes)
            return random > 0.4;
          case 1: // Near Term SBTi validated (all scopes)
            return random > 0.6;
          case 2: // Net Zero (all scopes)
            return random > 0.8;
          case 3: // Net Zero SBTi validated (all scopes)
            return random > 0.9;
          default:
            return false;
        }
      case 'reducing':
        switch (columnIndex) {
          case 0: // Reducing
            return supplier.reducing;
          case 1: // Setting Targets
            return supplier.settingTargets;
          case 2: // Disclosing
            return supplier.disclosing;
          default:
            return false;
        }
      default:
        return false;
    }
  };

  // Generate missing criteria based on selected criteria
  const getMissingCriteria = (supplier: Supplier) => {
    const missingCriteria: string[] = [];
    
    // Leaders should have all criteria met
    if (supplier.maturity === 'high') {
      return missingCriteria;
    }
    
    // Laggards should have more missing criteria than Making Progress
    const isLaggard = supplier.maturity === 'low';
    const baseThreshold = isLaggard ? 0.3 : 0.6; // Laggards more likely to have missing criteria
    
    switch (selectedMetric) {
      case 'disclosing':
        if (Math.random() > baseThreshold) missingCriteria.push('2024 disclosure');
        if (Math.random() > baseThreshold) missingCriteria.push('Scope 3.1');
        if (Math.random() > baseThreshold) missingCriteria.push('Scope 3.2');
        if (Math.random() > baseThreshold) missingCriteria.push('Revenue');
        if (Math.random() > baseThreshold) missingCriteria.push('Assurance');
        break;
      case 'setting-targets':
        if (Math.random() > baseThreshold) missingCriteria.push('Near Term: Scope 1');
        if (Math.random() > baseThreshold) missingCriteria.push('Near Term: Scope 2');
        if (Math.random() > baseThreshold) missingCriteria.push('Near Term: Scope 3');
        if (Math.random() > baseThreshold) missingCriteria.push('Net Zero: Scope 1');
        if (Math.random() > baseThreshold) missingCriteria.push('Net Zero: Scope 2');
        if (Math.random() > baseThreshold) missingCriteria.push('Net Zero: Scope 3');
        if (Math.random() > baseThreshold) missingCriteria.push('SBTi Validation: None');
        break;
      case 'reducing':
        if (!supplier.reducing) missingCriteria.push('Reducing');
        if (!supplier.settingTargets) missingCriteria.push('Setting Targets');
        if (!supplier.disclosing) missingCriteria.push('Disclosing');
        break;
    }
    
    return missingCriteria;
  };

  // Filter suppliers based on selected maturities
  const filteredSuppliers = suppliers.filter(supplier => 
    selectedMaturities.includes(supplier.maturity)
  );

  // Handle maturity filter changes
  const handleMaturityFilterChange = (maturity: string) => {
    setSelectedMaturities(prev => 
      prev.includes(maturity) 
        ? prev.filter(m => m !== maturity)
        : [...prev, maturity]
    );
  };

  return (
    <div className="h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Supplier Management</h2>
        <p className="text-gray-600">Review and manage your suppliers' sustainability progress</p>
      </div>

      {/* Maturity Filter */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Filter by Maturity
        </label>
        <div className="relative w-48">
          <button
            onClick={() => setIsMaturityDropdownOpen(!isMaturityDropdownOpen)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 flex justify-between items-center"
          >
            <span>
              {selectedMaturities.length === 3 ? 'All' : 
               selectedMaturities.length === 0 ? 'None' :
               selectedMaturities.map(m => {
                 switch(m) {
                   case 'low': return 'Laggard';
                   case 'medium': return 'Making Progress';
                   case 'high': return 'Leader';
                   default: return m;
                 }
               }).join(', ')
              }
            </span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {isMaturityDropdownOpen && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg" ref={dropdownRef}>
              {[
                { value: 'low', label: 'Laggard' },
                { value: 'medium', label: 'Making Progress' },
                { value: 'high', label: 'Leader' }
              ].map((maturity) => (
                <label key={maturity.value} className="flex items-center px-3 py-2 hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedMaturities.includes(maturity.value)}
                    onChange={() => handleMaturityFilterChange(maturity.value)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-2"
                  />
                  <span className="text-sm text-gray-900">{maturity.label}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Header with actions */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={selectedSuppliers.length === filteredSuppliers.length && filteredSuppliers.length > 0}
              onChange={onSelectAll}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">
              Select All ({selectedSuppliers.length}/{filteredSuppliers.length})
            </span>
          </label>
        </div>
        
        <button
          onClick={onRequest}
          disabled={selectedSuppliers.length === 0}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          Request ({selectedSuppliers.length})
        </button>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[120px]">
                Supplier
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[100px]">
                Maturity
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[140px]">
                Embodied Emissions
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[120px]">
                Missing Criteria
              </th>
              {getColumnHeaders().map((header, index) => (
                <th key={index} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[160px]">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredSuppliers.map((supplier) => (
              <tr key={supplier.id} className="hover:bg-gray-50">
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedSuppliers.includes(supplier.id)}
                      onChange={() => onSelectSupplier(supplier.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-3"
                    />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{supplier.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getMaturityColor(supplier.maturity)}`}>
                    {getMaturityLabel(supplier.maturity)}
                  </span>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                  {formatEmissions(supplier.emissions)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                  {(() => {
                    const missingCriteria = getMissingCriteria(supplier);
                    return missingCriteria.length > 0 ? (
                      <div className="space-y-1">
                        {missingCriteria.map((criteria, index) => (
                          <div key={index} className="text-xs text-red-600">
                            • {criteria}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="text-green-600 text-xs">All criteria met</span>
                    );
                  })()}
                </td>
                {getColumnHeaders().map((header, index) => (
                  <td key={index} className="px-4 py-4 whitespace-nowrap">
                    {getColumnData(supplier, index) ? (
                      <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                        ✓ Yes
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                        ✗ No
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
} 