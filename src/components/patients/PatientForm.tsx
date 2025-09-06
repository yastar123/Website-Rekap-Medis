import React, { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { Patient } from '../../types';
import { v4 as uuidv4 } from 'uuid';

interface PatientFormProps {
  patient?: Patient;
  onSave: (patient: Patient) => void;
  onCancel: () => void;
}

const PatientForm: React.FC<PatientFormProps> = ({ patient, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    nomorRM: '',
    namaLengkap: '',
    jenisKelamin: 'L' as 'L' | 'P',
    tanggalLahir: '',
    tempatLahir: '',
    penanggungBiaya: 'BPJS' as 'BPJS' | 'asuransi' | 'pribadi',
    nomorAsuransi: '',
    alamatLengkap: '',
    nomorTelepon: '',
    statusPerkawinan: 'belum_menikah' as 'belum_menikah' | 'menikah' | 'cerai' | 'duda' | 'janda',
    pendidikanTerakhir: '',
    pekerjaan: '',
    agama: '',
    golonganDarah: 'A+' as 'A' | 'B' | 'AB' | 'O' | 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-',
    riwayatAlergi: '',
    riwayatPenyakitKronis: '',
  });

  useEffect(() => {
    if (patient) {
      setFormData({
        nomorRM: patient.nomorRM,
        namaLengkap: patient.namaLengkap,
        jenisKelamin: patient.jenisKelamin,
        tanggalLahir: patient.tanggalLahir,
        tempatLahir: patient.tempatLahir,
        penanggungBiaya: patient.penanggungBiaya,
        nomorAsuransi: patient.nomorAsuransi || '',
        alamatLengkap: patient.alamatLengkap,
        nomorTelepon: patient.nomorTelepon,
        statusPerkawinan: patient.statusPerkawinan,
        pendidikanTerakhir: patient.pendidikanTerakhir,
        pekerjaan: patient.pekerjaan,
        agama: patient.agama || '',
        golonganDarah: patient.golonganDarah,
        riwayatAlergi: patient.riwayatAlergi,
        riwayatPenyakitKronis: patient.riwayatPenyakitKronis,
      });
    }
  }, [patient]);

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const generateRM = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const usia = calculateAge(formData.tanggalLahir);
    
    const patientData: Patient = {
      id: patient?.id || uuidv4(),
      ...formData,
      nomorRM: formData.nomorRM || generateRM(),
      usia,
      createdAt: patient?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSave(patientData);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            {patient ? 'Edit Pasien' : 'Tambah Pasien Baru'}
          </h2>
          <p className="text-gray-600">Lengkapi data pasien dengan benar</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-6">
        {/* Identitas Pasien */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Identitas Pasien</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nomor Rekam Medis
              </label>
              <input
                type="text"
                value={formData.nomorRM}
                onChange={(e) => setFormData({ ...formData, nomorRM: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Otomatis jika kosong"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Lengkap *
              </label>
              <input
                type="text"
                value={formData.namaLengkap}
                onChange={(e) => setFormData({ ...formData, namaLengkap: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jenis Kelamin *
              </label>
              <select
                value={formData.jenisKelamin}
                onChange={(e) => setFormData({ ...formData, jenisKelamin: e.target.value as 'L' | 'P' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="L">Laki-laki</option>
                <option value="P">Perempuan</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tanggal Lahir *
              </label>
              <input
                type="date"
                value={formData.tanggalLahir}
                onChange={(e) => setFormData({ ...formData, tanggalLahir: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tempat Lahir *
              </label>
              <input
                type="text"
                value={formData.tempatLahir}
                onChange={(e) => setFormData({ ...formData, tempatLahir: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Penanggung Biaya *
              </label>
              <select
                value={formData.penanggungBiaya}
                onChange={(e) => setFormData({ ...formData, penanggungBiaya: e.target.value as 'BPJS' | 'asuransi' | 'pribadi' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="BPJS">BPJS</option>
                <option value="asuransi">Asuransi</option>
                <option value="pribadi">Pribadi</option>
              </select>
            </div>

            {formData.penanggungBiaya !== 'pribadi' && (
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor {formData.penanggungBiaya === 'BPJS' ? 'BPJS' : 'Asuransi'}
                </label>
                <input
                  type="text"
                  value={formData.nomorAsuransi}
                  onChange={(e) => setFormData({ ...formData, nomorAsuransi: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            )}
          </div>
        </div>

        {/* Informasi Kontak */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Informasi Kontak</h3>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Alamat Lengkap *
              </label>
              <textarea
                value={formData.alamatLengkap}
                onChange={(e) => setFormData({ ...formData, alamatLengkap: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota/Kabupaten, Provinsi"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nomor Telepon/HP *
              </label>
              <input
                type="tel"
                value={formData.nomorTelepon}
                onChange={(e) => setFormData({ ...formData, nomorTelepon: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>
        </div>

        {/* Data Demografi & Sosial */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Data Demografi & Sosial</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status Perkawinan *
              </label>
              <select
                value={formData.statusPerkawinan}
                onChange={(e) => setFormData({ ...formData, statusPerkawinan: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="belum_menikah">Belum Menikah</option>
                <option value="menikah">Menikah</option>
                <option value="cerai">Cerai</option>
                <option value="duda">Duda</option>
                <option value="janda">Janda</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pendidikan Terakhir *
              </label>
              <input
                type="text"
                value={formData.pendidikanTerakhir}
                onChange={(e) => setFormData({ ...formData, pendidikanTerakhir: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pekerjaan *
              </label>
              <input
                type="text"
                value={formData.pekerjaan}
                onChange={(e) => setFormData({ ...formData, pekerjaan: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Agama
              </label>
              <input
                type="text"
                value={formData.agama}
                onChange={(e) => setFormData({ ...formData, agama: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Data Medis Dasar */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Data Medis Dasar</h3>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Golongan Darah *
              </label>
              <select
                value={formData.golonganDarah}
                onChange={(e) => setFormData({ ...formData, golonganDarah: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Riwayat Alergi
              </label>
              <textarea
                value={formData.riwayatAlergi}
                onChange={(e) => setFormData({ ...formData, riwayatAlergi: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Sebutkan riwayat alergi jika ada"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Riwayat Penyakit Kronis
              </label>
              <textarea
                value={formData.riwayatPenyakitKronis}
                onChange={(e) => setFormData({ ...formData, riwayatPenyakitKronis: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Sebutkan riwayat penyakit kronis jika ada"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center space-x-2"
          >
            <X className="w-4 h-4" />
            <span>Batal</span>
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Simpan</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default PatientForm;