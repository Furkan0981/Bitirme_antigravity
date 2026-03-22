/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './components/dashboard/Dashboard';
import { Explorer } from './components/company/Explorer';
import { CompanyDetail } from './components/company/CompanyDetail';
import { Comparison } from './components/company/Comparison';
import { MOCK_COMPANIES } from './data/mockData';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);

  const handleSelectCompany = (id: string) => {
    setSelectedCompanyId(id);
    setActivePage('detail');
  };

  const selectedCompany = MOCK_COMPANIES.find(c => c.id === selectedCompanyId);

  return (
    <Layout activePage={activePage} setActivePage={setActivePage}>
      {activePage === 'dashboard' && <Dashboard />}
      {activePage === 'explorer' && <Explorer onSelectCompany={handleSelectCompany} />}
      {activePage === 'analysis' && <Comparison onBack={() => setActivePage('dashboard')} />}
      {activePage === 'detail' && selectedCompany && (
        <CompanyDetail 
          company={selectedCompany} 
          onBack={() => setActivePage('explorer')} 
        />
      )}
      {activePage === 'settings' && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">⚙️</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">Settings</h2>
          <p className="text-slate-500 mt-2">Platform configuration and user preferences.</p>
        </div>
      )}
    </Layout>
  );
}
