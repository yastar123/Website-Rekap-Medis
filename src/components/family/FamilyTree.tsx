import React from 'react';
import { Patient, FamilyMember } from '../../types';

interface FamilyTreeProps {
  patient: Patient;
  familyMembers: FamilyMember[];
}

const FamilyTree: React.FC<FamilyTreeProps> = ({ patient, familyMembers }) => {
  const getMembersByRelation = (relation: FamilyMember['hubungan']) => {
    return familyMembers.filter(member => member.hubungan === relation);
  };

  const getSymbol = (member: FamilyMember, hasDisease: boolean) => {
    const baseSymbol = member.jenisKelamin === 'L' ? '□' : '○';
    if (member.statusHidup === 'meninggal') {
      return hasDisease ? '■' : baseSymbol;
    }
    return hasDisease ? (member.jenisKelamin === 'L' ? '■' : '●') : baseSymbol;
  };

  const hasAnyDisease = (member: FamilyMember) => {
    return Object.values(member.riwayatPenyakitGenetik).some(Boolean);
  };

  const generations = [
    { title: 'Kakek/Nenek', relations: ['kakek', 'nenek'] as FamilyMember['hubungan'][] },
    { title: 'Paman/Bibi', relations: ['paman', 'bibi'] as FamilyMember['hubungan'][] },
    { title: 'Orang Tua', relations: ['ayah', 'ibu'] as FamilyMember['hubungan'][] },
    { title: 'Pasien & Saudara', relations: ['saudara_kandung'] as FamilyMember['hubungan'][] },
  ];

  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-medium text-gray-900">Family Pedigree Chart</h3>
        <div className="text-sm text-gray-600">
          <div className="flex items-center space-x-4">
            <span>○ Perempuan</span>
            <span>□ Laki-laki</span>
            <span>● ■ Mengidap penyakit</span>
            <span className="line-through">Meninggal</span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {generations.map((generation, genIndex) => (
          <div key={genIndex} className="space-y-2">
            <h4 className="text-sm font-medium text-gray-700">{generation.title}</h4>
            <div className="flex flex-wrap gap-4">
              {generation.relations.map(relation => {
                const members = getMembersByRelation(relation);
                return members.map(member => (
                  <div key={member.id} className="flex flex-col items-center space-y-1">
                    <div className={`text-2xl ${member.statusHidup === 'meninggal' ? 'line-through' : ''} ${
                      hasAnyDisease(member) ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {getSymbol(member, hasAnyDisease(member))}
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-medium text-gray-900">{member.nama}</p>
                      <p className="text-xs text-gray-500">{member.hubungan.replace('_', ' ')}</p>
                      {member.usia && (
                        <p className="text-xs text-gray-500">{member.usia}th</p>
                      )}
                    </div>
                    {hasAnyDisease(member) && (
                      <div className="max-w-20">
                        <div className="flex flex-wrap gap-1 justify-center">
                          {Object.entries(member.riwayatPenyakitGenetik).map(([disease, has]) =>
                            has && (
                              <span key={disease} className="px-1 py-0.5 bg-red-100 text-red-800 text-xs rounded">
                                {disease.charAt(0).toUpperCase()}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ));
              })}
              
              {generation.title === 'Pasien & Saudara' && (
                <div className="flex flex-col items-center space-y-1">
                  <div className="text-2xl text-blue-600">
                    {patient.jenisKelamin === 'L' ? '□' : '○'}
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-medium text-blue-900">{patient.namaLengkap}</p>
                    <p className="text-xs text-blue-600">PASIEN</p>
                    <p className="text-xs text-gray-500">{patient.usia}th</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-white rounded-lg border">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Keterangan Simbol:</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-600">
          <div>○ = Perempuan normal</div>
          <div>□ = Laki-laki normal</div>
          <div>● = Perempuan dengan penyakit genetik</div>
          <div>■ = Laki-laki dengan penyakit genetik</div>
          <div className="line-through">Simbol dengan garis = Sudah meninggal</div>
          <div>H=Hipertensi, D=Diabetes, T=Thalassemia, C=Cardiovascular, K=Kanker</div>
        </div>
      </div>
    </div>
  );
};

export default FamilyTree;