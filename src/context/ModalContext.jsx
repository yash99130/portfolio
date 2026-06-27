import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [bookOpen, setBookOpen] = useState(false);
  const [talkOpen, setTalkOpen] = useState(false);

  const openBookModal = useCallback(() => {
    setTalkOpen(false);
    setBookOpen(true);
  }, []);

  const closeBookModal = useCallback(() => setBookOpen(false), []);

  const openTalkModal = useCallback(() => {
    setBookOpen(false);
    setTalkOpen(true);
  }, []);

  const closeTalkModal = useCallback(() => setTalkOpen(false), []);

  const value = useMemo(
    () => ({
      bookOpen,
      talkOpen,
      openBookModal,
      closeBookModal,
      openTalkModal,
      closeTalkModal,
    }),
    [bookOpen, talkOpen, openBookModal, closeBookModal, openTalkModal, closeTalkModal],
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) throw new Error('useModal must be used within ModalProvider');
  return context;
}
