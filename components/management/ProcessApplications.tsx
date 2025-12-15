import { useState } from 'react';
import { 
  Search,
  Filter,
  Clock,
  CheckCircle,
  XCircle,
  User,
  MessageSquare,
  Send,
  Eye,
  Download,
  MoreVertical
} from 'lucide-react';

interface ProcessApplicationsProps {
  language: string;
}

export function ProcessApplications({ language }: ProcessApplicationsProps) {
  const [selectedApp, setSelectedApp] = useState<string | null>(null);
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('pending');

  const applications = [
    {
      id: 'MI-2024-089',
      type: 'Move-in',
      tenant: 'ABC Corporation Ltd',
      unit: '12-08',
      property: 'Tower A',
      submittedDate: '2024-12-10 09:30',
      dueDate: '2024-12-12 17:00',
      status: 'Pending Approval',
      priority: 'High',
      assignedTo: 'John Smith',
      slaStatus: 'On Time',
      timeRemaining: '1d 6h',
      documents: ['Tenancy Agreement', 'ID Copy', 'Fit-out Drawing'],
      comments: [
        { user: 'System', message: 'Application received', time: '2024-12-10 09:30' },
        { user: 'Jane Doe', message: 'Documents verified', time: '2024-12-10 14:00' }
      ]
    },
    {
      id: 'SR-2024-1245',
      type: 'Service Request',
      tenant: 'XYZ Limited',
      unit: '10-15',
      property: 'Tower A',
      submittedDate: '2024-12-11 14:20',
      dueDate: '2024-12-11 18:20',
      status: 'In Progress',
      priority: 'High',
      assignedTo: 'Technical Team',
      slaStatus: 'Due Soon',
      timeRemaining: '2h 15m',
      category: 'HVAC',
      issue: 'AC not cooling properly'
    },
    {
      id: 'CP-2024-456',
      type: 'Carpark',
      tenant: 'DEF Inc',
      unit: '08-20',
      property: 'Tower B',
      submittedDate: '2024-12-09 10:00',
      dueDate: '2024-12-13 17:00',
      status: 'Pending Review',
      priority: 'Medium',
      assignedTo: null,
      slaStatus: 'On Time',
      timeRemaining: '2d 4h',
      parkingType: 'Reserved'
    },
    {
      id: 'AC-2024-234',
      type: 'Access Card',
      tenant: 'GHI Company',
      unit: '15-12',
      property: 'Tower A',
      submittedDate: '2024-12-11 11:45',
      dueDate: '2024-12-12 11:45',
      status: 'Pending Approval',
      priority: 'Medium',
      assignedTo: 'Security Team',
      slaStatus: 'On Time',
      timeRemaining: '20h',
      cardType: 'Permanent',
      holder: 'New Employee'
    }
  ];

  const filteredApplications = applications.filter(app => {
    const matchesType = filterType === 'all' || app.type === filterType;
    const matchesStatus = filterStatus === 'all' || 
      (filterStatus === 'pending' && app.status.includes('Pending')) ||
      (filterStatus === 'in-progress' && app.status === 'In Progress');
    return matchesType && matchesStatus;
  });

  const selectedApplication = applications.find(app => app.id === selectedApp);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-1">Process Applications</h1>
          <p className="text-gray-600">Review and process tenant applications</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search applications..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="Move-in">Move-in</option>
            <option value="Service Request">Service Request</option>
            <option value="Carpark">Carpark</option>
            <option value="Access Card">Access Card</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Applications List */}
        <div className="lg:col-span-1 space-y-4">
          {filteredApplications.map((app) => (
            <div
              key={app.id}
              onClick={() => setSelectedApp(app.id)}
              className={`bg-white rounded-xl border-2 p-4 cursor-pointer transition-all ${
                selectedApp === app.id
                  ? 'border-blue-500 shadow-md'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm text-blue-600">{app.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      app.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {app.priority}
                    </span>
                  </div>
                  <div className="text-sm text-gray-900 mb-1">{app.type}</div>
                  <div className="text-xs text-gray-600">{app.tenant}</div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  app.slaStatus === 'Due Soon' 
                    ? 'bg-orange-100 text-orange-700' 
                    : 'bg-green-100 text-green-700'
                }`}>
                  {app.timeRemaining}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{app.property} • {app.unit}</span>
                <span>{app.status}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Application Details */}
        <div className="lg:col-span-2">
          {selectedApplication ? (
            <div className="bg-white rounded-xl border border-gray-200">
              {/* Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-lg text-blue-600">{selectedApplication.id}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        selectedApplication.priority === 'High' 
                          ? 'bg-red-100 text-red-700' 
                          : 'bg-orange-100 text-orange-700'
                      }`}>
                        {selectedApplication.priority} Priority
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        selectedApplication.slaStatus === 'Due Soon'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        SLA: {selectedApplication.slaStatus}
                      </span>
                    </div>
                    <h2 className="text-gray-900 mb-1">{selectedApplication.type}</h2>
                    <div className="text-sm text-gray-600">
                      {selectedApplication.tenant} • {selectedApplication.property} Unit {selectedApplication.unit}
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg">
                    <MoreVertical className="w-5 h-5 text-gray-600" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-gray-600 mb-1">Submitted</div>
                    <div className="text-gray-900">{selectedApplication.submittedDate}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">Due Date</div>
                    <div className="text-gray-900">{selectedApplication.dueDate}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">Status</div>
                    <div className="text-gray-900">{selectedApplication.status}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">Assigned To</div>
                    <div className="text-gray-900">{selectedApplication.assignedTo || 'Unassigned'}</div>
                  </div>
                </div>
              </div>

              {/* Application Details */}
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-gray-900 mb-4">Application Details</h3>
                <div className="space-y-3 text-sm">
                  {selectedApplication.type === 'Move-in' && selectedApplication.documents && (
                    <div>
                      <div className="text-gray-600 mb-2">Uploaded Documents</div>
                      <div className="flex flex-wrap gap-2">
                        {selectedApplication.documents.map((doc, index) => (
                          <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs">
                            {doc}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {selectedApplication.type === 'Service Request' && (
                    <>
                      <div>
                        <span className="text-gray-600">Category: </span>
                        <span className="text-gray-900">{selectedApplication.category}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Issue: </span>
                        <span className="text-gray-900">{selectedApplication.issue}</span>
                      </div>
                    </>
                  )}
                  {selectedApplication.type === 'Carpark' && (
                    <div>
                      <span className="text-gray-600">Parking Type: </span>
                      <span className="text-gray-900">{selectedApplication.parkingType}</span>
                    </div>
                  )}
                  {selectedApplication.type === 'Access Card' && (
                    <>
                      <div>
                        <span className="text-gray-600">Card Type: </span>
                        <span className="text-gray-900">{selectedApplication.cardType}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Holder: </span>
                        <span className="text-gray-900">{selectedApplication.holder}</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Comments/Timeline */}
              {selectedApplication.comments && (
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-gray-900 mb-4">Activity Timeline</h3>
                  <div className="space-y-4">
                    {selectedApplication.comments.map((comment, index) => (
                      <div key={index} className="flex gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm text-gray-900 mb-1">{comment.user}</div>
                          <div className="text-sm text-gray-600 mb-1">{comment.message}</div>
                          <div className="text-xs text-gray-500">{comment.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Add Comment */}
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-gray-900 mb-4">Add Internal Comment</h3>
                <div className="flex gap-3">
                  <textarea
                    rows={3}
                    placeholder="Add a comment or note..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors self-start">
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 flex items-center justify-between gap-4">
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    <User className="w-4 h-4 inline mr-2" />
                    Reassign
                  </button>
                  <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    <MessageSquare className="w-4 h-4 inline mr-2" />
                    Message Tenant
                  </button>
                </div>
                <div className="flex gap-3">
                  <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2">
                    <XCircle className="w-5 h-5" />
                    Reject
                  </button>
                  <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Approve
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <Eye className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-gray-900 mb-2">Select an Application</h3>
              <p className="text-gray-600">Choose an application from the list to view details and take action</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
