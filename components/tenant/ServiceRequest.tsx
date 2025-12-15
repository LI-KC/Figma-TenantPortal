import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter,
  Clock,
  CheckCircle,
  AlertCircle,
  Camera,
  Star,
  MessageSquare,
  Wrench,
  Droplet,
  Lightbulb,
  Wind,
  Shield
} from 'lucide-react';

interface ServiceRequestProps {
  language: string;
}

export function ServiceRequest({ language }: ServiceRequestProps) {
  const [activeTab, setActiveTab] = useState<'my-requests' | 'new' | 'faq'>('my-requests');
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = [
    { id: 'maintenance', name: 'Maintenance', icon: Wrench, color: 'blue' },
    { id: 'cleaning', name: 'Cleaning', icon: Droplet, color: 'cyan' },
    { id: 'electrical', name: 'Electrical', icon: Lightbulb, color: 'yellow' },
    { id: 'hvac', name: 'HVAC', icon: Wind, color: 'green' },
    { id: 'security', name: 'Security', icon: Shield, color: 'red' },
    { id: 'general', name: 'General', icon: MessageSquare, color: 'gray' },
  ];

  const requests = [
    {
      id: 'SR-2024-1245',
      category: 'HVAC',
      subject: 'AC not cooling properly',
      location: 'Unit 12-08, Meeting Room A',
      priority: 'High',
      status: 'In Progress',
      createdDate: '2024-12-10 09:30',
      assignedTo: 'Technical Team',
      sla: '4 hours',
      timeRemaining: '1h 30m',
      updates: [
        { date: '2024-12-10 14:00', status: 'In Progress', note: 'Technician assigned and on the way' },
        { date: '2024-12-10 10:15', status: 'Assigned', note: 'Request assigned to HVAC team' },
        { date: '2024-12-10 09:30', status: 'Submitted', note: 'Request received' },
      ]
    },
    {
      id: 'SR-2024-1198',
      category: 'Cleaning',
      subject: 'Spillage in corridor',
      location: 'Level 12, Corridor',
      priority: 'Medium',
      status: 'Completed',
      createdDate: '2024-12-09 14:20',
      completedDate: '2024-12-09 15:30',
      assignedTo: 'Cleaning Team',
      rating: null
    },
    {
      id: 'SR-2024-1156',
      category: 'Electrical',
      subject: 'Flickering lights',
      location: 'Unit 12-08, Pantry',
      priority: 'Low',
      status: 'Pending',
      createdDate: '2024-12-08 16:45',
      assignedTo: null,
      sla: '24 hours',
      timeRemaining: '18h 15m'
    },
  ];

  const faqs = [
    {
      category: 'AC & Ventilation',
      question: 'AC is not cooling properly, what should I check?',
      answer: 'First, check if the thermostat is set correctly. Ensure all vents are open and not blocked. If the issue persists, submit a service request.'
    },
    {
      category: 'Electrical',
      question: 'How to report a power outage?',
      answer: 'For power outages, please call our 24/7 hotline immediately at +852 1234 5678. You can also submit an emergency service request through the portal.'
    },
    {
      category: 'Plumbing',
      question: 'What to do in case of water leakage?',
      answer: 'Turn off the water supply immediately if possible. Contact our emergency hotline and submit an urgent service request with photos of the leakage.'
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-red-600 bg-red-100';
      case 'Medium': return 'text-orange-600 bg-orange-100';
      case 'Low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'In Progress': return <Clock className="w-5 h-5 text-blue-600" />;
      case 'Pending': return <AlertCircle className="w-5 h-5 text-orange-600" />;
      default: return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-1">Service Requests</h1>
          <p className="text-gray-600">Submit and track maintenance requests</p>
        </div>
        <button
          onClick={() => setActiveTab('new')}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          New Request
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-6">
          <button
            onClick={() => setActiveTab('my-requests')}
            className={`pb-4 px-2 transition-colors relative ${
              activeTab === 'my-requests'
                ? 'text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            My Requests
            {activeTab === 'my-requests' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('faq')}
            className={`pb-4 px-2 transition-colors relative ${
              activeTab === 'faq'
                ? 'text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            FAQ & Self-Help
            {activeTab === 'faq' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'my-requests' && (
        <div className="space-y-6">
          {/* Filters */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search requests..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Requests List */}
          <div className="space-y-4">
            {requests.map((request) => (
              <div key={request.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-blue-600">{request.id}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(request.priority)}`}>
                          {request.priority} Priority
                        </span>
                        <div className="flex items-center gap-2 text-gray-600">
                          {getStatusIcon(request.status)}
                          <span className="text-sm">{request.status}</span>
                        </div>
                      </div>
                      <h3 className="text-gray-900 mb-2">{request.subject}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <span>{request.category}</span>
                        <span>•</span>
                        <span>{request.location}</span>
                        <span>•</span>
                        <span>Created: {request.createdDate}</span>
                      </div>
                    </div>
                  </div>

                  {request.status === 'In Progress' && request.sla && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-blue-900 mb-1">SLA Target: {request.sla}</div>
                          <div className="text-xs text-blue-700">Assigned to: {request.assignedTo}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-blue-900">{request.timeRemaining}</div>
                          <div className="text-xs text-blue-700">remaining</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {request.status === 'Completed' && request.rating === null && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-green-900 mb-1">Request Completed</div>
                          <div className="text-xs text-green-700">Completed: {request.completedDate}</div>
                        </div>
                        <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm flex items-center gap-2">
                          <Star className="w-4 h-4" />
                          Rate Service
                        </button>
                      </div>
                    </div>
                  )}

                  {request.updates && (
                    <div className="border-t border-gray-200 pt-4">
                      <div className="text-sm text-gray-900 mb-3">Status Timeline</div>
                      <div className="space-y-3">
                        {request.updates.map((update, index) => (
                          <div key={index} className="flex gap-3">
                            <div className="flex flex-col items-center">
                              <div className={`w-3 h-3 rounded-full ${
                                index === 0 ? 'bg-blue-600' : 'bg-gray-300'
                              }`} />
                              {index < request.updates.length - 1 && (
                                <div className="w-0.5 h-8 bg-gray-300" />
                              )}
                            </div>
                            <div className="flex-1 pb-4">
                              <div className="text-sm text-gray-900 mb-1">{update.status}</div>
                              <div className="text-xs text-gray-500 mb-1">{update.date}</div>
                              <div className="text-sm text-gray-600">{update.note}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'new' && (
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-gray-900">New Service Request</h2>
          </div>
          <div className="p-6 space-y-6">
            {/* Category Selection */}
            <div>
              <label className="block text-sm text-gray-700 mb-3">Request Category</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`p-4 border-2 rounded-lg transition-all ${
                        selectedCategory === category.id
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Icon className={`w-6 h-6 text-${category.color}-600 mb-2`} />
                      <div className="text-sm text-gray-900">{category.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Priority */}
            <div>
              <label className="block text-sm text-gray-700 mb-3">Priority Level</label>
              <div className="grid grid-cols-3 gap-4">
                {['High', 'Medium', 'Low'].map((priority) => (
                  <button
                    key={priority}
                    className={`p-3 border-2 rounded-lg transition-colors ${
                      priority === 'High'
                        ? 'border-red-200 hover:border-red-300 hover:bg-red-50'
                        : priority === 'Medium'
                        ? 'border-orange-200 hover:border-orange-300 hover:bg-orange-50'
                        : 'border-green-200 hover:border-green-300 hover:bg-green-50'
                    }`}
                  >
                    <div className={`text-sm ${getPriorityColor(priority)}`}>{priority}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">Location</label>
              <input
                type="text"
                placeholder="e.g., Unit 12-08, Meeting Room A"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">Subject</label>
              <input
                type="text"
                placeholder="Brief description of the issue"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">Detailed Description</label>
              <textarea
                rows={4}
                placeholder="Please provide detailed information about the issue..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Photo/Video Upload */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">Attach Photos/Videos</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                <Camera className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                <div className="text-sm text-gray-900 mb-1">Click to upload or drag and drop</div>
                <div className="text-xs text-gray-500">PNG, JPG, MP4 up to 10MB</div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
              <button
                onClick={() => setActiveTab('my-requests')}
                className="px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'faq' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search for help..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="text-xs text-blue-600 mb-2">{faq.category}</div>
              <h3 className="text-gray-900 mb-3">{faq.question}</h3>
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          ))}

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
            <MessageSquare className="w-12 h-12 text-blue-600 mx-auto mb-3" />
            <h3 className="text-gray-900 mb-2">Can't find what you're looking for?</h3>
            <p className="text-gray-600 mb-4">Submit a service request and our team will assist you.</p>
            <button
              onClick={() => setActiveTab('new')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Submit Request
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
