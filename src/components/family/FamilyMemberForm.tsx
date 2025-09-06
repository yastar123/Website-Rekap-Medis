import React, { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { Patient, FamilyMember } from '../../types';
import { v4 as uuidv4 } from 'uuid';

interface FamilyMemberFormProps {
  patient: Patient;
  member?: FamilyMember;
  onSave: (member: FamilyMember) => void;
  onCancel: () => void;
}

const FamilyMemberForm: React.FC<FamilyMemberFormProps> = ({
  patient,
  member,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState({
    nama: '',
    hubungan: 'ayah' as FamilyMember['hubungan'],
    jenisKelamin: 'L' as 'L' | 'P',
    tanggalLahir: '',
    usia: '',
    statusHidup: 'hidup' as 'hidup' | 'meninggal',
    riwayatPenyakitGenetik: {
      hipertensi: false,
      diabetesMellitus: false,
      thalassemia: false,
      cardiovascular: false,
      kanker: false,
    },
    statusSaatIni: 'terkontrol' as FamilyMember['statusSaatIni'],
    paparanZatBerbahaya: '',
    kebiasaanMerokok: 'tidak_pernah' as FamilyMember['kebiasaanMerokok'],
    kebiasaanAlkohol: 'tidak_pernah' as FamilyMember['kebiasaanAlkohol'],
  });

  useEffect(() => {
    if (member) {
      setFormData({
        nama: member.nama,
        hubungan: member.hubungan,
        jenisKelamin: member.jenisKelamin,
        tanggalLahir: member.tanggalLahir || '',
        usia: member.usia?.toString() || '',
        statusHidup: member.statusHidup,
        riwayatPenyakitGenetik: member.riwayatPenyakitGenetik,
        statusSaatIni: member.statusSaatIni,
        paparanZatBerbahaya: member.paparanZatBerbahaya,
        kebiasaanMerokok: member.kebiasaanMerokok,
        kebiasaanAlkohol: member.kebiasaanAlkohol,
      });
    }
  }, [member]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const usia = formData.tanggalLahir 
      ? calculateAge(formData.tanggalLahir) 
      : (formData.usia ? parseInt(formData.usia) : undefined);

    const memberData: FamilyMember = {
      id: member?.id || uuidv4(),
      patientId: patient.id,
      nama: formData.nama,
      hubungan: formData.hubungan,
      jenisKelamin: formData.jenisKelamin,
      tanggalLahir: formData.tanggalLahir || undefined,
      usia,
      statusHidup: formData.statusHidup,
      riwayatPenyakitGenetik: formData.riwayatPenyakitGenetik,
      statusSaatIni: formData.statusSaatIni,
      paparanZatBerbahaya: formData.paparanZatBerbahaya,
      kebiasaanMerokok: formData.kebiasaanMerokok,
      kebiasaanAlkohol: formData.kebiasaanAlkohol,
      createdAt: member?.createdAt || new Date().toISOString(),
    };

    onSave(memberData);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            {member ? 'Edit Anggota Keluarga' : 'Tambah Anggota Keluarga'}
          </h2>
          <p className="text-gray-600">
            Pasien: {patient.namaLengkap} (RM: {patient.nomorRM})
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-6">
        {/* Identitas Anggota Keluarga */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Identitas Anggota Keluarga</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Lengkap *
              </label>
              <input
                type="text"
                value={formData.nama}
                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hubungan dengan Pasien *
              </label>
              <select
                value={formData.hubungan}
                onChange={(e) => setFormData({ ...formData, hubungan: e.target.value as FamilyMember['hubungan'] })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="kakek">Kakek</option>
                <option value="nenek">Nenek</option>
                <option value="paman">Paman</option>
                <option value="bibi">Bibi</option>
                <option value="ayah">Ayah</option>
                <option value="ibu">Ibu</option>
                <option value="saudara_kandung">Saudara Kandung</option>
              </select>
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
                Status Hidup *
              </label>
              <select
                value={formData.statusHidup}
                onChange={(e) => setFormData({ ...formData, statusHidup: e.target.value as 'hidup' | 'meninggal' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="hidup">Hidup</option>
                <option value="meninggal">Meninggal</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tanggal Lahir
              </label>
              <input
                type="date"
                value={formData.tanggalLahir}
                onChange={(e) => setFormData({ ...formData, tanggalLahir: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Usia (tahun)
              </label>
              <input
                type="number"
                value={formData.usia}
                onChange={(e) => setFormData({ ...formData, usia: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Isi jika tanggal lahir tidak diketahui"
              />
            </div>
          </div>
        </div>

        {/* Riwayat Penyakit Genetik */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Riwayat Penyakit Genetik</h3>
          <div className="space-y-3">
            {[
              { key: 'hipertensi', label: 'Hipertensi' },
              { key: 'diabetesMellitus', label: 'Diabetes Mellitus' },
              { key: 'thalassemia', label: 'Thalassemia' },
              { key: 'cardiovascular', label: 'Penyakit Cardiovaskuler' },
              { key: 'kanker', label: 'Kanker' },
            ].map(disease => (
              <label key={disease.key} className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={formData.riwayatPenyakitGenetik[disease.key as keyof typeof formData.riwayatPenyakitGenetik]}
                  onChange={(e) => setFormData({
                    ...formData,
                    riwayatPenyakitGenetik: {
                      ...formData.riwayatPenyakitGenetik,
                      [disease.key]: e.target.checked,
                    },
                  })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="text-sm font-medium text-gray-700">{disease.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Status dan Kebiasaan */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Status dan Kebiasaan</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status Saat Ini
              </label>
              <select
                value={formData.statusSaatIni}
                onChange={(e) => setFormData({ ...formData, statusSaatIni: e.target.value as FamilyMember['statusSaatIni'] })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="terkontrol">Terkontrol</option>
                <option value="tidak_terkontrol">Tidak Terkontrol</option>
                <option value="dalam_pengobatan">Dalam Pengobatan</option>
                <option value="komplikasi">Komplikasi</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kebiasaan Merokok
              </label>
              <select
                value={formData.kebiasaanMerokok}
                onChange={(e) => setFormData({ ...formData, kebiasaanMerokok: e.target.value as FamilyMember['kebiasaanMerokok'] })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="tidak_pernah">Tidak Pernah</option>
                <option value="kadang_kadang">Kadang-kadang</option>
                <option value="sering">Sering</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kebiasaan Alkohol
              </label>
              <select
                value={formData.kebiasaanAlkohol}
                onChange={(e) => setFormData({ ...formData, kebiasaanAlkohol: e.target.value as FamilyMember['kebiasaanAlkohol'] })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="tidak_pernah">Tidak Pernah</option>
                <option value="kadang_kadang">Kadang-kadang</option>
                <option value="sering">Sering</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Paparan Zat Berbahaya
            </label>
            <textarea
              value={formData.paparanZatBerbahaya}
              onChange={(e) => setFormData({ ...formData, paparanZatBerbahaya: e.target.value })}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Sebutkan paparan zat berbahaya jika ada (bahan kimia, radiasi, polusi)"
            />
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

export default FamilyMemberForm;