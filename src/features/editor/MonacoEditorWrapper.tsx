import React, { useEffect, useRef } from 'react';
import * as monaco from 'monaco-editor';
import { useProject } from '../../context/ProjectContext';

interface MonacoEditorProps {
  initialValue?: string;
  language?: string;
  onChange?: (value: string) => void;
}

const MonacoEditorWrapper: React.FC<MonacoEditorProps> = ({
  initialValue: _initialValue = '// Initialize Antigravity System...',
  language = 'typescript',
  onChange: _onChange,
}) => {
  const { code, setCode, isAgentWriting } = useProject();
  const containerRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

  // Update editor when code from context changes (e.g. from agent)
  useEffect(() => {
    if (editorRef.current && isAgentWriting) {
      const position = editorRef.current.getPosition();
      editorRef.current.setValue(code);
      if (position) editorRef.current.setPosition(position);
    }
  }, [code, isAgentWriting]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Define the custom "Antigravity" theme
    monaco.editor.defineTheme('antigravity-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6272a4', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'ff79c6' },
        { token: 'identifier', foreground: '8be9fd' },
        { token: 'string', foreground: 'f1fa8c' },
        { token: 'number', foreground: 'bd93f9' },
      ],
      colors: {
        'editor.background': '#05050a00', // Transparent for glass effect
        'editor.lineHighlightBackground': '#ffffff05',
        'editorCursor.foreground': '#00f3ff',
        'editor.selectionBackground': '#bd00ff40',
        'editorLineNumber.foreground': '#6272a4',
      },
    });

    editorRef.current = monaco.editor.create(containerRef.current, {
      value: code,
      language: language,
      theme: 'antigravity-dark',
      fontFamily: 'JetBrains Mono',
      fontSize: 14,
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      automaticLayout: true,
      smoothScrolling: true,
      cursorBlinking: 'smooth',
      padding: { top: 20, bottom: 20 },
    });

    const subscription = editorRef.current.onDidChangeModelContent(() => {
      if (!isAgentWriting) {
        const newValue = editorRef.current?.getValue() || '';
        setCode(newValue);
      }
    });

    return () => {
      subscription.dispose();
      editorRef.current?.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden glass-panel">
      {/* Decorative Glow Header */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />
      
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
};

export default MonacoEditorWrapper;
