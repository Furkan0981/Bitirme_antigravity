import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Info, 
  Download, 
  Share2,
  Calendar,
  Globe,
  Building2,
  PieChart as PieChartIcon,
  Activity,
  History,
  FileText
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Company } from '../../types';
import { cn } from '../../lib/utils';

interface CompanyDetailProps {
  company: Company;
  onBack: () => void;
}

export function CompanyDetail({ company, onBack }: CompanyDetailProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'financials' | 'model' | 'history'>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: PieChartIcon },
    { id: 'financials', label: 'Financials', icon: Activity },
    { id: 'model', label: 'Model Insights', icon: FileText },
    { id: 'history', label: 'History', icon: History },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full">
            <ArrowLeft size={20} />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900">{company.name}</h1>
              <span className="text-slate-400 font-mono text-lg">{company.ticker}</span>
              <Badge status={company.status} />
            </div>
            <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
              <span className="flex items-center gap-1"><Building2 size={14} /> {company.sector}</span>
              <span className="flex items-center gap-1"><Calendar size={14} /> Fiscal Year {company.year}</span>
              <span className="flex items-center gap-1"><Globe size={14} /> Borsa Istanbul</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Share2 size={16} className="mr-2" /> Share
          </Button>
          <Button size="sm">
            <Download size={16} className="mr-2" /> Export Report
          </Button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              'flex items-center gap-2 px-6 py-3 text-sm font-medium transition-all relative whitespace-nowrap',
              activeTab === tab.id 
                ? 'text-slate-900' 
                : 'text-slate-400 hover:text-slate-600'
            )}
          >
            <tab.icon size={16} />
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-slate-900"></div>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {activeTab === 'overview' && (
          <>
            {/* Risk Score Gauge */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <h3 className="font-bold text-slate-900">Distress Probability</h3>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center py-8">
                <div className="relative w-48 h-48 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="currentColor"
                      strokeWidth="12"
                      fill="transparent"
                      className="text-slate-100"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="currentColor"
                      strokeWidth="12"
                      fill="transparent"
                      strokeDasharray={502.6}
                      strokeDashoffset={502.6 * (1 - company.probability)}
                      strokeLinecap="round"
                      className={cn(
                        'transition-all duration-1000',
                        company.riskScore > 60 ? 'text-red-500' : company.riskScore > 30 ? 'text-amber-500' : 'text-emerald-500'
                      )}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-slate-900">{(company.probability * 100).toFixed(0)}%</span>
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-widest mt-1">Risk Score</span>
                  </div>
                </div>
                <div className="mt-8 text-center">
                  <p className="text-sm text-slate-600 max-w-[200px]">
                    The model predicts a <span className="font-bold text-slate-900">{company.status.toLowerCase()}</span> risk level for this entity.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Key Financial Ratios */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <h3 className="font-bold text-slate-900">Key Financial Ratios</h3>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {Object.entries(company.financials).map(([key, value]) => (
                    <div key={key} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <Info size={14} className="text-slate-300" />
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold text-slate-900">{value.toFixed(2)}</span>
                        <span className="text-xs text-slate-400">vs industry avg: 1.25</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Feature Contribution */}
            <Card className="lg:col-span-3">
              <CardHeader>
                <h3 className="font-bold text-slate-900">Model Explainability (SHAP Values)</h3>
                <p className="text-xs text-slate-500">Top features contributing to the risk prediction</p>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    layout="vertical"
                    data={company.featureImportance}
                    margin={{ left: 40, right: 40 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="feature" 
                      type="category" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 12, fill: '#64748b' }}
                      width={100}
                    />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="contribution" radius={[0, 4, 4, 0]}>
                      {company.featureImportance.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={entry.contribution > 0 ? '#ef4444' : '#10b981'} 
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === 'history' && (
          <Card className="lg:col-span-3">
            <CardHeader>
              <h3 className="font-bold text-slate-900">Historical Risk Trend</h3>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={company.historicalScores}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="year" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#64748b' }} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#64748b' }} 
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#6366f1" 
                    strokeWidth={3} 
                    dot={{ r: 6, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {activeTab === 'financials' && (
          <Card className="lg:col-span-3">
            <CardContent className="py-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <Activity className="text-slate-300" size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Detailed Financial Statements</h3>
              <p className="text-slate-500 max-w-md mt-2">
                Full balance sheet, income statement, and cash flow data will be available here once connected to the data provider API.
              </p>
              <Button variant="outline" className="mt-6">Request Full Audit</Button>
            </CardContent>
          </Card>
        )}

        {activeTab === 'model' && (
          <Card className="lg:col-span-3">
            <CardContent className="py-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <FileText className="text-slate-300" size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Model Configuration & Confidence</h3>
              <p className="text-slate-500 max-w-md mt-2">
                XGBoost Classifier v2.4.1 | Confidence: 94.2% | Last Trained: Mar 15, 2026
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-2xl">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-400 uppercase">Precision</p>
                  <p className="text-2xl font-bold text-slate-900">0.89</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-400 uppercase">Recall</p>
                  <p className="text-2xl font-bold text-slate-900">0.92</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-400 uppercase">F1 Score</p>
                  <p className="text-2xl font-bold text-slate-900">0.90</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
