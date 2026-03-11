import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface OnboardingProps {
    onComplete: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
    const [step, setStep] = React.useState(0);

    const slides = [
        {
            title: '당신의 지혜를 묻습니다',
            description: '깊은 성찰의 대화로 내 안의 이야기를\n새롭게 발견해 보세요.',
            icon: 'lightbulb',
            bgGlow: 'bg-primary/20',
            accentGlow: 'bg-accent/10',
            mainGradient: 'from-primary/30 to-primary/60',
            floatingIcons: [
                { icon: 'chat', color: 'text-primary', pos: 'top-0 right-4', size: 'w-16 h-16', bg: 'bg-white/10' },
                { icon: 'auto_awesome', color: 'text-white/50', pos: 'bottom-8 left-0', size: 'w-12 h-12', bg: 'bg-white/5' },
            ]
        },
        {
            title: '소크라테스의 지혜를\n빌려드립니다',
            description: '날카로운 질문과 따뜻한 성찰로\n당신 생각의 지평을 넓혀드립니다.',
            icon: 'psychology',
            bgGlow: 'bg-accent/20',
            accentGlow: 'bg-primary/10',
            mainGradient: 'from-accent/30 to-accent/60',
            floatingIcons: [
                { icon: 'balance', color: 'text-accent', pos: 'top-4 left-4', size: 'w-14 h-14', bg: 'bg-white/10' },
                { icon: 'edit_note', color: 'text-white/50', pos: 'bottom-12 right-0', size: 'w-16 h-16', bg: 'bg-white/5' },
            ]
        },
        {
            title: '대화 속에서 당신을 발견합니다',
            description: '감정 패턴과 성장 지표를\n아름다운 인사이트 리포트로 확인하세요.',
            icon: 'menu_book',
            bgGlow: 'bg-primary/15',
            accentGlow: 'bg-accent/20',
            mainGradient: 'from-primary/40 to-accent/40',
            floatingIcons: [
                { icon: 'insights', color: 'text-accent', pos: 'top-0 left-8', size: 'w-14 h-14', bg: 'bg-white/10' },
                { icon: 'star', color: 'text-white/40', pos: 'bottom-4 right-12', size: 'w-12 h-12', bg: 'bg-white/5' },
            ]
        }
    ];

    const nextStep = () => {
        if (step < slides.length - 1) {
            setStep(step + 1);
        } else {
            onComplete();
        }
    };

    const prevStep = () => {
        if (step > 0) setStep(step - 1);
    };

    const current = slides[step];

    return (
        <div className="flex h-screen w-full flex-col items-center justify-between bg-background-dark overflow-hidden text-slate-100">
            <header className="w-full flex items-center justify-between p-6 z-10 shrink-0">
                <button onClick={prevStep} className={`flex items-center text-slate-400 ${step === 0 ? 'opacity-0 pointer-events-none' : ''}`}>
                    <span className="material-symbols-outlined">arrow_back_ios</span>
                </button>
                <h1 className="font-display font-bold text-lg tracking-tight text-slate-200">Socratic Gym</h1>
                <div className="w-6" />
            </header>

            <main className="relative flex-1 w-full max-w-md flex flex-col items-center justify-center px-6 overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.5 }}
                        className="w-full flex flex-col items-center"
                    >
                        {/* Background Glows */}
                        <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 ${current.bgGlow} rounded-full blur-[100px] pointer-events-none`} />
                        <div className={`absolute bottom-1/4 right-0 w-48 h-48 ${current.accentGlow} rounded-full blur-[80px] pointer-events-none`} />

                        {/* Illustration Area */}
                        <div className="relative w-full aspect-square flex items-center justify-center mb-12">
                            <div className="relative w-72 h-72 flex items-center justify-center">
                                <motion.div
                                    animate={{ scale: [1, 1.05, 1], rotate: [0, 2, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                    className={`w-48 h-48 bg-gradient-to-t ${current.mainGradient} rounded-full amber-glow flex items-center justify-center overflow-hidden shrink-0`}
                                >
                                    <span className="material-symbols-outlined text-white text-7xl opacity-80" style={{ fontVariationSettings: "'FILL' 1" }}>
                                        {current.icon}
                                    </span>
                                </motion.div>

                                {current.floatingIcons.map((fi, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                                        className={`absolute ${fi.pos} ${fi.size} ${fi.bg} backdrop-blur-md rounded-full border border-white/20 flex items-center justify-center`}
                                    >
                                        <span className={`material-symbols-outlined ${fi.color} text-xl`}>{fi.icon}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Content Card */}
                        <div className="glass-card rounded-xl p-8 w-full text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
                            <h2 className="font-serif text-[22px] font-bold leading-tight mb-4 text-white whitespace-pre-line">
                                {current.title}
                            </h2>
                            <p className="text-[18px] font-light text-slate-300 leading-relaxed whitespace-pre-line">
                                {current.description}
                            </p>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </main>

            <footer className="w-full max-w-md p-8 flex flex-col items-center gap-8 shrink-0">
                <div className="flex gap-2.5">
                    {slides.map((_, i) => (
                        <div
                            key={i}
                            className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? 'w-6 bg-primary' : 'w-1.5 bg-slate-700'}`}
                        />
                    ))}
                </div>
                <button
                    onClick={nextStep}
                    className="w-full bg-gradient-to-r from-accent-gold to-primary hover:opacity-90 active:scale-[0.98] transition-all text-background-dark font-bold text-lg py-4 rounded-full shadow-lg amber-glow"
                >
                    {step === slides.length - 1 ? '시작하기' : '다음'}
                </button>
                <div className="h-2" />
            </footer>
        </div>
    );
};
