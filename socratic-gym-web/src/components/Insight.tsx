import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface InsightProps {
    onBack: () => void;
}

// ── Dummy Data ──
const EMOTION_JOURNEY = [
    { emoji: '😰', label: '불안', time: '14:30', color: '#ef4444' },
    { emoji: '🤔', label: '고민', time: '14:38', color: '#f59e0b' },
    { emoji: '💡', label: '깨달음', time: '14:45', color: '#705dac' },
    { emoji: '😌', label: '평온', time: '14:52', color: '#22c55e' },
];

const KEY_DISCOVERIES = [
    {
        icon: '💡',
        text: '건강 걱정의 이면에는 "가족에게 짐이 되고 싶지 않다"는 마음이 있었습니다.',
        tag: '심층 발견',
    },
    {
        icon: '🌱',
        text: '은퇴를 "끝"이 아닌 "새로운 시작"으로 재정의하는 시도가 있었습니다.',
        tag: '관점 전환',
    },
    {
        icon: '🔗',
        text: '과거의 직장 경험이 앞으로의 봉사 활동과 연결될 수 있다는 가능성을 발견했습니다.',
        tag: '연결 고리',
    },
];

const WEEKLY_ACTIVITY = [
    { day: '월', active: true },
    { day: '화', active: true },
    { day: '수', active: false },
    { day: '목', active: true },
    { day: '금', active: true },
    { day: '토', active: true },
    { day: '일', active: false },
];

const SUGGESTED_TOPICS = ['#자아실현', '#시간의의미', '#용서와화해', '#감사의힘'];

export const Insight: React.FC<InsightProps> = ({ onBack }) => {
    const [period, setPeriod] = useState<'week' | 'month'>('week');
    const score = 78;
    const activeDays = WEEKLY_ACTIVITY.filter((d) => d.active).length;

    return (
        <div className="flex h-screen w-full flex-col bg-background-dark overflow-hidden">
            {/* Ambient glows */}
            <div className="absolute top-20 right-0 w-60 h-60 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-40 left-0 w-48 h-48 bg-accent-gold/8 rounded-full blur-[80px] pointer-events-none" />

            {/* Header */}
            <header className="w-full shrink-0 z-10 p-5 flex items-center justify-between border-b border-white/5">
                <button onClick={onBack} className="text-slate-400 hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-2xl">arrow_back_ios</span>
                </button>
                <h1 className="font-display text-lg font-bold text-white">나의 인사이트</h1>
                {/* Period Toggle */}
                <div className="flex bg-white/5 rounded-full p-0.5 text-[11px] font-bold">
                    <button
                        onClick={() => setPeriod('week')}
                        className={`px-3 py-1.5 rounded-full transition-all ${period === 'week' ? 'bg-primary text-white' : 'text-slate-500'
                            }`}
                    >
                        이번 주
                    </button>
                    <button
                        onClick={() => setPeriod('month')}
                        className={`px-3 py-1.5 rounded-full transition-all ${period === 'month' ? 'bg-primary text-white' : 'text-slate-500'
                            }`}
                    >
                        이번 달
                    </button>
                </div>
            </header>

            {/* Scrollable Content */}
            <main className="flex-1 overflow-y-auto px-5 pb-10 custom-scrollbar">
                {/* ─── Score Card ─── */}
                <section className="mt-6 mb-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card rounded-3xl p-8 border border-white/10 flex flex-col items-center relative overflow-hidden"
                    >
                        <div className="absolute -top-16 -right-16 w-40 h-40 bg-accent-gold/15 rounded-full blur-[50px]" />
                        {/* Circular Progress */}
                        <div className="relative w-40 h-40 mb-4">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                                <circle cx="60" cy="60" r="52" fill="none" stroke="#1e1b2e" strokeWidth="8" />
                                <motion.circle
                                    cx="60"
                                    cy="60"
                                    r="52"
                                    fill="none"
                                    stroke="url(#scoreGradient)"
                                    strokeWidth="8"
                                    strokeLinecap="round"
                                    strokeDasharray={`${(score / 100) * 327} 327`}
                                    initial={{ strokeDasharray: '0 327' }}
                                    animate={{ strokeDasharray: `${(score / 100) * 327} 327` }}
                                    transition={{ duration: 1.5, ease: 'easeOut' }}
                                />
                                <defs>
                                    <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#D4AF37" />
                                        <stop offset="100%" stopColor="#705dac" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <motion.span
                                    className="text-4xl font-bold text-white font-display"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    {score}
                                </motion.span>
                                <span className="text-[10px] text-slate-500 uppercase tracking-widest">점</span>
                            </div>
                        </div>
                        <h3 className="text-lg font-bold text-white mb-1">사고의 유연성</h3>
                        <p className="text-sm text-green-400 flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">trending_up</span>
                            지난주 대비 +12점
                        </p>
                    </motion.div>
                </section>

                {/* ─── Emotion Journey ─── */}
                <section className="mb-8">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-5 ml-1">
                        오늘의 감정 여정
                    </h3>
                    <div className="glass-card rounded-2xl p-6 border border-white/5">
                        <div className="flex items-center justify-between relative">
                            {/* Connection Line */}
                            <div className="absolute top-5 left-8 right-8 h-0.5 bg-gradient-to-r from-red-500/30 via-amber-500/30 via-primary/30 to-green-500/30 rounded-full" />

                            {EMOTION_JOURNEY.map((emotion, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 + i * 0.15 }}
                                    className="flex flex-col items-center z-10"
                                >
                                    <div
                                        className="w-10 h-10 rounded-full flex items-center justify-center text-xl mb-2"
                                        style={{
                                            background: `${emotion.color}15`,
                                            boxShadow: `0 0 20px ${emotion.color}20`,
                                            border: `1px solid ${emotion.color}30`,
                                        }}
                                    >
                                        {emotion.emoji}
                                    </div>
                                    <span className="text-xs font-bold text-slate-300">{emotion.label}</span>
                                    <span className="text-[10px] text-slate-600 mt-0.5">{emotion.time}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── Key Discoveries ─── */}
                <section className="mb-8">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-4 ml-1">
                        핵심 발견
                    </h3>
                    <div className="space-y-3">
                        {KEY_DISCOVERIES.map((discovery, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.1 }}
                                className="glass-card rounded-2xl p-5 border border-white/5 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full blur-[30px] -mr-10 -mt-10" />
                                <div className="flex gap-4 items-start relative z-10">
                                    <span className="text-2xl mt-0.5">{discovery.icon}</span>
                                    <div className="flex-1">
                                        <span className="text-[10px] text-primary font-bold uppercase tracking-wider">{discovery.tag}</span>
                                        <p className="text-sm text-slate-300 leading-relaxed mt-1">{discovery.text}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* ─── Weekly Activity Heatmap ─── */}
                <section className="mb-8">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-4 ml-1">
                        주간 활동
                    </h3>
                    <div className="glass-card rounded-2xl p-6 border border-white/5">
                        <div className="flex items-center justify-between mb-4">
                            {WEEKLY_ACTIVITY.map((day, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.1 + i * 0.05, type: 'spring' }}
                                    className="flex flex-col items-center gap-2"
                                >
                                    <div
                                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all ${day.active
                                                ? 'bg-gradient-to-br from-accent-gold/30 to-primary/30 text-accent-gold border border-accent-gold/20'
                                                : 'bg-white/5 text-slate-600 border border-white/5'
                                            }`}
                                        style={day.active ? { boxShadow: '0 0 15px rgba(212, 175, 55, 0.15)' } : {}}
                                    >
                                        {day.active && (
                                            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                                                check
                                            </span>
                                        )}
                                    </div>
                                    <span className="text-[10px] text-slate-500 font-bold">{day.day}</span>
                                </motion.div>
                            ))}
                        </div>
                        <div className="text-center">
                            <p className="text-sm text-slate-400">
                                이번 주 <span className="text-accent-gold font-bold">{activeDays}일</span> 대화 완료
                            </p>
                        </div>
                    </div>
                </section>

                {/* ─── Suggested Topics ─── */}
                <section className="mb-10">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-4 ml-1">
                        다음에 탐구해볼 주제
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {SUGGESTED_TOPICS.map((topic, i) => (
                            <motion.button
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                className="px-4 py-2.5 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary hover:bg-primary/20 transition-colors"
                            >
                                {topic}
                            </motion.button>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};
