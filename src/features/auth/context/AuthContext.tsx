import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { User as FirebaseUser, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { COLLECTIONS } from '../../../core/api/collections';
import { AppUser, UserRole } from '../../../core/api/models';
import { auth, db } from '../../../core/firebase/config';

type LoginPayload = {
  email: string;
  password: string;
};

type AuthContextValue = {
  user: AppUser | null;
  loading: boolean;
  login: (payload: LoginPayload) => Promise<{ ok: boolean; message?: string }>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

async function getOrCreateProfile(firebaseUser: FirebaseUser): Promise<AppUser> {
  const userRef = doc(db, COLLECTIONS.users, firebaseUser.uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) {
    const defaultRole: UserRole = 'student';
    const fallback: AppUser = {
      id: firebaseUser.uid,
      uid: firebaseUser.uid,
      name: firebaseUser.displayName ?? firebaseUser.email?.split('@')[0] ?? 'Student',
      email: firebaseUser.email ?? '',
      role: defaultRole
    };

    await setDoc(
      userRef,
      {
        ...fallback,
        accessLevel: 'limited',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );

    return fallback;
  }

  const data = snapshot.data() as Partial<AppUser>;
  return {
    id: firebaseUser.uid,
    uid: firebaseUser.uid,
    name: data.name ?? firebaseUser.displayName ?? 'User',
    email: data.email ?? firebaseUser.email ?? '',
    role: (data.role as UserRole) ?? 'student',
    batchIds: data.batchIds ?? []
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (!firebaseUser) {
          setUser(null);
          return;
        }
        const profile = await getOrCreateProfile(firebaseUser);
        setUser(profile);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      login: async ({ email, password }) => {
        try {
          const credentials = await signInWithEmailAndPassword(auth, email.trim(), password);
          const profile = await getOrCreateProfile(credentials.user);
          setUser(profile);
          return { ok: true };
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Unable to login.';
          return { ok: false, message };
        }
      },
      logout: async () => {
        await signOut(auth);
      }
    }),
    [loading, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
