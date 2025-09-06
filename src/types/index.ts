export interface User {
  id: string;
  email: string;
  password: string;
  role: 'admin' | 'petugas_rme' | 'dokter';
  name: string;
  createdAt: string;
}

export interface Patient {
  id: string;
  nomorRM: string;
  namaLengkap: string;
  jenisKelamin: 'L' | 'P';
  tanggalLahir: string;
  usia: number;
  tempatLahir: string;
  penanggungBiaya: 'BPJS' | 'asuransi' | 'pribadi';
  nomorAsuransi?: string;
  alamatLengkap: string;
  nomorTelepon: string;
  statusPerkawinan: 'belum_menikah' | 'menikah' | 'cerai' | 'duda' | 'janda';
  pendidikanTerakhir: string;
  pekerjaan: string;
  agama?: string;
  golonganDarah: 'A' | 'B' | 'AB' | 'O' | 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  riwayatAlergi: string;
  riwayatPenyakitKronis: string;
  createdAt: string;
  updatedAt: string;
}

export interface FamilyMember {
  id: string;
  patientId: string;
  nama: string;
  hubungan: 'kakek' | 'nenek' | 'paman' | 'bibi' | 'ayah' | 'ibu' | 'saudara_kandung';
  jenisKelamin: 'L' | 'P';
  tanggalLahir?: string;
  usia?: number;
  statusHidup: 'hidup' | 'meninggal';
  riwayatPenyakitGenetik: {
    hipertensi: boolean;
    diabetesMellitus: boolean;
    thalassemia: boolean;
    cardiovascular: boolean;
    kanker: boolean;
  };
  statusSaatIni: 'terkontrol' | 'tidak_terkontrol' | 'dalam_pengobatan' | 'komplikasi';
  paparanZatBerbahaya: string;
  kebiasaanMerokok: 'tidak_pernah' | 'kadang_kadang' | 'sering';
  kebiasaanAlkohol: 'tidak_pernah' | 'kadang_kadang' | 'sering';
  createdAt: string;
}

export interface RiskAnalysis {
  patientId: string;
  jenisResiko: {
    hipertensi: number;
    diabetesMellitus: number;
    thalassemia: number;
    cardiovascular: number;
    kanker: number;
  };
  skorRisiko: {
    hipertensi: 'ringan' | 'sedang' | 'berat';
    diabetesMellitus: 'ringan' | 'sedang' | 'berat';
    thalassemia: 'ringan' | 'sedang' | 'berat';
    cardiovascular: 'ringan' | 'sedang' | 'berat';
    kanker: 'ringan' | 'sedang' | 'berat';
  };
  rekomendasiPemeriksaan: string[];
  createdAt: string;
}