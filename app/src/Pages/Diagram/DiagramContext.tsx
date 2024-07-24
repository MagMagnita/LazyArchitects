import React, { createContext, useRef, useContext, ReactNode } from 'react';

interface DiagramProviderProps {
  children: ReactNode;
}

const DiagramContext = createContext<React.RefObject<HTMLDivElement> | null>(
  null
);

export const DiagramProvider: React.FC<DiagramProviderProps> = ({
  children,
}) => {
  const diagramRef = useRef<HTMLDivElement>(null);
  return (
    <DiagramContext.Provider value={diagramRef}>
      {children}
    </DiagramContext.Provider>
  );
};

export const useDiagram = () => {
  return useContext(DiagramContext);
};
