import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { agents } from '../../data/agentDefinitions';
import type { FeedMessage } from '../../types';

interface Props {
  messages: FeedMessage[];
}

export function CommunicationFeed({ messages }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages.length]);

  const getAgentColor = (agentId: string) => {
    const agent = agents.find(a => a.id === agentId);
    return agent?.color ?? '#64748B';
  };

  const getAgentName = (agentId: string) => {
    const agent = agents.find(a => a.id === agentId);
    return agent?.name ?? agentId;
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-bg-tertiary/30 flex items-center gap-2">
        <MessageSquare className="w-4 h-4 text-tech-cyan" />
        <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wider">Communication Feed</h3>
        <span className="ml-auto text-[10px] text-text-muted bg-bg-tertiary/50 px-2 py-0.5 rounded-full">
          {messages.length} msgs
        </span>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-2">
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 10, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              transition={{ duration: 0.3 }}
              className="bg-bg-primary/50 border border-bg-tertiary/30 rounded-lg p-2.5"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getAgentColor(msg.agentId) }} />
                <span className="text-[10px] font-semibold" style={{ color: getAgentColor(msg.agentId) }}>
                  {getAgentName(msg.agentId)}
                </span>
                <span className="text-[9px] text-text-muted ml-auto">
                  {(msg.timestamp / 1000).toFixed(1)}s
                </span>
              </div>
              <p className="text-xs text-text-secondary font-mono leading-relaxed">{msg.text}</p>
            </motion.div>
          ))}
        </AnimatePresence>

        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full text-text-muted text-xs">
            Esperando comunicación entre agentes...
          </div>
        )}
      </div>
    </div>
  );
}
