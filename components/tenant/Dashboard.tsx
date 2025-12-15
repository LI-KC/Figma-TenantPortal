import { 
  AlertCircle, 
  Calendar, 
  DollarSign, 
  MessageSquare,
  TrendingUp,
  Clock,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

interface DashboardProps {
  language: string;
  onNavigate: (module: string) => void;
}

export function Dashboard({ language, onNavigate }: DashboardProps) {
  const openRequests = [
    { id: 'SR-2024-1245', type: 'Maintenance', subject: 'AC not cooling properly', status: 'In Progress', date: '2024-12-10' },
    { id: 'MI-2024-089', type: 'Move-in', subject: 'Office renovation approval', status: 'Pending Approval', date: '2024-12-08' },
    { id: 'CP-2024-456', type: 'Carpark', subject: 'Additional parking bay', status: 'Waitlist', date: '2024-12-05' },
  ];

  const upcomingBookings = [
    { type: 'Loading Bay', date: '2024-12-15', time: '09:00 - 11:00', location: 'Bay B' },
    { type: 'Lift Reservation', date: '2024-12-15', time: '09:00 - 11:00', location: 'Lift 3' },
  ];

  const announcements = [
    { title: 'Building Maintenance Notice', date: '2024-12-10', priority: 'high' },
    { title: 'Holiday Operating Hours', date: '2024-12-08', priority: 'medium' },
    { title: 'New Visitor Registration System', date: '2024-12-05', priority: 'low' },
  ];

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">Urgent</span>
          </div>
          <div className="text-2xl text-gray-900 mb-1">3</div>
          <div className="text-sm text-gray-600">Open Requests</div>
          <button 
            onClick={() => onNavigate('service-request')}
            className="text-xs text-blue-600 hover:text-blue-700 mt-2 flex items-center gap-1"
          >
            View all <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="text-2xl text-gray-900 mb-1">2</div>
          <div className="text-sm text-gray-600">Upcoming Bookings</div>
          <button 
            onClick={() => onNavigate('move-in-out')}
            className="text-xs text-blue-600 hover:text-blue-700 mt-2 flex items-center gap-1"
          >
            View details <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full">Due Soon</span>
          </div>
          <div className="text-2xl text-gray-900 mb-1">$12,450</div>
          <div className="text-sm text-gray-600">Outstanding Balance</div>
          <button 
            onClick={() => onNavigate('billing')}
            className="text-xs text-blue-600 hover:text-blue-700 mt-2 flex items-center gap-1"
          >
            Pay now <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="text-2xl text-gray-900 mb-1">2</div>
          <div className="text-sm text-gray-600">Active Access Cards</div>
          <button 
            onClick={() => onNavigate('access')}
            className="text-xs text-blue-600 hover:text-blue-700 mt-2 flex items-center gap-1"
          >
            Manage access <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Open Requests */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-gray-900">Open Requests</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {openRequests.map((request) => (
              <div key={request.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="text-sm text-blue-600 mb-1">{request.id}</div>
                    <div className="text-gray-900 mb-1">{request.subject}</div>
                    <div className="text-sm text-gray-500">{request.type}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    {request.status === 'In Progress' && (
                      <>
                        <Clock className="w-4 h-4 text-blue-600" />
                        <span className="text-sm text-blue-600">{request.status}</span>
                      </>
                    )}
                    {request.status === 'Pending Approval' && (
                      <>
                        <AlertCircle className="w-4 h-4 text-orange-600" />
                        <span className="text-sm text-orange-600">{request.status}</span>
                      </>
                    )}
                    {request.status === 'Waitlist' && (
                      <>
                        <Clock className="w-4 h-4 text-gray-600" />
                        <span className="text-sm text-gray-600">{request.status}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="text-sm text-gray-500">{request.date}</div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-200">
            <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-2">
              View all requests <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Announcements */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-gray-900">Important Announcements</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {announcements.map((announcement, index) => (
              <div key={index} className="p-6 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                    announcement.priority === 'high' ? 'bg-red-500' : 
                    announcement.priority === 'medium' ? 'bg-orange-500' : 
                    'bg-gray-400'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-gray-900 mb-1">{announcement.title}</div>
                    <div className="text-sm text-gray-500">{announcement.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-200">
            <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-2">
              View all announcements <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Upcoming Bookings */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-gray-900">Upcoming Bookings</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6 p-6">
          {upcomingBookings.map((booking, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="text-gray-900 mb-1">{booking.type}</div>
                  <div className="text-sm text-gray-600 mb-1">{booking.date}</div>
                  <div className="text-sm text-gray-600">{booking.time}</div>
                  <div className="text-sm text-gray-500 mt-2">{booking.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => onNavigate('service-request')}
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
          >
            <MessageSquare className="w-6 h-6 text-blue-600 mb-2" />
            <div className="text-sm text-gray-900">New Service Request</div>
          </button>
          <button
            onClick={() => onNavigate('access')}
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
          >
            <Calendar className="w-6 h-6 text-blue-600 mb-2" />
            <div className="text-sm text-gray-900">Register Visitor</div>
          </button>
          <button
            onClick={() => onNavigate('billing')}
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
          >
            <DollarSign className="w-6 h-6 text-blue-600 mb-2" />
            <div className="text-sm text-gray-900">Make Payment</div>
          </button>
          <button
            onClick={() => onNavigate('documents')}
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
          >
            <TrendingUp className="w-6 h-6 text-blue-600 mb-2" />
            <div className="text-sm text-gray-900">View Documents</div>
          </button>
        </div>
      </div>
    </div>
  );
}
