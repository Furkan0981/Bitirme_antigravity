import React from 'react';
import { 
  Users, 
  AlertCircle, 
  CheckCircle2, 
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Filter,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { MOCK_STATS, MOCK_COMPANIES } from '../../data/mockData';

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

const distributionData = [
  { name: 'Healthy', value: 328 },
  { name: 'Moderate', value: 80 },
  { name: 'Distressed', value: 42 },
];

const trendData = [
  { month: 'Oct', score: 28 },
  { month: 'Nov', score: 26 },
  { month: 'Dec', score: 25 },
  { month: 'Jan', score: 24 },
  { month: 'Feb', score: 24.5 },
];

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  trend?: number;
  color: string;
}

function StatCard({ title, value, icon: Icon, trend, color }: StatCardProps) {
  return (
    <Card className="relative overflow-hidden group">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-4">
          <div className={cn('p-2.5 rounded-xl', color)}>
            <Icon size={22} className="text-white" />
          </div>
          {trend !== undefined && (
            <div className={cn(
              'flex items-center text-xs font-medium px-2 py-1 rounded-full',
              trend < 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
            )}>
              {trend < 0 ? <ArrowDownRight size={14} className="mr-1" /> : <ArrowUpRight size={14} className="mr-1" />}
              {Math.abs(trend)}%
            </div>
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
        </div>
      </CardContent>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-100 group-hover:bg-slate-200 transition-colors"></div>
    </Card>
  );
}

import { cn } from '../../lib/utils';

export function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Market Overview</h1>
          <p className="text-slate-500 mt-1">Real-time financial distress monitoring for BIST companies.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="hidden sm:flex">
            <Filter size={16} className="mr-2" /> Filters
          </Button>
          <Button size="sm">
            <Activity size={16} className="mr-2" /> Run New Analysis
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard 
          title="Total Companies" 
          value={MOCK_STATS.totalCompanies} 
          icon={Users} 
          color="bg-slate-900" 
        />
        <StatCard 
          title="Healthy" 
          value={MOCK_STATS.healthyCount} 
          icon={ShieldCheck} 
          color="bg-emerald-500" 
        />
        <StatCard 
          title="Distressed" 
          value={MOCK_STATS.distressedCount} 
          icon={AlertTriangle} 
          color="bg-red-500" 
        />
        <StatCard 
          title="Avg Risk Score" 
          value={MOCK_STATS.averageRiskScore} 
          icon={Activity} 
          trend={MOCK_STATS.trend}
          color="bg-indigo-500" 
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">Risk Score Trend</h3>
              <p className="text-xs text-slate-500">Average market risk score over last 5 months</p>
            </div>
            <select className="text-xs border-slate-200 rounded-lg bg-slate-50 px-2 py-1 outline-none">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </CardHeader>
          <CardContent className="h-[300px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="month" 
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
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#6366f1" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-bold text-slate-900">Risk Distribution</h3>
            <p className="text-xs text-slate-500">Current market health status</p>
          </CardHeader>
          <CardContent className="h-[300px] flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-3 gap-4 mt-4 w-full">
              {distributionData.map((item, i) => (
                <div key={item.name} className="flex flex-col items-center">
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
                    <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Predictions Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <h3 className="font-bold text-slate-900">Recent Risk Predictions</h3>
          <Button variant="ghost" size="sm" className="text-indigo-600 hover:text-indigo-700">
            View All <ChevronRight size={16} className="ml-1" />
          </Button>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-y border-slate-100">
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Sector</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Risk Score</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_COMPANIES.map((company) => (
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
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 w-16 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            'h-full rounded-full',
                            company.riskScore > 60 ? 'bg-red-500' : company.riskScore > 30 ? 'bg-amber-500' : 'bg-emerald-500'
                          )}
                          style={{ width: `${company.riskScore}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-slate-700">{company.riskScore}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge status={company.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="icon" className="group-hover:text-indigo-600">
                      <ExternalLink size={18} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
