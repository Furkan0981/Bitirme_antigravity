import React from 'react';
import { 
  ArrowLeft, 
  Plus, 
  X, 
  ArrowRightLeft,
  Check,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { MOCK_COMPANIES } from '../../data/mockData';
import { cn } from '../../lib/utils';

export function Comparison({ onBack }: { onBack: () => void }) {
  const [selectedIds, setSelectedIds] = React.useState<string[]>(['1', '2']);

  const selectedCompanies = MOCK_COMPANIES.filter(c => selectedIds.includes(c.id));
  const availableCompanies = MOCK_COMPANIES.filter(c => !selectedIds.includes(c.id));

  const removeCompany = (id: string) => {
    setSelectedIds(selectedIds.filter(i => i !== id));
  };

  const addCompany = (id: string) => {
    if (selectedIds.length < 3) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full">
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Risk Comparison</h1>
            <p className="text-slate-500 text-sm">Compare up to 3 companies side-by-side.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <ArrowRightLeft size={16} className="mr-2" /> Reset
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedCompanies.map((company) => (
          <Card key={company.id} className="relative">
            <button 
              onClick={() => removeCompany(company.id)}
              className="absolute top-4 right-4 p-1.5 bg-slate-100 text-slate-500 rounded-full hover:bg-red-50 hover:text-red-600 transition-colors z-10"
            >
              <X size={14} />
            </button>
            <CardHeader className="pt-8">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center font-bold text-white text-xl mb-4">
                  {company.ticker}
                </div>
                <h3 className="font-bold text-slate-900">{company.name}</h3>
                <p className="text-xs text-slate-500 mb-2">{company.sector}</p>
                <Badge status={company.status} />
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <span>Risk Score</span>
                  <span className="text-slate-900">{company.riskScore}/100</span>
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

              <div className="space-y-4 pt-4 border-t border-slate-100">
                {Object.entries(company.financials).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <span className="text-xs text-slate-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="text-sm font-bold text-slate-900">{(value as number).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-400 uppercase mb-3">Top Risk Factor</p>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <AlertCircle size={16} className="text-amber-500" />
                  <span className="text-xs font-medium text-slate-700">{company.featureImportance[0].feature}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {selectedIds.length < 3 && (
          <Card className="border-dashed border-2 border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center py-12">
            <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 mb-4">
              <Plus size={24} />
            </div>
            <h3 className="font-bold text-slate-900">Add Company</h3>
            <p className="text-xs text-slate-500 mt-1 mb-6">Select another company to compare</p>
            <div className="w-full px-6 space-y-2">
              {availableCompanies.map(c => (
                <button 
                  key={c.id}
                  onClick={() => addCompany(c.id)}
                  className="w-full flex items-center justify-between p-2 rounded-lg bg-white border border-slate-100 hover:border-slate-300 transition-all text-left"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">{c.ticker}</span>
                    <span className="text-[10px] text-slate-500 truncate max-w-[100px]">{c.name}</span>
                  </div>
                  <Plus size={14} className="text-slate-400" />
                </button>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
