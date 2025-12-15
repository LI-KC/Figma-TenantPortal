import { 
  TrendingUp,
  Clock,
  AlertCircle,
  CheckCircle,
  FileText,
  Users,
  DollarSign,
  Car,
  Wrench,
  ArrowRight
} from 'lucide-react';

interface ManagementDashboardProps {
  language: string;
  onNavigate: (module: string) => void;
}

export function ManagementDashboard({ language, onNavigate }: ManagementDashboardProps) {
  const kpis = [
    {
      label: 'Pending Applications',
      value: 12,
      change: '+3',
      trend: 'up',
      color: 'orange',
      icon: Clock
    },
    {
      label: 'SLA Compliance',
      value: '94.5%',
      change: '+2.1%',
      trend: 'up',
      color: 'green',
      icon: CheckCircle
    },
    {
      label: 'Active Tenants',
      value: 45,
      change: '+2',
      trend: 'up',
      color: 'blue',
      icon: Users
    },
    {
      label: 'Outstanding AR',
      value: '$125K',
      change: '-8%',
      trend: 'down',
      color: 'red',
      icon: DollarSign
    },
  ];

  const pendingQueue = [
    { type: 'Move-in', id: 'MI-2024-089', tenant: 'ABC Corp', property: 'Tower A', submitted: '2 hours ago', sla: 'On Time', priority: 'high' },
    { type: 'Service Request', id: 'SR-2024-1245', tenant: 'XYZ Ltd', property: 'Tower A', submitted: '4 hours ago', sla: 'Due Soon', priority: 'high' },
    { type: 'Carpark', id: 'CP-2024-456', tenant: 'DEF Inc', property: 'Tower B', submitted: '1 day ago', sla: 'On Time', priority: 'medium' },
    { type: 'Access Card', id: 'AC-2024-234', tenant: 'GHI Co', property: 'Tower A', submitted: '3 hours ago', sla: 'On Time', priority: 'medium' },
    { type: 'Extended AC', id: 'EXT-2024-089', tenant: 'JKL Corp', property: 'Tower B', submitted: '5 hours ago', sla: 'On Time', priority: 'low' },
  ];

  const recentActivity = [
    { action: 'Approved', type: 'Move-in', id: 'MI-2024-088', user: 'John Smith', time: '10 mins ago' },
    { action: 'Completed', type: 'Service Request', id: 'SR-2024-1200', user: 'Tech Team', time: '25 mins ago' },
    { action: 'Assigned', type: 'Carpark', id: 'CP-2024-450', user: 'Jane Doe', time: '1 hour ago' },
    { action: 'Rejected', type: 'Extended AC', id: 'EXT-2024-085', user: 'Mike Johnson', time: '2 hours ago' },
  ];

  const propertyStats = [
    { property: 'Tower A', occupancy: 92, units: 50, activeRequests: 8 },
    { property: 'Tower B', occupancy: 88, units: 45, activeRequests: 5 },
    { property: 'Tower C', occupancy: 95, units: 40, activeRequests: 3 },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 bg-${kpi.color}-100 rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${kpi.color}-600`} />
                </div>
                <div className={`flex items-center gap-1 text-sm ${
                  kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendingUp className={`w-4 h-4 ${kpi.trend === 'down' ? 'rotate-180' : ''}`} />
                  <span>{kpi.change}</span>
                </div>
              </div>
              <div className="text-2xl text-gray-900 mb-1">{kpi.value}</div>
              <div className="text-sm text-gray-600">{kpi.label}</div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Pending Applications Queue */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-gray-900">Pending Applications</h2>
            <button
              onClick={() => onNavigate('applications')}
              className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-2"
            >
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="divide-y divide-gray-200">
            {pendingQueue.map((item, index) => (
              <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        item.priority === 'high' ? 'bg-red-100 text-red-700' :
                        item.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {item.priority.toUpperCase()}
                      </span>
                      <span className="text-sm text-blue-600">{item.id}</span>
                    </div>
                    <h3 className="text-gray-900 mb-1">{item.type}</h3>
                    <div className="text-sm text-gray-600">{item.tenant} • {item.property}</div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      item.sla === 'Due Soon' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {item.sla}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Submitted {item.submitted}</span>
                  <button
                    onClick={() => onNavigate('applications')}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    Process →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-gray-900">Recent Activity</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {recentActivity.map((activity, index) => (
              <div key={index} className="p-6">
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    activity.action === 'Approved' ? 'bg-green-100' :
                    activity.action === 'Completed' ? 'bg-blue-100' :
                    activity.action === 'Rejected' ? 'bg-red-100' :
                    'bg-gray-100'
                  }`}>
                    {activity.action === 'Approved' && <CheckCircle className="w-5 h-5 text-green-600" />}
                    {activity.action === 'Completed' && <CheckCircle className="w-5 h-5 text-blue-600" />}
                    {activity.action === 'Rejected' && <AlertCircle className="w-5 h-5 text-red-600" />}
                    {activity.action === 'Assigned' && <FileText className="w-5 h-5 text-gray-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-gray-900 mb-1">
                      <span className={
                        activity.action === 'Approved' ? 'text-green-600' :
                        activity.action === 'Completed' ? 'text-blue-600' :
                        activity.action === 'Rejected' ? 'text-red-600' :
                        'text-gray-600'
                      }>{activity.action}</span> {activity.type}
                    </div>
                    <div className="text-xs text-gray-500 mb-1">{activity.id}</div>
                    <div className="text-xs text-gray-500">{activity.user} • {activity.time}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Property Statistics */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-gray-900">Property Overview</h2>
        </div>
        <div className="p-6">
          <div className="grid md:grid-cols-3 gap-6">
            {propertyStats.map((property, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-gray-900 mb-4">{property.property}</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600">Occupancy</span>
                      <span className="text-gray-900">{property.occupancy}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${property.occupancy}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Total Units</span>
                    <span className="text-gray-900">{property.units}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Active Requests</span>
                    <span className="text-orange-600">{property.activeRequests}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Wrench className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-2xl text-gray-900">24</div>
          </div>
          <div className="text-sm text-gray-600">Service Requests</div>
          <div className="text-xs text-gray-500 mt-1">This week</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Car className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-2xl text-gray-900">8</div>
          </div>
          <div className="text-sm text-gray-600">Carpark Waitlist</div>
          <div className="text-xs text-gray-500 mt-1">Current</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-2xl text-gray-900">156</div>
          </div>
          <div className="text-sm text-gray-600">Documents Issued</div>
          <div className="text-xs text-gray-500 mt-1">This month</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-yellow-600" />
            </div>
            <div className="text-2xl text-gray-900">342</div>
          </div>
          <div className="text-sm text-gray-600">Visitor Registrations</div>
          <div className="text-xs text-gray-500 mt-1">This week</div>
        </div>
      </div>
    </div>
  );
}
