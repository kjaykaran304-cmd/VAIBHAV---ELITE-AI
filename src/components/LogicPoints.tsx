import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

interface LogicPointsProps {
  content: string;
}

export function LogicPoints({ content }: LogicPointsProps) {
  return (
    <div className="prose prose-base md:prose-lg prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-zinc-800">
      <style>{`
        .katex-display {
          overflow-x: auto;
          overflow-y: hidden;
          padding: 0.5rem 0;
        }
      `}</style>
      <ReactMarkdown
        remarkPlugins={[remarkMath, remarkGfm]}
        rehypePlugins={[rehypeKatex]}
        components={{
          h1: ({node, ...props}) => <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-100 mb-3 mt-6" {...props} />,
          h2: ({node, ...props}) => <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-200 mt-6 mb-3" {...props} />,
          h3: ({node, ...props}) => <h3 className="text-lg md:text-xl font-medium tracking-tight text-zinc-300 mt-5 mb-2" {...props} />,
          p: ({node, ...props}) => <p className="text-zinc-300 mb-4 text-base md:text-lg" {...props} />,
          ul: ({node, ...props}) => <ul className="list-disc list-inside text-zinc-300 mb-4 space-y-2 text-base md:text-lg" {...props} />,
          ol: ({node, ...props}) => <ol className="list-decimal list-inside text-zinc-300 mb-4 space-y-2 text-base md:text-lg" {...props} />,
          li: ({node, ...props}) => <li className="text-zinc-300" {...props} />,
          strong: ({node, ...props}) => <strong className="font-bold text-zinc-100" {...props} />,
          blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-indigo-500 pl-4 italic text-zinc-400 my-6 bg-white/5 py-2 rounded-r-lg" {...props} />,
          code: ({node, className, children, ...props}) => {
            const match = /language-(\w+)/.exec(className || '');
            return !match ? (
              <code className="bg-zinc-800 px-2 py-0.5 rounded text-indigo-300 font-mono text-sm" {...props}>
                {children}
              </code>
            ) : (
              <pre className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 overflow-x-auto my-6 shadow-2xl">
                <code className={className} {...props}>
                  {children}
                </code>
              </pre>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
