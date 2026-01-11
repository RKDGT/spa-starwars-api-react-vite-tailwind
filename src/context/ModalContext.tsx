import { createContext, useContext, useState, useMemo, type ReactNode } from 'react';
import type { DetailType } from '../types/swapi';

interface ModalState {
  isOpen: boolean;
  type: DetailType;
  urls: string[];
  filmTitle: string;
}

interface ModalContextValue {
  modalState: ModalState;
  openModal: (type: DetailType, urls: string[], filmTitle: string) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
    type: 'character',
    urls: [],
    filmTitle: '',
  });

  const value = useMemo<ModalContextValue>(() => ({
    modalState,
    openModal: (type, urls, filmTitle) => {
      setModalState({ isOpen: true, type, urls, filmTitle });
    },
    closeModal: () => {
      setModalState(prev => ({ ...prev, isOpen: false }));
    },
  }), [modalState]);

  return (
    <ModalContext.Provider value={value}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within ModalProvider');
  }
  return context;
}
