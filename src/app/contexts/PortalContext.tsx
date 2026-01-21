import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type PortalType = 'customer' | 'entrepreneur' | null;

interface PortalContextType {
  portalType: PortalType;
  setPortalType: (type: PortalType) => void;
  isEntrepreneur: boolean;
  isCustomer: boolean;
}

const PortalContext = createContext<PortalContextType | undefined>(undefined);

export function PortalProvider({ children }: { children: ReactNode }) {
  const [portalType, setPortalType] = useState<PortalType>(() => {
    const stored = localStorage.getItem('portalType');
    return stored as PortalType;
  });

  const isEntrepreneur = portalType === 'entrepreneur';
  const isCustomer = portalType === 'customer';

  const handleSetPortalType = (type: PortalType) => {
    setPortalType(type);
    if (type) {
      localStorage.setItem('portalType', type);
    } else {
      localStorage.removeItem('portalType');
    }
  };

  return (
    <PortalContext.Provider value={{
      portalType,
      setPortalType: handleSetPortalType,
      isEntrepreneur,
      isCustomer
    }}>
      {children}
    </PortalContext.Provider>
  );
}

export const usePortal = () => {
  const context = useContext(PortalContext);
  if (!context) {
    throw new Error('usePortal must be used within PortalProvider');
  }
  return context;
};

export default PortalContext;
