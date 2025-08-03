'use client';

import { useState } from 'react';
import SupplierFunnel from '../components/SupplierFunnel';
import SupplierTable from '../components/SupplierTable';
import RequestSidebar from '../components/RequestSidebar';

export default function Home() {
  const [selectedMetric, setSelectedMetric] = useState<'disclosing' | 'setting-targets' | 'reducing'>('disclosing');
  const [visualizationType, setVisualizationType] = useState<'suppliers' | 'spend' | 'emissions'>('emissions');
  const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Mock data for suppliers
  const suppliers = [
    // Laggards (Low Maturity) - 12 suppliers (60%)
    {
      id: '1',
      name: 'Eco Materials Co',
      spend: 950000,
      emissions: 15000,
      maturity: 'low',
      disclosing: false,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['disclosing', 'setting-targets', 'reducing']
    },
    {
      id: '2',
      name: 'Traditional Industries',
      spend: 800000,
      emissions: 18000,
      maturity: 'low',
      disclosing: false,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['disclosing', 'setting-targets', 'reducing']
    },
    {
      id: '3',
      name: 'Legacy Systems Corp',
      spend: 1100000,
      emissions: 25000,
      maturity: 'low',
      disclosing: false,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['disclosing', 'setting-targets', 'reducing']
    },
    {
      id: '4',
      name: 'Outdated Tech Inc',
      spend: 900000,
      emissions: 20000,
      maturity: 'low',
      disclosing: false,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['disclosing', 'setting-targets', 'reducing']
    },
    {
      id: '5',
      name: 'Slow Adopters Co',
      spend: 750000,
      emissions: 16000,
      maturity: 'low',
      disclosing: false,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['disclosing', 'setting-targets', 'reducing']
    },
    {
      id: '6',
      name: 'Resistant Change Ltd',
      spend: 850000,
      emissions: 19000,
      maturity: 'low',
      disclosing: false,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['disclosing', 'setting-targets', 'reducing']
    },
    {
      id: '7',
      name: 'Backward Thinking Inc',
      spend: 700000,
      emissions: 14000,
      maturity: 'low',
      disclosing: false,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['disclosing', 'setting-targets', 'reducing']
    },
    {
      id: '8',
      name: 'Old School Corp',
      spend: 650000,
      emissions: 12000,
      maturity: 'low',
      disclosing: false,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['disclosing', 'setting-targets', 'reducing']
    },
    {
      id: '9',
      name: 'Stuck in Past Ltd',
      spend: 720000,
      emissions: 13500,
      maturity: 'low',
      disclosing: false,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['disclosing', 'setting-targets', 'reducing']
    },
    {
      id: '10',
      name: 'No Progress Co',
      spend: 680000,
      emissions: 12500,
      maturity: 'low',
      disclosing: false,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['disclosing', 'setting-targets', 'reducing']
    },
    {
      id: '11',
      name: 'Behind Times Inc',
      spend: 780000,
      emissions: 14500,
      maturity: 'low',
      disclosing: false,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['disclosing', 'setting-targets', 'reducing']
    },
    {
      id: '12',
      name: 'Laggard Leaders',
      spend: 820000,
      emissions: 15500,
      maturity: 'low',
      disclosing: false,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['disclosing', 'setting-targets', 'reducing']
    },
    // Making Progress (Medium Maturity) - 6 suppliers (30%)
    {
      id: '13',
      name: 'Tech Solutions Ltd',
      spend: 1800000,
      emissions: 32000,
      maturity: 'medium',
      disclosing: true,
      settingTargets: true,
      reducing: false,
      missingCriteria: ['reducing']
    },
    {
      id: '14',
      name: 'Global Manufacturing',
      spend: 3200000,
      emissions: 58000,
      maturity: 'medium',
      disclosing: true,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['setting-targets', 'reducing']
    },
    {
      id: '15',
      name: 'Green Energy Partners',
      spend: 1200000,
      emissions: 22000,
      maturity: 'medium',
      disclosing: true,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['setting-targets', 'reducing']
    },
    {
      id: '16',
      name: 'Future Forward Ltd',
      spend: 1500000,
      emissions: 28000,
      maturity: 'medium',
      disclosing: true,
      settingTargets: true,
      reducing: false,
      missingCriteria: ['reducing']
    },
    {
      id: '17',
      name: 'Progressive Solutions',
      spend: 1600000,
      emissions: 30000,
      maturity: 'medium',
      disclosing: true,
      settingTargets: false,
      reducing: false,
      missingCriteria: ['setting-targets', 'reducing']
    },
    {
      id: '18',
      name: 'Innovation Partners',
      spend: 1900000,
      emissions: 35000,
      maturity: 'medium',
      disclosing: true,
      settingTargets: true,
      reducing: false,
      missingCriteria: ['reducing']
    },
    // Leaders (High Maturity) - 2 suppliers (10%)
    {
      id: '19',
      name: 'Acme Corp',
      spend: 2500000,
      emissions: 45000,
      maturity: 'high',
      disclosing: true,
      settingTargets: true,
      reducing: true,
      missingCriteria: []
    },
    {
      id: '20',
      name: 'Carbon Neutral Inc',
      spend: 2800000,
      emissions: 42000,
      maturity: 'high',
      disclosing: true,
      settingTargets: true,
      reducing: true,
      missingCriteria: []
    }
  ];

  const handleRequestSuppliers = () => {
    setIsSidebarOpen(true);
  };

  const handleSelectAll = () => {
    if (selectedSuppliers.length === suppliers.length) {
      setSelectedSuppliers([]);
    } else {
      setSelectedSuppliers(suppliers.map(s => s.id));
    }
  };

  const handleSelectSupplier = (supplierId: string) => {
    setSelectedSuppliers(prev => 
      prev.includes(supplierId) 
        ? prev.filter(id => id !== supplierId)
        : [...prev, supplierId]
    );
  };

  return (
    <main className="flex h-screen bg-gray-50">
      {/* Left side - Funnel */}
      <div className="w-[35%] border-r border-gray-200 bg-white p-6">
        <SupplierFunnel
          suppliers={suppliers}
          selectedMetric={selectedMetric}
          setSelectedMetric={setSelectedMetric}
          visualizationType={visualizationType}
          setVisualizationType={setVisualizationType}
        />
      </div>
      
      {/* Right side - Supplier Table */}
      <div className="w-[65%] bg-white p-6">
        <SupplierTable
          suppliers={suppliers}
          selectedSuppliers={selectedSuppliers}
          onSelectSupplier={handleSelectSupplier}
          onSelectAll={handleSelectAll}
          onRequest={handleRequestSuppliers}
          selectedMetric={selectedMetric}
        />
      </div>

      {/* Request Sidebar */}
      <RequestSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        selectedSuppliers={selectedSuppliers}
        suppliers={suppliers}
      />
    </main>
  );
}
