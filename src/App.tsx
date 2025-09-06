import React, { useState, useEffect } from 'react';
import LoginForm from './components/auth/LoginForm';
import Sidebar from './components/common/Sidebar';
import Header from './components/common/Header';
import Dashboard from './components/dashboard/Dashboard';
import PatientList from './components/patients/PatientList';
import PatientForm from './components/patients/PatientForm';
import PatientDetail from './components/patients/PatientDetail';
import FamilyHistory from './components/family/FamilyHistory';
import RiskAnalysis from './components/analysis/RiskAnalysis';
import UserManagement from './components/users/UserManagement';
import { User, Patient, FamilyMember } from './types';
import { 
  saveUsers, 
  getUsers, 
  saveCurrentUser, 
  getCurrentUser, 
  logout,
  savePatients,
  getPatients,
  saveFamilyMembers,
  getFamilyMembers
} from './utils/localStorage';
import { dummyUsers, dummyPatients, dummyFamilyMembers } from './utils/dummyData';

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showPatientForm, setShowPatientForm] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [viewingPatient, setViewingPatient] = useState<Patient | null>(null);

  // Initialize data on component mount
  useEffect(() => {
    const storedUser = getCurrentUser();
    const storedUsers = getUsers();
    const storedPatients = getPatients();
    const storedFamilyMembers = getFamilyMembers();

    // Initialize with dummy data if empty
    if (storedUsers.length === 0) {
      saveUsers(dummyUsers);
      setUsers(dummyUsers);
    } else {
      setUsers(storedUsers);
    }

    if (storedPatients.length === 0) {
      savePatients(dummyPatients);
      setPatients(dummyPatients);
    } else {
      setPatients(storedPatients);
    }

    if (storedFamilyMembers.length === 0) {
      saveFamilyMembers(dummyFamilyMembers);
      setFamilyMembers(dummyFamilyMembers);
    } else {
      setFamilyMembers(storedFamilyMembers);
    }

    if (storedUser) {
      setCurrentUser(storedUser);
    }
  }, []);

  // Auth handlers
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    saveCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    logout();
    setActiveTab('dashboard');
  };

  // User management handlers
  const handleAddUser = (user: User) => {
    const updatedUsers = [...users, user];
    setUsers(updatedUsers);
    saveUsers(updatedUsers);
  };

  const handleUpdateUser = (user: User) => {
    const updatedUsers = users.map(u => u.id === user.id ? user : u);
    setUsers(updatedUsers);
    saveUsers(updatedUsers);
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus pengguna ini?')) {
      const updatedUsers = users.filter(u => u.id !== userId);
      setUsers(updatedUsers);
      saveUsers(updatedUsers);
    }
  };

  // Patient management handlers
  const handleAddPatient = () => {
    setEditingPatient(null);
    setShowPatientForm(true);
  };

  const handleEditPatient = (patient: Patient) => {
    setEditingPatient(patient);
    setShowPatientForm(true);
  };

  const handleSavePatient = (patient: Patient) => {
    let updatedPatients;
    if (editingPatient) {
      updatedPatients = patients.map(p => p.id === patient.id ? patient : p);
    } else {
      updatedPatients = [...patients, patient];
    }
    
    setPatients(updatedPatients);
    savePatients(updatedPatients);
    setShowPatientForm(false);
    setEditingPatient(null);
  };

  const handleDeletePatient = (patientId: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus pasien ini?')) {
      const updatedPatients = patients.filter(p => p.id !== patientId);
      setPatients(updatedPatients);
      savePatients(updatedPatients);
    }
  };

  const handleViewPatient = (patient: Patient) => {
    setViewingPatient(patient);
  };

  // Family member handlers
  const handleAddFamilyMember = (member: FamilyMember) => {
    const updatedMembers = [...familyMembers, member];
    setFamilyMembers(updatedMembers);
    saveFamilyMembers(updatedMembers);
  };

  const handleUpdateFamilyMember = (member: FamilyMember) => {
    const updatedMembers = familyMembers.map(m => m.id === member.id ? member : m);
    setFamilyMembers(updatedMembers);
    saveFamilyMembers(updatedMembers);
  };

  const handleDeleteFamilyMember = (memberId: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus anggota keluarga ini?')) {
      const updatedMembers = familyMembers.filter(m => m.id !== memberId);
      setFamilyMembers(updatedMembers);
      saveFamilyMembers(updatedMembers);
    }
  };

  // Get page title
  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard';
      case 'users': return 'Manajemen Pengguna';
      case 'patients': return currentUser?.role === 'dokter' ? 'Data Pasien' : 'Manajemen Pasien';
      case 'family': return 'Riwayat Keluarga';
      case 'analysis': return 'Analisis Risiko';
      case 'reports': return 'Laporan';
      default: return 'Dashboard';
    }
  };

  // Render main content
  const renderContent = () => {
    if (showPatientForm) {
      return (
        <PatientForm
          patient={editingPatient}
          onSave={handleSavePatient}
          onCancel={() => {
            setShowPatientForm(false);
            setEditingPatient(null);
          }}
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            currentUser={currentUser!}
            patients={patients}
            familyMembers={familyMembers}
          />
        );
      
      case 'users':
        return (
          <UserManagement
            users={users}
            onAddUser={handleAddUser}
            onUpdateUser={handleUpdateUser}
            onDeleteUser={handleDeleteUser}
          />
        );
      
      case 'patients':
        return (
          <PatientList
            patients={patients}
            currentUser={currentUser!}
            onAddPatient={handleAddPatient}
            onEditPatient={handleEditPatient}
            onDeletePatient={handleDeletePatient}
            onViewPatient={handleViewPatient}
          />
        );
      
      case 'family':
        return (
          <FamilyHistory
            patients={patients}
            familyMembers={familyMembers}
            currentUser={currentUser!}
            onAddFamilyMember={handleAddFamilyMember}
            onUpdateFamilyMember={handleUpdateFamilyMember}
            onDeleteFamilyMember={handleDeleteFamilyMember}
          />
        );
      
      case 'analysis':
        return (
          <RiskAnalysis
            patients={patients}
            familyMembers={familyMembers}
          />
        );
      
      default:
        return (
          <Dashboard 
            currentUser={currentUser!}
            patients={patients}
            familyMembers={familyMembers}
          />
        );
    }
  };

  if (!currentUser) {
    return <LoginForm onLogin={handleLogin} users={users} />;
  }

  return (
    <div className="h-screen bg-gray-100 flex">
      <Sidebar
        currentUser={currentUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={getPageTitle()} />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>

      {viewingPatient && (
        <PatientDetail
          patient={viewingPatient}
          onClose={() => setViewingPatient(null)}
        />
      )}
    </div>
  );
}

export default App;