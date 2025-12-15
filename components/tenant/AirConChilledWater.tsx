import { useState } from 'react';
import { 
  Thermometer,
  TrendingUp,
  TrendingDown,
  Calendar,
  AlertCircle,
  Download,
  Clock,
  Camera
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface AirConChilledWaterProps {
  language: string;
}

export function AirConChilledWater({ language }: AirConChilledWaterProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'readings' | 'extended-hours'>('overview');
  const [viewPeriod, setViewPeriod] = useState<'week' | 'month' | 'year'>('month');

  const consumptionData = [
    { month: 'Jan', ac: 850, chilled: 450, cost: 1200 },
    { month: 'Feb', ac: 820, chilled: 430, cost: 1150 },
    { month: 'Mar', ac: 780, chilled: 410, cost: 1100 },
    { month: 'Apr', ac: 920, chilled: 480, cost: 1300 },
    { month: 'May', ac: 1050, chilled: 550, cost: 1500 },
    { month: 'Jun', ac: 1200, chilled: 630, cost: 1700 },
  ];

  const meterReadings = [
    {
      date: '2024-12-01',
      meterType: 'AC',
      reading: 12543.5,
      previousReading: 11493.5,
      consumption: 1050,
      photo: true,
      verifiedBy: 'System Auto-Read'
    },
    {
      date: '2024-12-01',
      meterType: 'Chilled Water',
      reading: 6789.2,
      previousReading: 6239.2,
      consumption: 550,
      photo: true,
      verifiedBy: 'System Auto-Read'
    },
    {
      date: '2024-11-01',
      meterType: 'AC',
      reading: 11493.5,
      previousReading: 10573.5,
      consumption: 920,
      photo: true,
      verifiedBy: 'Manual Reading'
    },
  ];

  const extendedHoursRequests = [
    {
      id: 'EXT-2024-089',
      date: '2024-12-15',
      timeSlot: '19:00 - 23:00',
      location: 'Unit 12-08',
      reason: 'Client presentation preparation',
      status: 'Approved',
      estimatedCost: 250
    },
    {
      id: 'EXT-2024-076',
      date: '2024-12-10',
      timeSlot: '18:00 - 22:00',
      location: 'Unit 12-08',
      reason: 'Year-end closing',
      status: 'Completed',
      actualCost: 230
    },
  ];

  const currentMonth = {
    acConsumption: 1050,
    chilledWaterConsumption: 550,
    totalCost: 1500,
    trend: 'up',
    percentChange: 15.2
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-1">AC & Chilled Water</h1>
          <p className="text-gray-600">Monitor consumption and manage extended hours</p>
        </div>
        <button
          onClick={() => setActiveTab('extended-hours')}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Clock className="w-5 h-5" />
          Request Extended Hours
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-6">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'readings', label: 'Meter Readings' },
            { id: 'extended-hours', label: 'Extended Hours' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-4 px-2 transition-colors relative ${
                activeTab === tab.id
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Current Month Stats */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Thermometer className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex items-center gap-1 text-sm">
                  {currentMonth.trend === 'up' ? (
                    <>
                      <TrendingUp className="w-4 h-4 text-red-600" />
                      <span className="text-red-600">+{currentMonth.percentChange}%</span>
                    </>
                  ) : (
                    <>
                      <TrendingDown className="w-4 h-4 text-green-600" />
                      <span className="text-green-600">-{currentMonth.percentChange}%</span>
                    </>
                  )}
                </div>
              </div>
              <div className="text-2xl text-gray-900 mb-1">{currentMonth.acConsumption} kWh</div>
              <div className="text-sm text-gray-600">AC Consumption</div>
              <div className="text-xs text-gray-500 mt-2">This month</div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
                  <Thermometer className="w-6 h-6 text-cyan-600" />
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-red-600" />
                  <span className="text-red-600">+14.6%</span>
                </div>
              </div>
              <div className="text-2xl text-gray-900 mb-1">{currentMonth.chilledWaterConsumption} m³</div>
              <div className="text-sm text-gray-600">Chilled Water</div>
              <div className="text-xs text-gray-500 mt-2">This month</div>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>
              <div className="text-3xl mb-1">${currentMonth.totalCost}</div>
              <div className="text-sm text-white/80">Total Cost</div>
              <div className="text-xs text-white/60 mt-2">Current billing period</div>
            </div>
          </div>

          {/* Consumption Chart */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-gray-900">Consumption Trends</h2>
              <div className="flex gap-2">
                {(['month', 'year'] as const).map((period) => (
                  <button
                    key={period}
                    onClick={() => setViewPeriod(period)}
                    className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                      viewPeriod === period
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {period === 'month' ? 'Monthly' : 'Yearly'}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={consumptionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="ac" stroke="#3b82f6" strokeWidth={2} name="AC (kWh)" />
                <Line type="monotone" dataKey="chilled" stroke="#06b6d4" strokeWidth={2} name="Chilled Water (m³)" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Cost Breakdown */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-6">Cost Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={consumptionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Legend />
                <Bar dataKey="cost" fill="#3b82f6" name="Total Cost ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Efficiency Tips */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-2">Energy Saving Tips</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Set AC temperature to 24-26°C for optimal efficiency</li>
                  <li>• Close windows and doors when AC is running</li>
                  <li>• Report any unusual consumption patterns immediately</li>
                  <li>• Schedule extended hours only when necessary</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'readings' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-gray-900">Meter Reading History</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export History
              </button>
            </div>
            <div className="divide-y divide-gray-200">
              {meterReadings.map((reading, index) => (
                <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          reading.meterType === 'AC' 
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-cyan-100 text-cyan-700'
                        }`}>
                          {reading.meterType}
                        </span>
                        <span className="text-sm text-gray-600">{reading.date}</span>
                      </div>
                      <div className="text-sm text-gray-600 mb-1">Verified by: {reading.verifiedBy}</div>
                    </div>
                    {reading.photo && (
                      <button className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700">
                        <Camera className="w-4 h-4" />
                        View Photo
                      </button>
                    )}
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="text-xs text-gray-600 mb-1">Current Reading</div>
                      <div className="text-lg text-gray-900">{reading.reading} {reading.meterType === 'AC' ? 'kWh' : 'm³'}</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="text-xs text-gray-600 mb-1">Previous Reading</div>
                      <div className="text-lg text-gray-900">{reading.previousReading} {reading.meterType === 'AC' ? 'kWh' : 'm³'}</div>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="text-xs text-blue-700 mb-1">Consumption</div>
                      <div className="text-lg text-blue-900">{reading.consumption} {reading.meterType === 'AC' ? 'kWh' : 'm³'}</div>
                    </div>
                  </div>

                  {reading.consumption > 1000 && (
                    <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-orange-900">
                        Consumption is higher than average. Consider reviewing your usage patterns.
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Report Anomaly */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-4">Report an Anomaly</h3>
            <p className="text-sm text-gray-600 mb-4">
              If you notice unusual consumption patterns or believe there's an error in the readings, please submit a service request.
            </p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Submit Service Request
            </button>
          </div>
        </div>
      )}

      {activeTab === 'extended-hours' && (
        <div className="space-y-6">
          {/* Request Form */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-gray-900">Request Extended Hours AC</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Time Slot</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>18:00 - 20:00</option>
                    <option>18:00 - 22:00</option>
                    <option>19:00 - 23:00</option>
                    <option>20:00 - 24:00</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    placeholder="e.g., Unit 12-08, Meeting Room A"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-700 mb-2">Reason</label>
                  <textarea
                    rows={3}
                    placeholder="Please provide a reason for extended hours AC usage"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm text-blue-900 mb-1">Estimated Cost: $250</div>
                    <div className="text-xs text-blue-700">
                      Extended hours AC is charged at $62.50 per hour. Final charges will be reflected in your next invoice.
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
                <button className="px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                  Cancel
                </button>
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Submit Request
                </button>
              </div>
            </div>
          </div>

          {/* Request History */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-gray-900">Extended Hours History</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {extendedHoursRequests.map((request) => (
                <div key={request.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm text-blue-600">{request.id}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          request.status === 'Approved'
                            ? 'bg-green-100 text-green-700'
                            : request.status === 'Completed'
                            ? 'bg-gray-100 text-gray-700'
                            : 'bg-orange-100 text-orange-700'
                        }`}>
                          {request.status}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mb-1">{request.location}</div>
                      <div className="text-sm text-gray-600">{request.reason}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg text-gray-900 mb-1">
                        ${request.actualCost || request.estimatedCost}
                      </div>
                      <div className="text-xs text-gray-500">
                        {request.actualCost ? 'Actual' : 'Estimated'}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {request.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {request.timeSlot}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
