import React, { useState } from 'react';
import { Plus, Users, Heart, AlertCircle } from 'lucide-react';
import { Patient, FamilyMember, User } from '../../types';
import FamilyMemberForm from './FamilyMemberForm';
import FamilyTree from './FamilyTree';

interface FamilyHistoryProps {
  patients: Patient[];
  familyMembers: FamilyMember[];
  currentUser: User;
  onAddFamilyMember: (member: FamilyMember) => void;
  onUpdateFamilyMember: (member: FamilyMember) => void;
  onDeleteFamilyMember: (memberId: string) => void;
}

const FamilyHistory: React.FC<FamilyHistoryProps> = ({
  patients,
  familyMembers,
  currentUser,
  onAddFamilyMember,
  onUpdateFamilyMember,
  onDeleteFamilyMember,
}) => {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);

  const patientFamilyMembers = selectedPatient 
    ? familyMembers.filter(member => member.patientId === selectedPatient.id)
    : [];

  const handleAddMember = () => {
    if (!selectedPatient) return;
    setEditingMember(null);
    setShowForm(true);
  };

  const handleEditMember = (member: FamilyMember) => {
    setEditingMember(member);
    setShowForm(true);
  };

  const handleSaveMember = (member: FamilyMember) => {
    if (editingMember) {
      onUpdateFamilyMember(member);
    } else {
      onAddFamilyMember(member);
    }
    setShowForm(false);
    setEditingMember(null);
  };

  const getGeneticDiseases = () => {
    const diseases = {
      hipertensi: 0,
      diabetesMellitus: 0,
      thalassemia: 0,
      cardiovascular: 0,
      kanker: 0,
    };

    patientFamilyMembers.forEach(member => {
      if (member.riwayatPenyakitGenetik.hipertensi) diseases.hipertensi++;
      if (member.riwayatPenyakitGenetik.diabetesMellitus) diseases.diabetesMellitus++;
      if (member.riwayatPenyakitGenetik.thalassemia) diseases.thalassemia++;
      if (member.riwayatPenyakitGenetik.cardiovascular) diseases.cardiovascular++;
      if (member.riwayatPenyakitGenetik.kanker) diseases.kanker++;
    });

    return diseases;
  };

  if (showForm) {
    return (
      <FamilyMemberForm
        patient={selectedPatient!}
        member={editingMember}
        onSave={handleSaveMember}
        onCancel={() => {
          setShowForm(false);
          setEditingMember(null);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Riwayat Keluarga</h2>
          <p className="text-gray-600">Kelola data riwayat keluarga pasien</p>
        </div>
      </div>

      {/* Patient Selection */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Pilih Pasien</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {patients.map(patient => (
            <div
              key={patient.id}
              onClick={() => setSelectedPatient(patient)}
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                selectedPatient?.id === patient.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-700">
                    {patient.namaLengkap.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{patient.namaLengkap}</p>
                  <p className="text-sm text-gray-500">RM: {patient.nomorRM}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedPatient && (
        <>
          {/* Patient Info */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                Data Keluarga: {selectedPatient.namaLengkap}
              </h3>
              <button
                onClick={handleAddMember}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Anggota Keluarga</span>
              </button>
            </div>

            {patientFamilyMembers.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {patientFamilyMembers.map(member => (
                    <div key={member.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{member.nama}</h4>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          member.statusHidup === 'hidup' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {member.statusHidup}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {member.hubungan.replace('_', ' ')} • {member.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan'}
                      </p>
                      {member.usia && (
                        <p className="text-sm text-gray-600 mb-2">{member.usia} tahun</p>
                      )}
                      
                      <div className="mt-3">
                        <p className="text-xs font-medium text-gray-700 mb-1">Riwayat Penyakit:</p>
                        <div className="flex flex-wrap gap-1">
                          {Object.entries(member.riwayatPenyakitGenetik).map(([disease, hasDisease]) => 
                            hasDisease && (
                              <span key={disease} className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">
                                {disease.replace(/([A-Z])/g, ' $1').toLowerCase()}
                              </span>
                            )
                          )}
                        </div>
                      </div>

                      <div className="mt-3 flex space-x-2">
                        <button
                          onClick={() => handleEditMember(member)}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => onDeleteFamilyMember(member.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Family Tree */}
                <FamilyTree 
                  patient={selectedPatient} 
                  familyMembers={patientFamilyMembers} 
                />

                {/* Genetic Analysis Summary */}
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-yellow-800 mb-2">Ringkasan Analisis Genetik</h4>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-sm">
                        {Object.entries(getGeneticDiseases()).map(([disease, count]) => (
                          <div key={disease} className="flex justify-between">
                            <span className="text-yellow-700">{disease}:</span>
                            <span className="font-medium text-yellow-800">{count} orang</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Belum ada data riwayat keluarga</p>
                <p className="text-sm text-gray-400">Klik "Tambah Anggota Keluarga" untuk memulai</p>
              </div>
            )}
          </div>
        </>
      )}

      {!selectedPatient && (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Pilih Pasien</h3>
          <p className="text-gray-600">Pilih pasien di atas untuk melihat dan mengelola riwayat keluarga</p>
        </div>
      )}
    </div>
  );
};

export default FamilyHistory;