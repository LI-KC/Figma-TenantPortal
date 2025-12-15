import { useState } from 'react';
import { 
  Plus, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  FileText,
  Upload,
  Truck,
  User,
  Building,
  Car
} from 'lucide-react';

interface MoveInOutProps {
  language: string;
}

export function MoveInOut({ language }: MoveInOutProps) {
  const [activeTab, setActiveTab] = useState<'applications' | 'new'>('applications');
  const [showNewForm, setShowNewForm] = useState(false);
  const [moveType, setMoveType] = useState<'move-in' | 'move-out'>('move-in');

  const applications = [
    {
      id: 'MI-2024-089',
      type: 'Move-in',
      unit: '12-08',
      date: '2024-12-20',
      status: 'Pending Approval',
      contractor: 'ABC Renovation Ltd',
      progress: 60
    },
    {
      id: 'MO-2024-045',
      type: 'Move-out',
      unit: '10-15',
      date: '2024-11-15',
      status: 'Completed',
      contractor: 'XYZ Moving Services',
      progress: 100
    },
  ];

  const workflowSteps = [
    { id: 1, name: 'Submit Application', status: 'completed', date: '2024-12-08' },
    { id: 2, name: 'Document Verification', status: 'completed', date: '2024-12-09' },
    { id: 3, name: 'Management Approval', status: 'in-progress', date: null },
    { id: 4, name: 'Security Coordination', status: 'pending', date: null },
    { id: 5, name: 'Technical Review', status: 'pending', date: null },
    { id: 6, name: 'Issue Gate Pass', status: 'pending', date: null },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-1">Move In / Move Out</h1>
          <p className="text-gray-600">Manage move-in and move-out applications</p>
        </div>
        <button
          onClick={() => setShowNewForm(!showNewForm)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          New Application
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-6">
          <button
            onClick={() => setActiveTab('applications')}
            className={`pb-4 px-2 transition-colors relative ${
              activeTab === 'applications'
                ? 'text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            My Applications
            {activeTab === 'applications' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>
        </div>
      </div>

      {showNewForm ? (
        /* New Application Form */
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-gray-900">New Move In/Out Application</h2>
          </div>
          <div className="p-6 space-y-6">
            {/* Move Type */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">Move Type</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setMoveType('move-in')}
                  className={`p-4 border-2 rounded-lg transition-colors ${
                    moveType === 'move-in'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Truck className="w-6 h-6 text-blue-600 mb-2" />
                  <div className="text-gray-900">Move In</div>
                </button>
                <button
                  onClick={() => setMoveType('move-out')}
                  className={`p-4 border-2 rounded-lg transition-colors ${
                    moveType === 'move-out'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Truck className="w-6 h-6 text-blue-600 mb-2" />
                  <div className="text-gray-900">Move Out</div>
                </button>
              </div>
            </div>

            {/* Basic Information */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Unit Number</label>
                <input
                  type="text"
                  placeholder="e.g., 12-08"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Target Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Contractor Details */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5" />
                Contractor Information
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Company Name</label>
                  <input
                    type="text"
                    placeholder="Contractor company name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Contact Person</label>
                  <input
                    type="text"
                    placeholder="Contact person name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+852 1234 5678"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="contractor@email.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Vehicle Information */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <Car className="w-5 h-5" />
                Vehicle Information
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Vehicle Type</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Lorry</option>
                    <option>Van</option>
                    <option>Truck</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">License Plate</label>
                  <input
                    type="text"
                    placeholder="ABC 1234"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Document Upload */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Required Documents
              </h3>
              <div className="space-y-4">
                {['Contractor ID/BR', 'Fit-out Drawings', 'Insurance Certificate', 'Work Permit'].map((doc) => (
                  <div key={doc} className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <div className="text-sm text-gray-900 mb-1">{doc}</div>
                    <div className="text-xs text-gray-500">Click to upload or drag and drop</div>
                    <input type="file" className="hidden" />
                  </div>
                ))}
              </div>
            </div>

            {/* Booking Section */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Lift & Loading Bay Booking
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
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
                    <option>09:00 - 11:00</option>
                    <option>11:00 - 13:00</option>
                    <option>14:00 - 16:00</option>
                    <option>16:00 - 18:00</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Loading Bay</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Bay A</option>
                    <option>Bay B</option>
                    <option>Bay C</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
              <button
                onClick={() => setShowNewForm(false)}
                className="px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Submit Application
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Applications List */
        <div className="space-y-6">
          {applications.map((app) => (
            <div key={app.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-blue-600">{app.id}</div>
                      <span className={`text-xs px-3 py-1 rounded-full ${
                        app.status === 'Completed' 
                          ? 'bg-green-100 text-green-700'
                          : app.status === 'Pending Approval'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                    <h3 className="text-gray-900 mb-1">{app.type} - Unit {app.unit}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {app.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Building className="w-4 h-4" />
                        {app.contractor}
                      </span>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-sm">
                    View Details
                  </button>
                </div>

                {/* Progress */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Application Progress</span>
                    <span className="text-gray-900">{app.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${app.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Workflow Steps */}
              {app.id === 'MI-2024-089' && (
                <div className="border-t border-gray-200 p-6 bg-gray-50">
                  <h4 className="text-gray-900 mb-4">Workflow Status</h4>
                  <div className="space-y-3">
                    {workflowSteps.map((step, index) => (
                      <div key={step.id} className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          step.status === 'completed'
                            ? 'bg-green-100'
                            : step.status === 'in-progress'
                            ? 'bg-blue-100'
                            : 'bg-gray-200'
                        }`}>
                          {step.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : step.status === 'in-progress' ? (
                            <Clock className="w-5 h-5 text-blue-600" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-gray-400" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className={`text-sm mb-1 ${
                            step.status === 'completed' || step.status === 'in-progress'
                              ? 'text-gray-900'
                              : 'text-gray-500'
                          }`}>
                            {step.name}
                          </div>
                          {step.date && (
                            <div className="text-xs text-gray-500">{step.date}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
