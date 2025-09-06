import React from 'react';
import { 
  Users, 
  UserCheck, 
  Heart, 
  BarChart3, 
  Settings, 
  LogOut,
  Home,
  FileText
} from 'lucide-react';
import { User } from '../../types';

interface SidebarProps {
  currentUser: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentUser, activeTab, setActiveTab, onLogout }) => {
  const getMenuItems = () => {
    const commonItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Home },
    ];

    if (currentUser.role === 'admin') {
      return [
        ...commonItems,
        { id: 'users', label: 'Manajemen Pengguna', icon: Settings },
        { id: 'patients', label: 'Manajemen Pasien', icon: Users },
        { id: 'family', label: 'Riwayat Keluarga', icon: Heart },
        { id: 'analysis', label: 'Analisis Risiko', icon: BarChart3 },
      ];
    } else if (currentUser.role === 'petugas_rme') {
      return [
        ...commonItems,
        { id: 'patients', label: 'Manajemen Pasien', icon: Users },
        { id: 'family', label: 'Riwayat Keluarga', icon: Heart },
        { id: 'analysis', label: 'Analisis Risiko', icon: BarChart3 },
      ];
    } else {
      return [
        ...commonItems,
        { id: 'patients', label: 'Data Pasien', icon: Users },
        { id: 'family', label: 'Riwayat Keluarga', icon: Heart },
        { id: 'analysis', label: 'Analisis Risiko', icon: BarChart3 },
        { id: 'reports', label: 'Laporan', icon: FileText },
      ];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="w-64 bg-white shadow-lg h-full flex flex-col">
      <div className="p-6 border-b">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <UserCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">MediRecord</h1>
            <p className="text-sm text-gray-500">Sistem Rekam Medis</p>
          </div>
        </div>
      </div>

      <div className="p-4 border-b">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-gray-700">
              {currentUser.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{currentUser.name}</p>
            <p className="text-xs text-gray-500 capitalize">{currentUser.role.replace('_', ' ')}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeTab === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t">
        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;