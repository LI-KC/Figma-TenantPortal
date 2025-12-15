import { useState } from 'react';
import { 
  Home, 
  FileText, 
  BarChart3, 
  Settings,
  Users,
  Bell,
  LogOut,
  Menu,
  X,
  Globe,
  AlertCircle
} from 'lucide-react';
import { ManagementDashboard } from './management/ManagementDashboard';
import { ProcessApplications } from './management/ProcessApplications';
import { GenerateReports } from './management/GenerateReports';
import { SecuritySettings } from './management/SecuritySettings';
import { TenantMaster } from './management/TenantMaster';

interface PropertyManagementProps {
  language: 'en' | 'zh-CN' | 'zh-TW';
  setLanguage: (lang: 'en' | 'zh-CN' | 'zh-TW') => void;
  onLogout: () => void;
}

export function PropertyManagement({ language, setLanguage, onLogout }: PropertyManagementProps) {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [pendingCount] = useState(12);

  const modules = [
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'applications', name: 'Process Applications', icon: FileText, badge: pendingCount },
    { id: 'reports', name: 'Generate Reports', icon: BarChart3 },
    { id: 'tenant-master', name: 'Tenant Master', icon: Users },
    { id: 'security', name: 'Security Settings', icon: Settings },
  ];

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <ManagementDashboard language={language} onNavigate={setActiveModule} />;
      case 'applications':
        return <ProcessApplications language={language} />;
      case 'reports':
        return <GenerateReports language={language} />;
      case 'tenant-master':
        return <TenantMaster language={language} />;
      case 'security':
        return <SecuritySettings language={language} />;
      default:
        return <ManagementDashboard language={language} onNavigate={setActiveModule} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`bg-gray-900 text-white transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-0 md:w-20'
        } flex-shrink-0`}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Home className="w-6 h-6 text-white" />
              </div>
              {sidebarOpen && (
                <div>
                  <div className="text-white">Property Mgmt</div>
                  <div className="text-sm text-gray-400">Admin Console</div>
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
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors relative ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'text-gray-300 hover:bg-gray-800'
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {sidebarOpen && <span>{module.name}</span>}
                    {module.badge && sidebarOpen && (
                      <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                        {module.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-800">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors"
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
                {pendingCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {pendingCount}
                  </span>
                )}
              </button>

              {/* User Profile */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                  <span className="text-white">AM</span>
                </div>
                <div className="hidden md:block">
                  <div className="text-sm text-gray-900">Admin Manager</div>
                  <div className="text-xs text-gray-500">Property Manager</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Alert Bar */}
        {pendingCount > 0 && (
          <div className="bg-orange-50 border-b border-orange-200 px-6 py-3">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <span className="text-sm text-orange-900">
                You have {pendingCount} pending applications requiring attention
              </span>
              <button
                onClick={() => setActiveModule('applications')}
                className="ml-auto text-sm text-orange-600 hover:text-orange-700"
              >
                Review Now →
              </button>
            </div>
          </div>
        )}

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          {renderModule()}
        </main>
      </div>
    </div>
  );
}
