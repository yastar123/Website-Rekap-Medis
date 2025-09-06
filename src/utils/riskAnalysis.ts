import { FamilyMember, RiskAnalysis } from '../types';

export const calculateRiskAnalysis = (familyMembers: FamilyMember[]): RiskAnalysis['jenisResiko'] => {
  const diseases = {
    hipertensi: 0,
    diabetesMellitus: 0,
    thalassemia: 0,
    cardiovascular: 0,
    kanker: 0,
  };

  familyMembers.forEach(member => {
    if (member.riwayatPenyakitGenetik.hipertensi) diseases.hipertensi++;
    if (member.riwayatPenyakitGenetik.diabetesMellitus) diseases.diabetesMellitus++;
    if (member.riwayatPenyakitGenetik.thalassemia) diseases.thalassemia++;
    if (member.riwayatPenyakitGenetik.cardiovascular) diseases.cardiovascular++;
    if (member.riwayatPenyakitGenetik.kanker) diseases.kanker++;
  });

  return diseases;
};

export const getRiskLevel = (count: number): 'ringan' | 'sedang' | 'berat' => {
  if (count >= 6) return 'berat';
  if (count >= 4) return 'sedang';
  if (count >= 2) return 'ringan';
  return 'ringan';
};

export const getRiskColor = (level: 'ringan' | 'sedang' | 'berat'): string => {
  switch (level) {
    case 'berat': return 'text-red-600 bg-red-100';
    case 'sedang': return 'text-yellow-600 bg-yellow-100';
    case 'ringan': return 'text-green-600 bg-green-100';
    default: return 'text-gray-600 bg-gray-100';
  }
};

export const getRecommendations = (riskAnalysis: RiskAnalysis['jenisResiko']): string[] => {
  const recommendations: string[] = [];

  if (riskAnalysis.hipertensi >= 2) {
    recommendations.push('Tes darah lengkap untuk deteksi hipertensi');
  }
  if (riskAnalysis.diabetesMellitus >= 2) {
    recommendations.push('Tes HbA1C dan Tes Gula Darah Puasa untuk deteksi diabetes');
  }
  if (riskAnalysis.thalassemia >= 2) {
    recommendations.push('Tes darah lengkap untuk deteksi thalassemia');
  }
  if (riskAnalysis.cardiovascular >= 2) {
    recommendations.push('Elektrokardiogram, CT Scan, dan MRI untuk evaluasi kardiovaskular');
  }
  if (riskAnalysis.kanker >= 2) {
    recommendations.push('CT Scan, MRI dan PET Scan untuk screening kanker');
  }

  return recommendations;
};