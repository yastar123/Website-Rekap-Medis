import { User, Patient, FamilyMember } from '../types';

// Local Storage Keys
const USERS_KEY = 'medical_users';
const PATIENTS_KEY = 'medical_patients';
const FAMILY_MEMBERS_KEY = 'medical_family_members';
const CURRENT_USER_KEY = 'current_user';

// User Management
export const saveUsers = (users: User[]): void => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const getUsers = (): User[] => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const saveCurrentUser = (user: User): void => {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
};

export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const logout = (): void => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

// Patient Management
export const savePatients = (patients: Patient[]): void => {
  localStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));
};

export const getPatients = (): Patient[] => {
  const patients = localStorage.getItem(PATIENTS_KEY);
  return patients ? JSON.parse(patients) : [];
};

// Family Members Management
export const saveFamilyMembers = (members: FamilyMember[]): void => {
  localStorage.setItem(FAMILY_MEMBERS_KEY, JSON.stringify(members));
};

export const getFamilyMembers = (): FamilyMember[] => {
  const members = localStorage.getItem(FAMILY_MEMBERS_KEY);
  return members ? JSON.parse(members) : [];
};