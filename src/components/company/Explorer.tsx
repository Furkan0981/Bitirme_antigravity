import React, { useState } from 'react';
import { 
  Search as SearchIcon, 
  Filter, 
  ChevronDown, 
  ArrowUpDown,
  MoreHorizontal,
  Eye,
  BarChart2,
  Download,
  LayoutGrid,
  List
} from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { MOCK_COMPANIES } from '../../data/mockData';
import { cn } from '../../lib/utils';

export function Explorer({ onSelectCompany }: { onSelectCompany: (id: string) => void }) {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCompanies = MOCK_COMPANIES.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.ticker.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Company Explorer</h1>
          <p className="text-slate-500 text-sm">Search and filter through BIST-listed companies.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-white border border-slate-200 rounded-xl p-1">
            <button 
              onClick={() => setViewMode('list')}
              className={cn('p-1.5 rounded-lg transition-colors', viewMode === 'list' ? 'bg-slate-100 text-slate-900' : 'text-slate-400')}
            >
              <List size={18} />
            </button>
            <button 
              onClick={() => setViewMode('grid')}
              className={cn('p-1.5 rounded-lg transition-colors', viewMode === 'grid' ? 'bg-slate-100 text-slate-900' : 'text-slate-400')}
            >
              <LayoutGrid size={18} />
            </button>
          </div>
          <Button variant="outline" size="sm">
            <Download size={16} className="mr-2" /> Export
          </Button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by ticker or name..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="relative">
          <select className="w-full appearance-none pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all text-sm font-medium text-slate-700">
            <option>All Sectors</option>
            <option>Manufacturing</option>
            <option>Banking</option>
            <option>Transportation</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
        </div>
        <div className="relative">
          <select className="w-full appearance-none pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all text-sm font-medium text-slate-700">
            <option>Risk Level: All</option>
            <option>Healthy</option>
            <option>Moderate</option>
            <option>Distressed</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
        </div>
      </div>

      {viewMode === 'list' ? (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-y border-slate-100">
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <div className="flex items-center gap-1 cursor-pointer hover:text-slate-900">
                      Company <ArrowUpDown size={12} />
                    </div>
                  </th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Sector</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <div className="flex items-center gap-1 cursor-pointer hover:text-slate-900">
                      Risk Score <ArrowUpDown size={12} />
                    </div>
                  </th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCompanies.map((company) => (
                  <tr key={company.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-600 text-xs">
                          {company.ticker.substring(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{company.ticker}</p>
                          <p className="text-xs text-slate-500">{company.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{company.sector}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className={cn(
                          'text-sm font-bold',
                          company.riskScore > 60 ? 'text-red-600' : company.riskScore > 30 ? 'text-amber-600' : 'text-emerald-600'
                        )}>
                          {company.riskScore}
                        </span>
                        <div className="flex-1 h-1.5 min-w-[80px] bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                          <div 
                            className={cn(
                              'h-full rounded-full',
                              company.riskScore > 60 ? 'bg-red-500' : company.riskScore > 30 ? 'bg-amber-500' : 'bg-emerald-500'
                            )}
                            style={{ width: `${company.riskScore}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge status={company.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-slate-400 hover:text-indigo-600"
                          onClick={() => onSelectCompany(company.id)}
                        >
                          <Eye size={18} />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-900">
                          <MoreHorizontal size={18} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
            <p className="text-xs text-slate-500">Showing 1 to {filteredCompanies.length} of {MOCK_COMPANIES.length} entries</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm" className="bg-white">1</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCompanies.map((company) => (
            <Card key={company.id} className="group hover:border-slate-300 transition-all hover:shadow-md">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center font-bold text-white text-sm">
                    {company.ticker}
                  </div>
                  <Badge status={company.status} />
                </div>
                <h3 className="font-bold text-slate-900">{company.name}</h3>
                <p className="text-xs text-slate-500 mb-4">{company.sector}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Risk Score</span>
                    <span className="font-bold text-slate-900">{company.riskScore}/100</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        'h-full rounded-full',
                        company.riskScore > 60 ? 'bg-red-500' : company.riskScore > 30 ? 'bg-amber-500' : 'bg-emerald-500'
                      )}
                      style={{ width: `${company.riskScore}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mt-6 flex gap-2">
                  <Button 
                    className="flex-1" 
                    variant="outline" 
                    size="sm"
                    onClick={() => onSelectCompany(company.id)}
                  >
                    View Details
                  </Button>
                  <Button variant="outline" size="icon" className="shrink-0">
                    <BarChart2 size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
