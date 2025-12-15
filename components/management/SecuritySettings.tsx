import { useState } from 'react';
import { 
  Shield,
  Users,
  Lock,
  Key,
  Globe,
  Smartphone,
  History,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface SecuritySettingsProps {
  language: string;
}

export function SecuritySettings({ language }: SecuritySettingsProps) {
  const [activeTab, setActiveTab] = useState<'roles' | 'users' | 'access-control' | 'audit'>('roles');

  const roles = [
    {
      id: 'role-1',
      name: 'Property Manager',
      description: 'Full access to all property management functions',
      userCount: 3,
      permissions: {
        applications: ['view', 'approve', 'reject', 'assign'],
        reports: ['view', 'generate', 'export'],
        tenants: ['view', 'create', 'edit', 'delete'],
        billing: ['view', 'edit'],
        settings: ['view', 'edit']
      }
    },
    {
      id: 'role-2',
      name: 'Facility Manager',
      description: 'Access to operational functions and service requests',
      userCount: 5,
      permissions: {
        applications: ['view', 'assign'],
        reports: ['view', 'generate'],
        tenants: ['view'],
        billing: ['view'],
        settings: []
      }
    },
    {
      id: 'role-3',
      name: 'Accounts Team',
      description: 'Access to billing and financial reports',
      userCount: 2,
      permissions: {
        applications: ['view'],
        reports: ['view', 'generate', 'export'],
        tenants: ['view'],
        billing: ['view', 'edit', 'approve'],
        settings: []
      }
    },
    {
      id: 'role-4',
      name: 'Security Team',
      description: 'Access to access control and visitor management',
      userCount: 8,
      permissions: {
        applications: ['view'],
        reports: ['view'],
        tenants: ['view'],
        billing: [],
        settings: []
      }
    },
    {
      id: 'role-5',
      name: 'Call Centre',
      description: 'View-only access for tenant support',
      userCount: 4,
      permissions: {
        applications: ['view'],
        reports: ['view'],
        tenants: ['view'],
        billing: ['view'],
        settings: []
      }
    }
  ];

  const users = [
    { id: 'user-1', name: 'John Smith', email: 'john.smith@company.com', role: 'Property Manager', status: 'Active', lastLogin: '2024-12-11 14:30', properties: ['Tower A', 'Tower B'] },
    { id: 'user-2', name: 'Jane Doe', email: 'jane.doe@company.com', role: 'Facility Manager', status: 'Active', lastLogin: '2024-12-11 09:15', properties: ['Tower A'] },
    { id: 'user-3', name: 'Mike Johnson', email: 'mike.j@company.com', role: 'Accounts Team', status: 'Active', lastLogin: '2024-12-10 16:45', properties: ['All'] },
    { id: 'user-4', name: 'Sarah Lee', email: 'sarah.lee@company.com', role: 'Facility Manager', status: 'Inactive', lastLogin: '2024-11-28 11:20', properties: ['Tower B'] },
  ];

  const auditLogs = [
    { timestamp: '2024-12-11 14:35', user: 'John Smith', action: 'Approved', resource: 'Move-in Application MI-2024-089', ip: '192.168.1.100' },
    { timestamp: '2024-12-11 14:30', user: 'Jane Doe', action: 'Updated', resource: 'Tenant Profile TNT-002', ip: '192.168.1.105' },
    { timestamp: '2024-12-11 12:15', user: 'Mike Johnson', action: 'Generated', resource: 'Billing Report', ip: '192.168.1.110' },
    { timestamp: '2024-12-11 09:20', user: 'John Smith', action: 'Created', resource: 'User Account user-5', ip: '192.168.1.100' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-1">Security Settings</h1>
          <p className="text-gray-600">Manage roles, permissions, and access control</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-6">
          {[
            { id: 'roles', label: 'Roles & Permissions', icon: Shield },
            { id: 'users', label: 'User Management', icon: Users },
            { id: 'access-control', label: 'Access Control', icon: Lock },
            { id: 'audit', label: 'Audit Logs', icon: History },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 px-2 transition-colors relative flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      {activeTab === 'roles' && (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Create Role
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {roles.map((role) => (
              <div key={role.id} className="bg-white rounded-xl border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-gray-900 mb-1">{role.name}</h3>
                      <p className="text-sm text-gray-600">{role.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Edit className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Trash2 className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">{role.userCount} users assigned</div>
                </div>

                <div className="p-6">
                  <h4 className="text-sm text-gray-900 mb-3">Permissions</h4>
                  <div className="space-y-3">
                    {Object.entries(role.permissions).map(([module, perms]) => (
                      <div key={module} className="flex items-start gap-3">
                        <div className="text-sm text-gray-600 min-w-[100px] capitalize">{module}:</div>
                        <div className="flex flex-wrap gap-1">
                          {perms.length > 0 ? (
                            perms.map((perm) => (
                              <span key={perm} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded capitalize">
                                {perm}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-gray-400">No access</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add User
            </button>
          </div>

          <div className="bg-white rounded-xl border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs text-gray-600">User</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600">Role</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600">Properties</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600">Status</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600">Last Login</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-sm text-blue-600">
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <div className="text-sm text-gray-900">{user.name}</div>
                            <div className="text-xs text-gray-500">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded">
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{user.properties.join(', ')}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          user.status === 'Active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-600">{user.lastLogin}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <Edit className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <Trash2 className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'access-control' && (
        <div className="space-y-6">
          {/* IP Restrictions */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-gray-900 mb-1">IP Restrictions</h2>
                <p className="text-sm text-gray-600">Control access based on IP addresses</p>
              </div>
              <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add IP Range
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <div className="text-sm text-gray-900 mb-1">Office Network</div>
                  <div className="text-xs text-gray-600">192.168.1.0/24</div>
                </div>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <div className="text-sm text-gray-900 mb-1">VPN Gateway</div>
                  <div className="text-xs text-gray-600">10.0.0.0/16</div>
                </div>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>

          {/* Multi-Factor Authentication */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-gray-900 mb-1">Multi-Factor Authentication</h2>
                <p className="text-sm text-gray-600">Require additional authentication for login</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 border border-gray-200 rounded-lg">
                <Smartphone className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="text-sm text-gray-900 mb-1">SMS Code</h3>
                <p className="text-xs text-gray-600">Receive code via SMS</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <Key className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="text-sm text-gray-900 mb-1">Authenticator App</h3>
                <p className="text-xs text-gray-600">Use app-based code</p>
              </div>
            </div>
          </div>

          {/* Session Settings */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-6">Session Settings</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-900 mb-1">Session Timeout</div>
                  <div className="text-xs text-gray-600">Auto logout after inactivity</div>
                </div>
                <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>15 minutes</option>
                  <option>30 minutes</option>
                  <option>1 hour</option>
                  <option>2 hours</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-900 mb-1">Concurrent Sessions</div>
                  <div className="text-xs text-gray-600">Maximum simultaneous logins</div>
                </div>
                <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>1 session</option>
                  <option>2 sessions</option>
                  <option>3 sessions</option>
                  <option>Unlimited</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'audit' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex gap-4">
              <input
                type="date"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="date"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select className="px-4 py-2 border border-gray-300 rounded-lg">
                <option>All Users</option>
                <option>John Smith</option>
                <option>Jane Doe</option>
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg">
                <option>All Actions</option>
                <option>Created</option>
                <option>Updated</option>
                <option>Deleted</option>
                <option>Approved</option>
              </select>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors ml-auto">
                Export
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs text-gray-600">Timestamp</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600">User</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600">Action</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600">Resource</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600">IP Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {auditLogs.map((log, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{log.timestamp}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{log.user}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          log.action === 'Approved' ? 'bg-green-100 text-green-700' :
                          log.action === 'Created' ? 'bg-blue-100 text-blue-700' :
                          log.action === 'Updated' ? 'bg-orange-100 text-orange-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {log.action}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{log.resource}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-600">{log.ip}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
