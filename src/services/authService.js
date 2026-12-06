import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from 'firebase/auth';

const API_BASE = window.BANTUIN_API_BASE || 'https://api.bindala.my.id/api';
const TOKEN_KEY = 'bindala_session_token';
const USER_KEY = 'bindala_user_profile';

const firebaseConfig = window.BANTUIN_FIREBASE_CONFIG || {
  apiKey: 'AIzaSyB491jVvtuLeZwMFJ2qjczLr4Mv6eNqWqw',
  authDomain: 'bantuin-bindala-c16a9.firebaseapp.com',
  projectId: 'bantuin-bindala-c16a9',
  storageBucket: 'bantuin-bindala-c16a9.firebasestorage.app',
  messagingSenderId: '391137280001',
  appId: '1:391137280001:web:f2333a7444a0ad0c69c000',
  measurementId: 'G-90Z849VC4X',
};

const firebaseApp = initializeApp(firebaseConfig);
let analytics = null;
if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
  try {
    analytics = getAnalytics(firebaseApp);
  } catch {
    // Abaikan jika analytics gagal diinisialisasi di lingkungan lokal
  }
}

const auth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();

let authListeners = [];

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getCurrentUser() {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function onAuthChange(cb) {
  authListeners.push(cb);
  cb(getCurrentUser());
}

function notifyAuthChange(user) {
  authListeners.forEach((cb) => cb(user));
}

export async function loginWithGoogle() {
  if (
    !firebaseConfig.apiKey ||
    String(firebaseConfig.apiKey).startsWith('ISI_') ||
    !firebaseConfig.appId ||
    String(firebaseConfig.appId).startsWith('ISI_') ||
    !firebaseConfig.messagingSenderId ||
    String(firebaseConfig.messagingSenderId).startsWith('ISI_')
  ) {
    throw new Error('Konfigurasi Firebase Web belum diisi di src/services/authService.js.');
  }

  const result = await signInWithPopup(auth, googleProvider);
  const idToken = await result.user.getIdToken();

  const data = await apiFetch('/auth/google', {
    method: 'POST',
    body: JSON.stringify({ idToken }),
  });

  localStorage.setItem(TOKEN_KEY, data.token);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  notifyAuthChange(data.user);
  return data.user;
}

export async function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  try {
    await signOut(auth);
  } catch {
    // Abaikan jika sudah logout di sisi Firebase
  }
  notifyAuthChange(null);
}

export async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (res.status === 401) {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    notifyAuthChange(null);
  }

  if (!res.ok) {
    const error = new Error(data.message || 'Terjadi kesalahan pada server.');
    error.status = res.status;
    error.data = data;
    throw error;
  }

  return data;
}