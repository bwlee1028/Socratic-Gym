import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatProps {
    topic?: string;
    onBack: () => void;
}

interface Message {
    id: number;
    sender: 'ai' | 'user';
    text: string;
    time: string;
}

const INITIAL_MESSAGES: Message[] = [
    {
        id: 1,
        sender: 'ai',
        text: '안녕하세요, 대표님. 오늘은 "은퇴 후의 삶"이라는 주제로 함께 생각해보겠습니다.\n\n먼저, 대표님께서 생각하시는 "은퇴"란 무엇인가요? 단순히 일을 그만두는 것일까요, 아니면 더 깊은 의미가 있을까요?',
        time: '오후 2:30',
    },
];

export const Chat: React.FC<ChatProps> = ({ topic = '나의 은퇴 후 삶의 의미', onBack }) => {
    const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [depth, setDepth] = useState(1);
    const scrollRef = useRef<HTMLDivElement>(null);

    const maxDepth = 5;
    const progressPercent = (depth / maxDepth) * 100;

    useEffect(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }, [messages, isTyping]);

    const generateAIResponse = (userMessage: string): string => {
        const responses = [
            `흥미로운 관점이시네요. "${userMessage.slice(0, 15)}..."라고 하셨는데, 그 생각의 근거는 무엇인가요? 혹시 그 반대의 가능성도 생각해보신 적이 있으신가요?`,
            `대표님, 그 말씀을 듣고 한 가지 더 여쭤보고 싶습니다.\n\n만약 지금 말씀하신 것이 사실이 아니라면, 대표님의 삶은 어떻게 달라질까요?`,
            `깊이 있는 통찰이십니다. 소크라테스라면 이렇게 물었을 것입니다:\n\n"정말로 그것이 두려움의 본질인가, 아니면 아직 발견되지 않은 가능성인가?"`,
            `대표님께서 말씀하신 부분이 매우 중요합니다.\n\n그렇다면, 그 걱정이 현실이 된다고 해도, 대표님이 여전히 지킬 수 있는 가치는 무엇이 있을까요?`,
            `잠시 다른 각도에서 바라볼까요?\n\n지금 대표님이 말씀하신 것을 가장 친한 벗이 했다면, 대표님은 어떤 조언을 해주시겠습니까?`,
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    };

    const handleSend = () => {
        if (!input.trim()) return;

        const now = new Date();
        const timeStr = now.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit', hour12: true });

        const userMsg: Message = {
            id: messages.length + 1,
            sender: 'user',
            text: input.trim(),
            time: timeStr,
        };

        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate AI thinking
        setTimeout(() => {
            const aiMsg: Message = {
                id: messages.length + 2,
                sender: 'ai',
                text: generateAIResponse(userMsg.text),
                time: new Date().toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit', hour12: true }),
            };
            setMessages((prev) => [...prev, aiMsg]);
            setIsTyping(false);
            // Increase depth every 2 exchanges
            if ((messages.length + 2) % 4 === 0 && depth < maxDepth) {
                setDepth((d) => d + 1);
            }
        }, 1500 + Math.random() * 1500);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="flex h-screen w-full flex-col bg-background-dark overflow-hidden">
            {/* Ambient glows */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-accent-gold/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Header */}
            <header className="relative z-10 w-full shrink-0 border-b border-white/5">
                <div className="flex items-center justify-between p-5">
                    <button onClick={onBack} className="text-slate-400 hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-2xl">arrow_back_ios</span>
                    </button>
                    <div className="text-center flex-1 px-4">
                        <h1 className="font-serif text-base font-bold text-white truncate">{topic}</h1>
                        <p className="text-[11px] text-primary/80 mt-0.5 tracking-wider">사고의 깊이 {depth}단계</p>
                    </div>
                    <div className="w-8" />
                </div>
                {/* Progress Bar */}
                <div className="w-full h-1 bg-slate-800/50">
                    <motion.div
                        className="h-full bg-gradient-to-r from-primary to-accent-gold rounded-r-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercent}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        style={{ boxShadow: '0 0 12px rgba(212, 175, 55, 0.4)' }}
                    />
                </div>
            </header>

            {/* Chat Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-6 space-y-6 custom-scrollbar">
                <AnimatePresence initial={false}>
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            {msg.sender === 'ai' && (
                                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center mr-3 mt-1 shrink-0">
                                    <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                                        auto_awesome
                                    </span>
                                </div>
                            )}
                            <div className={`max-w-[80%] flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                                <div
                                    className={`px-5 py-4 rounded-3xl text-[15px] leading-relaxed whitespace-pre-line ${msg.sender === 'ai'
                                            ? 'bg-primary/10 border border-primary/15 text-slate-200 rounded-tl-lg'
                                            : 'bg-accent-gold/10 border border-accent-gold/15 text-creamy-gold rounded-tr-lg'
                                        }`}
                                >
                                    {msg.text}
                                </div>
                                <span className="text-[10px] text-slate-600 mt-2 px-2">{msg.time}</span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* AI Typing Indicator */}
                {isTyping && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-3"
                    >
                        <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                                auto_awesome
                            </span>
                        </div>
                        <div className="bg-primary/10 border border-primary/15 rounded-3xl rounded-tl-lg px-5 py-4 flex items-center gap-2">
                            <motion.span
                                className="w-2 h-2 rounded-full bg-primary/60"
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                            />
                            <motion.span
                                className="w-2 h-2 rounded-full bg-primary/60"
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                            />
                            <motion.span
                                className="w-2 h-2 rounded-full bg-primary/60"
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                            />
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Input Area */}
            <footer className="relative z-10 w-full shrink-0 p-4 border-t border-white/5">
                <div className="flex items-end gap-3 max-w-2xl mx-auto">
                    <div className="flex-1 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 px-5 py-3 flex items-end">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="생각을 자유롭게 적어보세요..."
                            rows={1}
                            className="w-full bg-transparent text-slate-200 text-[15px] placeholder-slate-600 resize-none outline-none max-h-32 leading-relaxed"
                            style={{ minHeight: '24px' }}
                        />
                    </div>
                    <button
                        onClick={handleSend}
                        disabled={!input.trim()}
                        className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-all ${input.trim()
                                ? 'bg-gradient-to-r from-accent-gold to-primary text-background-dark amber-glow active:scale-90'
                                : 'bg-slate-800 text-slate-600'
                            }`}
                    >
                        <span className="material-symbols-outlined text-xl">arrow_upward</span>
                    </button>
                </div>
            </footer>
        </div>
    );
};
