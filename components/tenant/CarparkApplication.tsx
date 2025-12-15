import { useState } from 'react';
import { 
  Plus, 
  Car, 
  Calendar,
  CreditCard,
  Clock,
  CheckCircle,
  AlertTriangle,
  FileText
} from 'lucide-react';

interface CarparkApplicationProps {
  language: string;
}

export function CarparkApplication({ language }: CarparkApplicationProps) {
  const [activeTab, setActiveTab] = useState<'my-parking' | 'apply' | 'waitlist'>('my-parking');

  const myParking = [
    {
      id: 'CP-2024-12-001',
      type: 'Reserved',
      bayNumber: 'B2-045',
      vehicle: 'ABC 1234',
      validFrom: '2024-01-01',
      validTo: '2024-12-31',
      status: 'Active',
      monthlyFee: 2500,
      accessCard: 'AC-789012'
    },
    {
      id: 'CP-2024-12-002',
      type: 'Monthly',
      bayNumber: 'B1-128',
      vehicle: 'XYZ 5678',
      validFrom: '2024-12-01',
      validTo: '2024-12-31',
      status: 'Active',
      monthlyFee: 1800,
      accessCard: 'AC-789013'
    }
  ];

  const waitlistEntries = [
    {
      id: 'WL-2024-089',
      type: 'Reserved',
      vehicle: 'DEF 9012',
      submittedDate: '2024-11-15',
      position: 5,
      estimatedWait: '2-3 months',
      status: 'Waitlist'
    }
  ];

  const parkingTypes = [
    { 
      id: 'reserved', 
      name: 'Reserved Parking',
      description: 'Dedicated bay for your exclusive use',
      monthlyFee: 2500,
      features: ['Fixed bay number', 'Priority access', '24/7 availability']
    },
    { 
      id: 'monthly', 
      name: 'Monthly Parking',
      description: 'Floating bay on monthly basis',
      monthlyFee: 1800,
      features: ['Any available bay', 'Monthly renewal', 'Business hours priority']
    },
    { 
      id: 'hourly', 
      name: 'Hourly Pass',
      description: 'Pay-per-use parking',
      monthlyFee: null,
      features: ['Flexible timing', 'Pay per visit', 'Subject to availability']
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-1">Carpark Management</h1>
          <p className="text-gray-600">Manage your parking allocation and applications</p>
        </div>
        <button
          onClick={() => setActiveTab('apply')}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          New Application
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-6">
          {[
            { id: 'my-parking', label: 'My Parking' },
            { id: 'waitlist', label: 'Waitlist' },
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
      {activeTab === 'my-parking' && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {myParking.map((parking) => (
              <div key={parking.id} className="bg-white rounded-xl border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                          {parking.status}
                        </span>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                          {parking.type}
                        </span>
                      </div>
                      <h3 className="text-gray-900 mb-1">Bay {parking.bayNumber}</h3>
                      <div className="text-sm text-gray-600">{parking.vehicle}</div>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Car className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Valid Period</span>
                    <span className="text-sm text-gray-900">{parking.validFrom} to {parking.validTo}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Monthly Fee</span>
                    <span className="text-sm text-gray-900">${parking.monthlyFee}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Access Card</span>
                    <span className="text-sm text-gray-900">{parking.accessCard}</span>
                  </div>

                  <div className="pt-4 border-t border-gray-200 flex gap-2">
                    <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      Renew
                    </button>
                    <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                      Manage
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'waitlist' && (
        <div className="space-y-6">
          {waitlistEntries.length > 0 ? (
            waitlistEntries.map((entry) => (
              <div key={entry.id} className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-blue-600">{entry.id}</span>
                      <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                        {entry.status}
                      </span>
                    </div>
                    <h3 className="text-gray-900 mb-1">{entry.type} Parking</h3>
                    <div className="text-sm text-gray-600">Vehicle: {entry.vehicle}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl text-gray-900 mb-1">#{entry.position}</div>
                    <div className="text-xs text-gray-500">Position</div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Submitted Date</div>
                    <div className="text-sm text-gray-900">{entry.submittedDate}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Estimated Wait</div>
                    <div className="text-sm text-gray-900">{entry.estimatedWait}</div>
                  </div>
                </div>

                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-blue-900 mb-1">You're on the waitlist</div>
                      <div className="text-xs text-blue-700">
                        We'll notify you when a bay becomes available. You can cancel anytime.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    View Details
                  </button>
                  <button className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm">
                    Cancel Application
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-gray-900 mb-2">No Waitlist Entries</h3>
              <p className="text-gray-600 mb-6">You don't have any pending waitlist applications.</p>
              <button
                onClick={() => setActiveTab('apply')}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Apply for Parking
              </button>
            </div>
          )}
        </div>
      )}

      {activeTab === 'apply' && (
        <div className="space-y-6">
          {/* Parking Type Selection */}
          <div className="grid md:grid-cols-3 gap-6">
            {parkingTypes.map((type) => (
              <div key={type.id} className="bg-white rounded-xl border-2 border-gray-200 hover:border-blue-400 transition-colors overflow-hidden">
                <div className="p-6 border-b border-gray-200 bg-gradient-to-br from-blue-50 to-white">
                  <h3 className="text-gray-900 mb-2">{type.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{type.description}</p>
                  {type.monthlyFee && (
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl text-gray-900">${type.monthlyFee}</span>
                      <span className="text-sm text-gray-600">/month</span>
                    </div>
                  )}
                  {!type.monthlyFee && (
                    <div className="text-sm text-gray-900">Pay per use</div>
                  )}
                </div>
                <div className="p-6">
                  <div className="space-y-2 mb-6">
                    {type.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Application Form */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-gray-900">Parking Application Form</h2>
            </div>
            <div className="p-6 space-y-6">
              {/* Vehicle Information */}
              <div className="space-y-4">
                <h3 className="text-gray-900 flex items-center gap-2">
                  <Car className="w-5 h-5" />
                  Vehicle Information
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Vehicle Make</label>
                    <input
                      type="text"
                      placeholder="e.g., Toyota"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Vehicle Model</label>
                    <input
                      type="text"
                      placeholder="e.g., Camry"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">License Plate</label>
                    <input
                      type="text"
                      placeholder="ABC 1234"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Color</label>
                    <input
                      type="text"
                      placeholder="e.g., Silver"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Driver Information */}
              <div className="space-y-4 border-t border-gray-200 pt-6">
                <h3 className="text-gray-900 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Driver Information
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Driver Name</label>
                    <input
                      type="text"
                      placeholder="Full name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Driver License Number</label>
                    <input
                      type="text"
                      placeholder="License number"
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
                      placeholder="email@example.com"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Document Upload */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-gray-900 mb-4">Required Documents</h3>
                <div className="space-y-4">
                  {['Vehicle Registration Document', 'Driver License (Both Sides)'].map((doc) => (
                    <div key={doc} className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                      <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <div className="text-sm text-gray-900 mb-1">{doc}</div>
                      <div className="text-xs text-gray-500">Click to upload or drag and drop</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setActiveTab('my-parking')}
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
        </div>
      )}
    </div>
  );
}
