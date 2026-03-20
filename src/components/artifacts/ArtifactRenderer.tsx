import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Layers, Monitor, Code as CodeIcon, Clipboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ArtifactRendererProps {
  content: string;
  className?: string;
  active?: boolean;
}

const ArtifactRenderer: React.FC<ArtifactRendererProps> = ({ content, className = "", active = true }) => {
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');

  if (!active) return null;

  return (
    <div className={`w-full h-full flex flex-col bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl ${className}`}>
      
      {/* Utility Bar */}
      <div className="h-10 px-4 flex items-center justify-between border-b border-white/10 bg-black/20">
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
          <Layers size={14} />
          <span>ARTIFACT_RENDERER_V1</span>
        </div>
        
        <div className="flex gap-1 bg-black/40 rounded-lg p-0.5">
          <button 
            onClick={() => setViewMode('preview')}
            className={`p-1.5 rounded-md transition-all ${viewMode === 'preview' ? 'bg-cyan-500/20 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]' : 'text-white/40 hover:text-white/80'}`}
            title="Preview"
          >
            <Monitor size={14} />
          </button>
          <button 
             onClick={() => setViewMode('code')}
             className={`p-1.5 rounded-md transition-all ${viewMode === 'code' ? 'bg-violet-500/20 text-violet-400 shadow-[0_0_10px_rgba(139,92,246,0.2)]' : 'text-white/40 hover:text-white/80'}`}
             title="Source"
          >
            <CodeIcon size={14} />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 scrollbar-hide relative">
        <AnimatePresence mode='wait'>
          {viewMode === 'preview' ? (
            <motion.div 
               key="preview"
               initial={{ opacity: 0, scale: 0.98 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.2 }}
               className="prose prose-invert max-w-none prose-p:text-gray-300 prose-headings:text-white/90 prose-strong:text-cyan-300 prose-a:text-violet-400"
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw]}
                components={{
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  code({inline, className, children, ...props}: any) {
                    const match = /language-(\w+)/.exec(className || '')
                    return !inline && match ? (
                      <div className="relative group rounded-lg overflow-hidden border border-white/10 my-4 shadow-lg">
                         <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                            <button className="p-1.5 bg-black/60 rounded flex items-center justify-center text-white/50 hover:text-white transition-colors">
                               <Clipboard size={14} />
                            </button>
                         </div>
                        <SyntaxHighlighter
                          {...props}
                          style={atomDark}
                          language={match[1]}
                          PreTag="div"
                          customStyle={{ margin: 0, background: 'rgba(0,0,0,0.5)', padding: '1.5rem' }}
                        >
                          {String(children).replace(/\n$/, '')}
                        </SyntaxHighlighter>
                      </div>
                    ) : (
                      <code {...props} className="bg-white/10 px-1.5 py-0.5 rounded text-violet-300 font-mono text-sm">
                        {children}
                      </code>
                    )
                  },
                  // Custom Glass Components Mappings
                  blockquote: ({children}) => (
                    <div className="border-l-4 border-cyan-500/50 pl-4 py-2 bg-gradient-to-r from-cyan-500/10 to-transparent italic my-4 rounded-r-lg">
                      {children}
                    </div>
                  ),
                  table: ({children}) => (
                    <div className="overflow-x-auto my-6 rounded-lg border border-white/10">
                        <table className="w-full text-left border-collapse">
                            {children}
                        </table>
                    </div>
                  ),
                  th: ({children}) => (
                     <th className="bg-black/40 p-3 text-cyan-400/80 font-mono text-sm uppercase tracking-wider border-b border-white/10">{children}</th>
                  ),
                  td: ({children}) => (
                     <td className="p-3 border-b border-white/5 text-gray-300 text-sm">{children}</td>
                  )
                }}
              >
                {content}
              </ReactMarkdown>
            </motion.div>
          ) : (
             <motion.div
                key="code"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full font-mono text-sm text-gray-400 bg-black/30 p-4 rounded-lg border border-white/5 shadow-inner"
             >
                 <pre className="whitespace-pre-wrap">{content}</pre>
             </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ArtifactRenderer;
