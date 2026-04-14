import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { User as FirebaseUser, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { User, UserRole } from '../types';

type LoginPayload = {
  email: string;
  password: string;
};

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  login: (payload: LoginPayload) => Promise<{ ok: boolean; message?: string }>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

async function getAppUser(firebaseUser: FirebaseUser): Promise<User | null> {
  const ref = doc(db, 'users', firebaseUser.uid);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    const fallbackRole: UserRole = 'student';
    await setDoc(
      ref,
      {
        name: firebaseUser.displayName ?? firebaseUser.email?.split('@')[0] ?? 'User',
        email: firebaseUser.email,
        role: fallbackRole,
        accessLevel: 'limited',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );

    return {
      id: firebaseUser.uid,
      uid: firebaseUser.uid,
      name: firebaseUser.displayName ?? firebaseUser.email?.split('@')[0] ?? 'User',
      email: firebaseUser.email ?? '',
      role: fallbackRole
    };
  }

  const data = snapshot.data() as { name?: string; email?: string; role?: UserRole };

  if (!data.role) {
    return null;
  }

  return {
    id: firebaseUser.uid,
    uid: firebaseUser.uid,
    name: data.name ?? firebaseUser.displayName ?? 'User',
    email: data.email ?? firebaseUser.email ?? '',
    role: data.role
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (!firebaseUser) {
          setUser(null);
          return;
        }

        const appUser = await getAppUser(firebaseUser);
        setUser(appUser);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const value = useMemo<AuthContextValue>(() => {
    return {
      user,
      loading,
      login: async ({ email, password }) => {
        try {
          const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
          const appUser = await getAppUser(credential.user);

          if (!appUser) {
            return { ok: false, message: 'User role is missing in Firestore.' };
          }

          setUser(appUser);
          return { ok: true };
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Login failed.';
          return { ok: false, message };
        }
      },
      logout: async () => {
        await signOut(auth);
      }
    };
  }, [loading, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
