import { useState } from 'react';
import { TenantPortal } from './components/TenantPortal';
import { PropertyManagement } from './components/PropertyManagement';
import { Building2, UserCircle2 } from 'lucide-react';

export default function App() {
  const [userType, setUserType] = useState<'tenant' | 'management' | null>(null);
  const [language, setLanguage] = useState<'en' | 'zh-CN' | 'zh-TW'>('en');

  if (!userType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <h1 className="text-blue-600 mb-2">Property Management Portal</h1>
            <p className="text-gray-600">Select your access type to continue</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={() => setUserType('tenant')}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:scale-105 group"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                  <UserCircle2 className="w-10 h-10 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-gray-900 mb-2">Tenant Portal</h2>
                  <p className="text-gray-600">Access your dashboard, submit requests, manage payments and more</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => setUserType('management')}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:scale-105 group"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center group-hover:bg-indigo-200 transition-colors">
                  <Building2 className="w-10 h-10 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-gray-900 mb-2">Property Management</h2>
                  <p className="text-gray-600">Manage applications, generate reports, and oversee operations</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return userType === 'tenant' ? (
    <TenantPortal language={language} setLanguage={setLanguage} onLogout={() => setUserType(null)} />
  ) : (
    <PropertyManagement language={language} setLanguage={setLanguage} onLogout={() => setUserType(null)} />
  );
}
