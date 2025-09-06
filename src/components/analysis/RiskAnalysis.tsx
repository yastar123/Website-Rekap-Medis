import React, { useState, useRef } from 'react';
import { BarChart3, Download, FileText, AlertTriangle } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Patient, FamilyMember } from '../../types';
import { calculateRiskAnalysis, getRiskLevel, getRiskColor, getRecommendations } from '../../utils/riskAnalysis';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface RiskAnalysisProps {
  patients: Patient[];
  familyMembers: FamilyMember[];
}

const RiskAnalysis: React.FC<RiskAnalysisProps> = ({ patients, familyMembers }) => {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  const patientFamilyMembers = selectedPatient 
    ? familyMembers.filter(member => member.patientId === selectedPatient.id)
    : [];

  const riskData = selectedPatient ? calculateRiskAnalysis(patientFamilyMembers) : null;
  const recommendations = riskData ? getRecommendations(riskData) : [];

  const chartData = riskData ? {
    labels: ['Hipertensi', 'Diabetes', 'Thalassemia', 'Cardiovascular', 'Kanker'],
    datasets: [
      {
        label: 'Jumlah Penderita dalam Keluarga',
        data: [
          riskData.hipertensi,
          riskData.diabetesMellitus,
          riskData.thalassemia,
          riskData.cardiovascular,
          riskData.kanker,
        ],
        backgroundColor: [
          riskData.hipertensi >= 6 ? '#DC2626' : riskData.hipertensi >= 4 ? '#EA580C' : '#059669',
          riskData.diabetesMellitus >= 6 ? '#DC2626' : riskData.diabetesMellitus >= 4 ? '#EA580C' : '#059669',
          riskData.thalassemia >= 6 ? '#DC2626' : riskData.thalassemia >= 4 ? '#EA580C' : '#059669',
          riskData.cardiovascular >= 6 ? '#DC2626' : riskData.cardiovascular >= 4 ? '#EA580C' : '#059669',
          riskData.kanker >= 6 ? '#DC2626' : riskData.kanker >= 4 ? '#EA580C' : '#059669',
        ],
        borderColor: [
          '#1F2937', '#1F2937', '#1F2937', '#1F2937', '#1F2937',
        ],
        borderWidth: 1,
      },
    ],
  } : null;

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Analisis Risiko Penyakit Genetik',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  const exportToPDF = async () => {
    if (!reportRef.current || !selectedPatient) return;

    const canvas = await html2canvas(reportRef.current, {
      scale: 2,
      useCORS: true,
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 190;
    const pageHeight = 297;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    
    let position = 10;
    
    pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
    
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight + 10;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }
    
    pdf.save(`analisis-risiko-${selectedPatient.namaLengkap}.pdf`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Analisis Risiko</h2>
          <p className="text-gray-600">Analisis risiko penyakit genetik berdasarkan riwayat keluarga</p>
        </div>
        {selectedPatient && (
          <button
            onClick={exportToPDF}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
        )}
      </div>

      {/* Patient Selection */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Pilih Pasien untuk Analisis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {patients
            .filter(patient => familyMembers.some(member => member.patientId === patient.id))
            .map(patient => (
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
                  <p className="text-sm text-gray-500">
                    {familyMembers.filter(m => m.patientId === patient.id).length} anggota keluarga
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedPatient && riskData && (
        <div ref={reportRef} className="space-y-6">
          {/* Patient Info */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-lg font-medium text-blue-700">
                  {selectedPatient.namaLengkap.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">{selectedPatient.namaLengkap}</h3>
                <p className="text-gray-600">RM: {selectedPatient.nomorRM} • {selectedPatient.usia} tahun • {selectedPatient.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan'}</p>
              </div>
            </div>
          </div>

          {/* Risk Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { key: 'hipertensi', label: 'Hipertensi', count: riskData.hipertensi },
              { key: 'diabetesMellitus', label: 'Diabetes', count: riskData.diabetesMellitus },
              { key: 'thalassemia', label: 'Thalassemia', count: riskData.thalassemia },
              { key: 'cardiovascular', label: 'Cardiovascular', count: riskData.cardiovascular },
              { key: 'kanker', label: 'Kanker', count: riskData.kanker },
            ].map(disease => {
              const level = getRiskLevel(disease.count);
              const colorClass = getRiskColor(level);
              
              return (
                <div key={disease.key} className="bg-white rounded-lg shadow p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-gray-900">{disease.label}</h4>
                    <BarChart3 className="w-5 h-5 text-gray-400" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">{disease.count}</p>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${colorClass}`}>
                    Risiko {level.charAt(0).toUpperCase() + level.slice(1)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Risk Chart */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Visualisasi Risiko</h3>
            {chartData && (
              <div className="h-96">
                <Bar data={chartData} options={chartOptions} />
              </div>
            )}
          </div>

          {/* Recommendations */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Rekomendasi Pemeriksaan Lanjutan</h3>
            {recommendations.length > 0 ? (
              <div className="space-y-3">
                {recommendations.map((recommendation, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-yellow-800">{recommendation}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Tidak ada rekomendasi khusus berdasarkan analisis saat ini</p>
                <p className="text-sm text-gray-400 mt-1">Lanjutkan pemeriksaan rutin sesuai protokol medis</p>
              </div>
            )}
          </div>

          {/* Analysis Summary */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Ringkasan Analisis</h3>
            <div className="prose text-sm text-gray-600">
              <p className="mb-3">
                <strong>Pasien:</strong> {selectedPatient.namaLengkap} ({selectedPatient.nomorRM})
              </p>
              <p className="mb-3">
                <strong>Total Anggota Keluarga yang Dianalisis:</strong> {patientFamilyMembers.length} orang
              </p>
              <p className="mb-3">
                <strong>Penyakit dengan Risiko Tertinggi:</strong> {
                  Object.entries(riskData)
                    .sort(([,a], [,b]) => b - a)
                    .slice(0, 3)
                    .map(([disease, count]) => `${disease.replace(/([A-Z])/g, ' $1')} (${count} orang)`)
                    .join(', ')
                }
              </p>
              <p className="mb-3">
                <strong>Tanggal Analisis:</strong> {new Date().toLocaleDateString('id-ID', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800 text-sm">
                  <strong>Catatan:</strong> Analisis ini berdasarkan algoritma rule-based dengan kriteria:
                  Risiko Ringan (2-3 penderita), Risiko Sedang (4-5 penderita), Risiko Berat (≥6 penderita).
                  Konsultasikan dengan dokter spesialis untuk interpretasi yang lebih komprehensif.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {!selectedPatient && (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Pilih Pasien untuk Analisis</h3>
          <p className="text-gray-600">Pilih pasien di atas untuk melihat analisis risiko penyakit genetik</p>
        </div>
      )}
    </div>
  );
};

export default RiskAnalysis;