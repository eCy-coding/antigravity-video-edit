import React, { createContext, useContext, useState } from 'react';
import type { AppView } from '../types/app';

interface ProjectContextType {
  code: string;
  setCode: (code: string) => void;
  fileName: string;
  setFileName: (name: string) => void;
  isAgentWriting: boolean;
  setIsAgentWriting: (status: boolean) => void;
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [code, setCode] = useState('// Initialized Antigravity OS v1.0\n\nexport const system = () => {\n  console.log("Perfection initialized.");\n};');
  const [fileName, setFileName] = useState('Main.tsx');
  const [isAgentWriting, setIsAgentWriting] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>('editor');

  return (
    <ProjectContext.Provider value={{
      code, setCode,
      fileName, setFileName,
      isAgentWriting, setIsAgentWriting,
      currentView, setCurrentView
    }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) throw new Error('useProject must be used within ProjectProvider');
  return context;
};
