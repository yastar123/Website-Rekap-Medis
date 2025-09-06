import React from 'react';
import { Users, Heart, BarChart3, FileText } from 'lucide-react';
import { User, Patient, FamilyMember } from '../../types';

interface DashboardProps {
  currentUser: User;
  patients: Patient[];
  familyMembers: FamilyMember[];
}

const Dashboard: React.FC<DashboardProps> = ({ currentUser, patients, familyMembers }) => {
  const stats = [
    {
      title: 'Total Pasien',
      value: patients.length,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Riwayat Keluarga',
      value: familyMembers.length,
      icon: Heart,
      color: 'bg-green-500',
    },
    {
      title: 'Analisis Risiko',
      value: patients.filter(p => familyMembers.some(f => f.patientId === p.id)).length,
      icon: BarChart3,
      color: 'bg-yellow-500',
    },
    {
      title: 'Laporan',
      value: patients.length,
      icon: FileText,
      color: 'bg-purple-500',
    },
  ];

  const recentPatients = patients.slice(-5).reverse();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-1">
          Selamat datang, {currentUser.name}
        </h2>
        <p className="text-gray-600">
          Berikut adalah ringkasan aktivitas sistem rekam medis hari ini.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                  <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Pasien Terbaru</h3>
          </div>
          <div className="p-6">
            {recentPatients.length > 0 ? (
              <div className="space-y-4">
                {recentPatients.map(patient => (
                  <div key={patient.id} className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-700">
                        {patient.namaLengkap.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {patient.namaLengkap}
                      </p>
                      <p className="text-xs text-gray-500">RM: {patient.nomorRM}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">
                        {patient.jenisKelamin}, {patient.usia} tahun
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">Belum ada data pasien</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Aktivitas Terkini</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm text-gray-900">Sistem berhasil dimuat</p>
                  <p className="text-xs text-gray-500">Baru saja</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm text-gray-900">Data dummy berhasil dimuat</p>
                  <p className="text-xs text-gray-500">1 menit yang lalu</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm text-gray-900">Siap untuk digunakan</p>
                  <p className="text-xs text-gray-500">2 menit yang lalu</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;