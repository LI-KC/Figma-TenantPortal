import { useState } from 'react';
import { 
  Home, 
  TruckIcon, 
  Wrench, 
  Car, 
  KeyRound, 
  CreditCard, 
  Thermometer, 
  FileText,
  Bell,
  MessageSquare,
  LogOut,
  Menu,
  X,
  Globe
} from 'lucide-react';
import { Dashboard } from './tenant/Dashboard';
import { MoveInOut } from './tenant/MoveInOut';
import { ServiceRequest } from './tenant/ServiceRequest';
import { CarparkApplication } from './tenant/CarparkApplication';
import { BuildingAccess } from './tenant/BuildingAccess';
import { BillingPayment } from './tenant/BillingPayment';
import { AirConChilledWater } from './tenant/AirConChilledWater';
import { DocumentManagement } from './tenant/DocumentManagement';

interface TenantPortalProps {
  language: 'en' | 'zh-CN' | 'zh-TW';
  setLanguage: (lang: 'en' | 'zh-CN' | 'zh-TW') => void;
  onLogout: () => void;
}

export function TenantPortal({ language, setLanguage, onLogout }: TenantPortalProps) {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationCount] = useState(5);

  const modules = [
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'move-in-out', name: 'Move In/Out', icon: TruckIcon },
    { id: 'service-request', name: 'Service Requests', icon: Wrench },
    { id: 'carpark', name: 'Carpark', icon: Car },
    { id: 'access', name: 'Building Access', icon: KeyRound },
    { id: 'billing', name: 'Billing & Payment', icon: CreditCard },
    { id: 'aircon', name: 'AC & Chilled Water', icon: Thermometer },
    { id: 'documents', name: 'Documents', icon: FileText },
  ];

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard language={language} onNavigate={setActiveModule} />;
      case 'move-in-out':
        return <MoveInOut language={language} />;
      case 'service-request':
        return <ServiceRequest language={language} />;
      case 'carpark':
        return <CarparkApplication language={language} />;
      case 'access':
        return <BuildingAccess language={language} />;
      case 'billing':
        return <BillingPayment language={language} />;
      case 'aircon':
        return <AirConChilledWater language={language} />;
      case 'documents':
        return <DocumentManagement language={language} />;
      default:
        return <Dashboard language={language} onNavigate={setActiveModule} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`bg-white border-r border-gray-200 transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-0 md:w-20'
        } flex-shrink-0`}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Home className="w-6 h-6 text-white" />
              </div>
              {sidebarOpen && (
                <div>
                  <div className="text-gray-900">Tenant Portal</div>
                  <div className="text-sm text-gray-500">Unit 12-08</div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              {modules.map((module) => {
                const Icon = module.icon;
                const isActive = activeModule === module.id;
                return (
                  <button
                    key={module.id}
                    onClick={() => setActiveModule(module.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {sidebarOpen && <span>{module.name}</span>}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
              <MessageSquare className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span>Messages</span>}
            </button>
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span>Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <h1 className="text-gray-900">
                {modules.find(m => m.id === activeModule)?.name || 'Dashboard'}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              {/* Language Selector */}
              <div className="relative">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as any)}
                  className="appearance-none bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 pr-10 cursor-pointer hover:bg-gray-100 transition-colors"
                >
                  <option value="en">English</option>
                  <option value="zh-CN">简体中文</option>
                  <option value="zh-TW">繁體中文</option>
                </select>
                <Globe className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Notifications */}
              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-gray-700" />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {notificationCount}
                  </span>
                )}
              </button>

              {/* User Profile */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white">JD</span>
                </div>
                <div className="hidden md:block">
                  <div className="text-sm text-gray-900">John Doe</div>
                  <div className="text-xs text-gray-500">Tenant Admin</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          {renderModule()}
        </main>
      </div>
    </div>
  );
}
