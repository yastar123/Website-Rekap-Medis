import React from 'react';
import { X, User, Phone, MapPin, Heart, Calendar, FileText } from 'lucide-react';
import { Patient } from '../../types';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface PatientDetailProps {
  patient: Patient;
  onClose: () => void;
}

const PatientDetail: React.FC<PatientDetailProps> = ({ patient, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Detail Pasien</h2>
            <p className="text-gray-600">Informasi lengkap pasien</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Header Info */}
          <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
            <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center">
              <span className="text-xl font-medium text-blue-700">
                {patient.namaLengkap.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{patient.namaLengkap}</h3>
              <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                <span>RM: {patient.nomorRM}</span>
                <span>•</span>
                <span>{patient.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan'}</span>
                <span>•</span>
                <span>{patient.usia} tahun</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Identitas Pasien */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
                <User className="w-5 h-5" />
                <span>Identitas Pasien</span>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Nomor RM</label>
                    <p className="text-gray-900">{patient.nomorRM}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Nama Lengkap</label>
                    <p className="text-gray-900">{patient.namaLengkap}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Tempat Lahir</label>
                    <p className="text-gray-900">{patient.tempatLahir}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Tanggal Lahir</label>
                    <p className="text-gray-900">
                      {format(new Date(patient.tanggalLahir), 'dd MMMM yyyy', { locale: id })}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Penanggung Biaya</label>
                    <p className="text-gray-900 capitalize">{patient.penanggungBiaya}</p>
                  </div>
                  {patient.nomorAsuransi && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Nomor {patient.penanggungBiaya === 'BPJS' ? 'BPJS' : 'Asuransi'}
                      </label>
                      <p className="text-gray-900">{patient.nomorAsuransi}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Informasi Kontak */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
                <Phone className="w-5 h-5" />
                <span>Informasi Kontak</span>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Alamat Lengkap</label>
                  <p className="text-gray-900">{patient.alamatLengkap}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Nomor Telepon</label>
                  <p className="text-gray-900">{patient.nomorTelepon}</p>
                </div>
              </div>
            </div>

            {/* Data Demografi & Sosial */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
                <MapPin className="w-5 h-5" />
                <span>Data Demografi & Sosial</span>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Status Perkawinan</label>
                    <p className="text-gray-900 capitalize">{patient.statusPerkawinan.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Pendidikan Terakhir</label>
                    <p className="text-gray-900">{patient.pendidikanTerakhir}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Pekerjaan</label>
                    <p className="text-gray-900">{patient.pekerjaan}</p>
                  </div>
                  {patient.agama && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Agama</label>
                      <p className="text-gray-900">{patient.agama}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Data Medis Dasar */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
                <Heart className="w-5 h-5" />
                <span>Data Medis Dasar</span>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Golongan Darah</label>
                  <p className="text-gray-900">{patient.golonganDarah}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Riwayat Alergi</label>
                  <p className="text-gray-900">{patient.riwayatAlergi || '-'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Riwayat Penyakit Kronis</label>
                  <p className="text-gray-900">{patient.riwayatPenyakitKronis || '-'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Informasi Sistem */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
              <FileText className="w-5 h-5" />
              <span>Informasi Sistem</span>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Tanggal Dibuat</label>
                  <p className="text-gray-900">
                    {format(new Date(patient.createdAt), 'dd MMMM yyyy, HH:mm', { locale: id })}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Terakhir Diupdate</label>
                  <p className="text-gray-900">
                    {format(new Date(patient.updatedAt), 'dd MMMM yyyy, HH:mm', { locale: id })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t">
          <button
            onClick={onClose}
            className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientDetail;