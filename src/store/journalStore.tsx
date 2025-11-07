import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Folder, Joke } from '../types/journal';

type State = { folders: Folder[]; jokes: Joke[]; ready: boolean };

type Ctx = State & {
  createFolder: (name: string, icon: Folder['icon']) => Promise<void>;
  deleteFolder: (id: string) => Promise<void>;
  createJoke: (folderId: string, title: string, body: string) => Promise<void>;
  deleteJoke: (id: string) => Promise<void>;
  wipeAll: () => Promise<void>; 
};

const KEY = 'journal_v1';
const JournalContext = createContext<Ctx | null>(null);

export function JournalProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>({ folders: [], jokes: [], ready: false });

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) setState({ ...(JSON.parse(raw) as State), ready: true });
        else setState(s => ({ ...s, ready: true }));
      } catch {
        setState(s => ({ ...s, ready: true }));
      }
    })();
  }, []);

  useEffect(() => {
    if (!state.ready) return;
    AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state]);

  const createFolder: Ctx['createFolder'] = async (name, icon) => {
    const f: Folder = { id: `f_${Date.now()}`, name: name.trim(), icon, jokesCount: 0 };
    setState(s => ({ ...s, folders: [f, ...s.folders] }));
  };

  const deleteFolder: Ctx['deleteFolder'] = async id => {
    setState(s => {
      const jokes = s.jokes.filter(j => j.folderId !== id);
      const folders = s.folders.filter(f => f.id !== id);
      return { ...s, folders, jokes };
    });
  };

  const createJoke: Ctx['createJoke'] = async (folderId, title, body) => {
    const j: Joke = {
      id: `j_${Date.now()}`,
      folderId,
      title: title.trim(),
      body: body.trim(),
      createdAt: Date.now(),
    };
    setState(s => {
      const jokes = [j, ...s.jokes];
      const folders = s.folders.map(f => (f.id === folderId ? { ...f, jokesCount: f.jokesCount + 1 } : f));
      return { ...s, jokes, folders };
    });
  };

  const deleteJoke: Ctx['deleteJoke'] = async id => {
    setState(s => {
      const joke = s.jokes.find(x => x.id === id);
      const jokes = s.jokes.filter(j => j.id !== id);
      const folders = joke
        ? s.folders.map(f => (f.id === joke.folderId ? { ...f, jokesCount: Math.max(0, f.jokesCount - 1) } : f))
        : s.folders;
      return { ...s, jokes, folders };
    });
  };

  const wipeAll: Ctx['wipeAll'] = async () => {
    try {
      await AsyncStorage.removeItem(KEY);
    } catch {}
    setState({ folders: [], jokes: [], ready: true });
  };

  const value = useMemo<Ctx>(
    () => ({ ...state, createFolder, deleteFolder, createJoke, deleteJoke, wipeAll }),
    [state]
  );

  return <JournalContext.Provider value={value}>{children}</JournalContext.Provider>;
}

export function useJournal() {
  const v = useContext(JournalContext);
  if (!v) throw new Error('useJournal must be used within JournalProvider');
  return v;
}
