import { useState } from 'react';
import { 
  Plus,
  KeyRound,
  Users,
  Clock,
  QrCode,
  Shield,
  Calendar,
  CheckCircle,
  Download
} from 'lucide-react';

interface BuildingAccessProps {
  language: string;
}

export function BuildingAccess({ language }: BuildingAccessProps) {
  const [activeTab, setActiveTab] = useState<'access-cards' | 'visitors' | 'logs'>('access-cards');

  const accessCards = [
    {
      id: 'AC-789012',
      holder: 'John Doe',
      cardNumber: '1234-5678-9012',
      type: 'Permanent',
      status: 'Active',
      floors: ['12', 'G', 'B1', 'B2'],
      timeZone: '24/7',
      validFrom: '2024-01-01',
      validTo: '2024-12-31'
    },
    {
      id: 'AC-789013',
      holder: 'Jane Smith',
      cardNumber: '1234-5678-9013',
      type: 'Permanent',
      status: 'Active',
      floors: ['12', 'G'],
      timeZone: '06:00 - 22:00',
      validFrom: '2024-06-01',
      validTo: '2024-12-31'
    }
  ];

  const visitors = [
    {
      id: 'VIS-2024-1234',
      name: 'Michael Chen',
      company: 'ABC Consulting',
      visitDate: '2024-12-15',
      timeSlot: '14:00 - 16:00',
      host: 'John Doe',
      status: 'Approved',
      accessCode: 'QR-8765',
      purpose: 'Business Meeting'
    },
    {
      id: 'VIS-2024-1235',
      name: 'Sarah Lee',
      company: 'XYZ Corp',
      visitDate: '2024-12-16',
      timeSlot: '10:00 - 12:00',
      host: 'Jane Smith',
      status: 'Pending',
      accessCode: null,
      purpose: 'Contractor Work'
    }
  ];

  const accessLogs = [
    { time: '2024-12-12 09:15', card: 'AC-789012', holder: 'John Doe', location: 'Main Entrance', action: 'Entry', floor: '12F' },
    { time: '2024-12-12 18:30', card: 'AC-789012', holder: 'John Doe', location: 'Main Entrance', action: 'Exit', floor: 'G' },
    { time: '2024-12-12 09:30', card: 'AC-789013', holder: 'Jane Smith', location: 'Main Entrance', action: 'Entry', floor: '12F' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-1">Building Access</h1>
          <p className="text-gray-600">Manage access cards and visitor registrations</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
            <KeyRound className="w-5 h-5" />
            Request Card
          </button>
          <button
            onClick={() => setActiveTab('visitors')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Register Visitor
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-6">
          {[
            { id: 'access-cards', label: 'Access Cards' },
            { id: 'visitors', label: 'Visitors' },
            { id: 'logs', label: 'Access Logs' },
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
      {activeTab === 'access-cards' && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {accessCards.map((card) => (
              <div key={card.id} className="bg-white rounded-xl border border-gray-200">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                          {card.status}
                        </span>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                          {card.type}
                        </span>
                      </div>
                      <h3 className="text-gray-900 mb-1">{card.holder}</h3>
                      <div className="text-sm text-gray-600">{card.id}</div>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <KeyRound className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Card Number</span>
                      <span className="text-gray-900">{card.cardNumber}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Access Floors</span>
                      <div className="flex gap-1">
                        {card.floors.map((floor) => (
                          <span key={floor} className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs">
                            {floor}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Time Zone</span>
                      <span className="text-gray-900">{card.timeZone}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Valid Period</span>
                      <span className="text-gray-900">{card.validFrom} to {card.validTo}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200 mt-4 flex gap-2">
                    <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      Modify Access
                    </button>
                    <button className="flex-1 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm">
                      Deactivate
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Request New Card */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Plus className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Need a new access card?</h3>
                <p className="text-gray-600 mb-4">Request additional access cards for your staff or replace lost cards.</p>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Request New Card
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'visitors' && (
        <div className="space-y-6">
          {/* New Visitor Form */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-gray-900">Register New Visitor</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Visitor Name</label>
                  <input
                    type="text"
                    placeholder="Full name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Company</label>
                  <input
                    type="text"
                    placeholder="Company name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Contact Number</label>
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
                    placeholder="visitor@email.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Visit Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Time Slot</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>09:00 - 10:00</option>
                    <option>10:00 - 12:00</option>
                    <option>14:00 - 16:00</option>
                    <option>16:00 - 18:00</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-700 mb-2">Purpose of Visit</label>
                  <input
                    type="text"
                    placeholder="e.g., Business meeting, Contractor work"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <input type="checkbox" className="w-4 h-4 rounded" />
                <label className="text-sm text-gray-700">
                  This is a recurring visitor (send access for multiple visits)
                </label>
              </div>

              <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
                <button className="px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                  Cancel
                </button>
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Register Visitor
                </button>
              </div>
            </div>
          </div>

          {/* Registered Visitors */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-gray-900">Registered Visitors</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {visitors.map((visitor) => (
                <div key={visitor.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-blue-600">{visitor.id}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          visitor.status === 'Approved' 
                            ? 'bg-green-100 text-green-700'
                            : 'bg-orange-100 text-orange-700'
                        }`}>
                          {visitor.status}
                        </span>
                      </div>
                      <h3 className="text-gray-900 mb-1">{visitor.name}</h3>
                      <div className="text-sm text-gray-600">{visitor.company}</div>
                    </div>
                    {visitor.accessCode && (
                      <div className="text-right">
                        <QrCode className="w-12 h-12 text-blue-600 mb-1" />
                        <div className="text-xs text-gray-600">{visitor.accessCode}</div>
                      </div>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      {visitor.visitDate}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      {visitor.timeSlot}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-4 h-4" />
                      Host: {visitor.host}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Shield className="w-4 h-4" />
                      {visitor.purpose}
                    </div>
                  </div>

                  {visitor.status === 'Approved' && visitor.accessCode && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Download QR Code
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-gray-900">Access Logs</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Logs
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">Time</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">Card/Holder</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">Location</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">Action</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">Floor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {accessLogs.map((log, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{log.time}</td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{log.holder}</div>
                      <div className="text-xs text-gray-500">{log.card}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{log.location}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        log.action === 'Entry' 
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{log.floor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
