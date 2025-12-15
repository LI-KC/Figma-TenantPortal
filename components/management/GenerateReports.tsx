import { useState } from 'react';
import { 
  Download,
  Calendar,
  TrendingUp,
  BarChart3,
  PieChart,
  FileText,
  Users,
  DollarSign,
  Clock
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface GenerateReportsProps {
  language: string;
}

export function GenerateReports({ language }: GenerateReportsProps) {
  const [selectedReport, setSelectedReport] = useState('service-requests');
  const [dateRange, setDateRange] = useState('month');

  const reportTypes = [
    { id: 'service-requests', name: 'Service Requests', icon: FileText, category: 'Operations' },
    { id: 'move-in-out', name: 'Move In/Out', icon: TrendingUp, category: 'Operations' },
    { id: 'carpark', name: 'Carpark Occupancy', icon: PieChart, category: 'Operations' },
    { id: 'billing', name: 'Billing & Collections', icon: DollarSign, category: 'Finance' },
    { id: 'tenant-satisfaction', name: 'Tenant Satisfaction', icon: Users, category: 'Customer Service' },
    { id: 'sla-compliance', name: 'SLA Compliance', icon: Clock, category: 'Operations' },
  ];

  const serviceRequestData = [
    { month: 'Jan', total: 45, completed: 42, pending: 3 },
    { month: 'Feb', total: 52, completed: 48, pending: 4 },
    { month: 'Mar', total: 48, completed: 45, pending: 3 },
    { month: 'Apr', total: 56, completed: 51, pending: 5 },
    { month: 'May', total: 61, completed: 57, pending: 4 },
    { month: 'Jun', total: 58, completed: 55, pending: 3 },
  ];

  const categoryDistribution = [
    { name: 'HVAC', value: 35, color: '#3b82f6' },
    { name: 'Electrical', value: 25, color: '#eab308' },
    { name: 'Plumbing', value: 20, color: '#06b6d4' },
    { name: 'Cleaning', value: 15, color: '#22c55e' },
    { name: 'Other', value: 5, color: '#94a3b8' },
  ];

  const turnaroundTime = [
    { category: 'HVAC', avgTime: 4.2, target: 4 },
    { category: 'Electrical', avgTime: 3.8, target: 4 },
    { category: 'Plumbing', avgTime: 5.1, target: 6 },
    { category: 'Cleaning', avgTime: 2.5, target: 2 },
    { category: 'General', avgTime: 3.2, target: 4 },
  ];

  const moveInOutData = [
    { month: 'Jan', moveIn: 3, moveOut: 1 },
    { month: 'Feb', moveIn: 2, moveOut: 2 },
    { month: 'Mar', moveIn: 4, moveOut: 1 },
    { month: 'Apr', moveIn: 3, moveOut: 3 },
    { month: 'May', moveIn: 5, moveOut: 2 },
    { month: 'Jun', moveIn: 4, moveOut: 1 },
  ];

  const billingData = [
    { month: 'Jan', billed: 450000, collected: 440000, outstanding: 10000 },
    { month: 'Feb', billed: 465000, collected: 455000, outstanding: 10000 },
    { month: 'Mar', billed: 470000, collected: 465000, outstanding: 5000 },
    { month: 'Apr', billed: 480000, collected: 470000, outstanding: 10000 },
    { month: 'May', billed: 475000, collected: 465000, outstanding: 10000 },
    { month: 'Jun', billed: 485000, collected: 475000, outstanding: 10000 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-1">Generate Reports</h1>
          <p className="text-gray-600">View analytics and export reports</p>
        </div>
        <div className="flex gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
            <option value="custom">Custom Range</option>
          </select>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Report
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Report Types Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="text-gray-900 mb-4">Report Types</h2>
            <div className="space-y-1">
              {['Operations', 'Finance', 'Customer Service'].map(category => (
                <div key={category}>
                  <div className="text-xs text-gray-500 px-3 py-2">{category}</div>
                  {reportTypes
                    .filter(report => report.category === category)
                    .map(report => {
                      const Icon = report.icon;
                      return (
                        <button
                          key={report.id}
                          onClick={() => setSelectedReport(report.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm ${
                            selectedReport === report.id
                              ? 'bg-blue-50 text-blue-600'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          {report.name}
                        </button>
                      );
                    })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Report Content */}
        <div className="lg:col-span-3 space-y-6">
          {selectedReport === 'service-requests' && (
            <>
              {/* Summary Cards */}
              <div className="grid md:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-2xl text-gray-900 mb-1">58</div>
                  <div className="text-sm text-gray-600">Total Requests</div>
                  <div className="text-xs text-green-600 mt-1">+5% from last month</div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-2xl text-gray-900 mb-1">55</div>
                  <div className="text-sm text-gray-600">Completed</div>
                  <div className="text-xs text-green-600 mt-1">94.8% completion</div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-2xl text-gray-900 mb-1">3.8h</div>
                  <div className="text-sm text-gray-600">Avg Response Time</div>
                  <div className="text-xs text-green-600 mt-1">Within SLA</div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-2xl text-gray-900 mb-1">4.6</div>
                  <div className="text-sm text-gray-600">Satisfaction Score</div>
                  <div className="text-xs text-green-600 mt-1">Out of 5.0</div>
                </div>
              </div>

              {/* Request Volume Trend */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-6">Request Volume Trend</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={serviceRequestData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={2} name="Total Requests" />
                    <Line type="monotone" dataKey="completed" stroke="#22c55e" strokeWidth={2} name="Completed" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Category Distribution */}
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h2 className="text-gray-900 mb-6">Request by Category</h2>
                  <ResponsiveContainer width="100%" height={250}>
                    <RePieChart>
                      <Pie
                        data={categoryDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RePieChart>
                  </ResponsiveContainer>
                </div>

                {/* Turnaround Time */}
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h2 className="text-gray-900 mb-6">Avg Turnaround Time (hours)</h2>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={turnaroundTime}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="category" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="avgTime" fill="#3b82f6" name="Actual" />
                      <Bar dataKey="target" fill="#94a3b8" name="Target" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}

          {selectedReport === 'move-in-out' && (
            <>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-2xl text-gray-900 mb-1">21</div>
                  <div className="text-sm text-gray-600">Total Move-ins (YTD)</div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-2xl text-gray-900 mb-1">10</div>
                  <div className="text-sm text-gray-600">Total Move-outs (YTD)</div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-2xl text-gray-900 mb-1">5.2d</div>
                  <div className="text-sm text-gray-600">Avg Cycle Time</div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-6">Move In/Out Activity</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={moveInOutData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="moveIn" fill="#22c55e" name="Move In" />
                    <Bar dataKey="moveOut" fill="#ef4444" name="Move Out" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          )}

          {selectedReport === 'billing' && (
            <>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-2xl text-gray-900 mb-1">$485K</div>
                  <div className="text-sm text-gray-600">Total Billed</div>
                  <div className="text-xs text-green-600 mt-1">This month</div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-2xl text-gray-900 mb-1">$475K</div>
                  <div className="text-sm text-gray-600">Total Collected</div>
                  <div className="text-xs text-green-600 mt-1">97.9% collection</div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-2xl text-gray-900 mb-1">$10K</div>
                  <div className="text-sm text-gray-600">Outstanding AR</div>
                  <div className="text-xs text-orange-600 mt-1">2.1% of total</div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-6">Billing vs Collection</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={billingData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="billed" fill="#3b82f6" name="Billed" />
                    <Bar dataKey="collected" fill="#22c55e" name="Collected" />
                    <Bar dataKey="outstanding" fill="#ef4444" name="Outstanding" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          )}

          {(selectedReport === 'carpark' || selectedReport === 'tenant-satisfaction' || selectedReport === 'sla-compliance') && (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-gray-900 mb-2">Report Coming Soon</h3>
              <p className="text-gray-600">
                {reportTypes.find(r => r.id === selectedReport)?.name} report is being prepared.
              </p>
            </div>
          )}

          {/* Export Options */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-gray-900 mb-4">Export Options</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <button className="p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-400 transition-colors">
                <FileText className="w-6 h-6 text-blue-600 mb-2" />
                <div className="text-sm text-gray-900">Excel</div>
              </button>
              <button className="p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-400 transition-colors">
                <FileText className="w-6 h-6 text-blue-600 mb-2" />
                <div className="text-sm text-gray-900">PDF</div>
              </button>
              <button className="p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-400 transition-colors">
                <BarChart3 className="w-6 h-6 text-blue-600 mb-2" />
                <div className="text-sm text-gray-900">Power BI</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
