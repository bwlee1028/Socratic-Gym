import React from 'react';
import { motion } from 'framer-motion';

interface HomeProps {
    onStartChat?: () => void;
    onOpenInsight?: () => void;
}

export const Home: React.FC<HomeProps> = ({ onStartChat, onOpenInsight }) => {
    return (
        <div className="flex h-screen w-full flex-col bg-background-dark text-slate-100 overflow-hidden font-sans">
            {/* Top Bar */}
            <header className="w-full flex items-center justify-between p-6 z-10 shrink-0">
                <h1 className="font-display font-bold text-xl tracking-tight text-accent-gold">Socratic Gym</h1>
                <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <span className="material-symbols-outlined text-creamy-gold text-2xl">person</span>
                </div>
            </header>

            <main className="flex-1 w-full max-w-md mx-auto flex flex-col px-6 pb-24 overflow-y-auto custom-scrollbar">
                {/* Welcome Section */}
                <section className="mt-4 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="relative"
                    >
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent-gold/10 rounded-full blur-[60px] pointer-events-none" />
                        <h2 className="font-display text-3xl font-bold text-creamy-gold leading-tight mb-2 text-center">
                            지혜로운 하루 되세요,
                        </h2>
                        <p className="text-slate-400 font-light text-center">오늘도 내면의 목소리에 귀 기울여보세요.</p>
                    </motion.div>
                </section>

                {/* Today's Thinking Workout (Main Card) */}
                <section className="mb-10">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-4 ml-1">Today's Thinking Workout</h3>
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="glass-card relative overflow-hidden rounded-3xl p-8 border border-white/10"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[40px] -mr-16 -mt-16" />
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <span className="material-symbols-outlined text-accent-gold mb-4 text-5xl">psychology</span>
                            <h4 className="font-serif text-2xl font-bold text-white leading-snug mb-6">
                                지금 내 마음은 무엇을<br />말하고 있을까요?
                            </h4>
                            <button onClick={onStartChat} className="w-full py-4 bg-gradient-to-r from-accent-gold to-primary rounded-full text-background-dark font-bold text-lg amber-glow transition-transform active:scale-95">
                                대화 시작하기
                            </button>
                        </div>
                    </motion.div>
                </section>

                {/* Insight Progress Section */}
                <section className="mb-10">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-4 ml-1">Insight Progress</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="glass-card p-5 rounded-2xl border border-white/5 flex flex-col items-center justify-center text-center">
                            <div className="relative w-16 h-16 mb-2">
                                <svg className="w-full h-full" viewBox="0 0 36 36">
                                    <path
                                        className="stroke-slate-800"
                                        strokeWidth="3"
                                        fill="none"
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    />
                                    <path
                                        className="stroke-primary"
                                        strokeWidth="3"
                                        strokeDasharray="75, 100"
                                        strokeLinecap="round"
                                        fill="none"
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-primary">75%</div>
                            </div>
                            <span className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">성찰의 깊이</span>
                            <span className="text-sm font-bold text-slate-200">심화 단계</span>
                        </div>
                        <div className="glass-card p-5 rounded-2xl border border-white/5 flex flex-col items-center justify-center text-center">
                            <div className="w-16 h-16 flex items-center justify-center mb-2">
                                <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
                            </div>
                            <span className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">연속 대화</span>
                            <span className="text-sm font-bold text-slate-200">7일째</span>
                        </div>
                    </div>
                </section>

                {/* Quote Section */}
                <section className="mb-8 px-4 text-center">
                    <div className="w-12 h-px bg-accent-gold/30 mx-auto mb-6" />
                    <p className="font-serif font-bold text-white text-lg leading-relaxed mb-1">
                        성찰하지 않는 삶은 살 가치가 없다
                    </p>
                    <p className="font-serif font-bold text-white text-sm leading-relaxed mb-3">
                        The unexamined life is not worth living
                    </p>
                    <p className="font-serif font-bold text-white text-xs uppercase tracking-widest">- 소크라테스 -</p>
                </section>
            </main>

            {/* Bottom Navigation */}
            <footer className="fixed bottom-0 left-0 right-0 bg-background-dark/80 backdrop-blur-xl border-t border-white/5 px-6 py-4 flex items-center justify-between z-20">
                <NavLink icon="home" label="홈" active />
                <NavLink icon="chat_bubble" label="대화하기" onClick={onStartChat} />
                <NavLink icon="insights" label="인사이트" onClick={onOpenInsight} />
                <NavLink icon="settings" label="설정" />
            </footer>
        </div>
    );
};

const NavLink: React.FC<{ icon: string, label: string, active?: boolean, onClick?: () => void }> = ({ icon, label, active, onClick }) => (
    <button onClick={onClick} className={`flex flex-col items-center gap-1 ${active ? 'text-accent-gold' : 'text-slate-500'}`}>
        <span className="material-symbols-outlined text-2xl" style={active ? { fontVariationSettings: "'FILL' 1" } : {}}>{icon}</span>
        <span className="text-[10px] font-bold">{label}</span>
    </button>
);
