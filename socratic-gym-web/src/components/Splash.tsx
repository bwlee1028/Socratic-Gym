import React from 'react';
import { motion } from 'framer-motion';

export const Splash: React.FC = () => {
    return (
        <div className="relative flex h-screen w-full flex-col items-center justify-center bg-background-dark overflow-hidden bg-gradient-mesh">
            {/* Background Particles */}
            <div className="absolute inset-0 pointer-events-none">
                {[
                    { top: '25%', left: '25%', bg: 'bg-accent-gold/40', blur: 'blur-[1px]', size: 'w-1 h-1' },
                    { top: '33%', right: '20%', bg: 'bg-primary/30', blur: 'blur-[2px]', size: 'w-2 h-2' },
                    { bottom: '25%', left: '33%', bg: 'bg-accent-gold/20', blur: 'blur-[1px]', size: 'w-1.5 h-1.5' },
                    { top: '66%', right: '25%', bg: 'bg-primary/40', blur: 'blur-[1px]', size: 'w-1 h-1' },
                    { bottom: '33%', right: '33%', bg: 'bg-accent-gold/30', blur: 'blur-[3px]', size: 'w-2 h-2' },
                ].map((particle, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: i * 0.2 }}
                        className={`absolute ${particle.size} ${particle.bg} rounded-full ${particle.blur}`}
                        style={{ top: particle.top, left: particle.left, right: particle.right, bottom: particle.bottom }}
                    />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="z-10 flex flex-col items-center px-8 w-full max-w-md"
            >
                <div className="relative mb-14 flex items-center justify-center">
                    <div className="absolute w-56 h-56 bg-primary/10 rounded-full blur-3xl"></div>
                    <div className="relative w-32 h-32 flex items-center justify-center">
                        <div className="absolute inset-0 border-[2px] border-accent-gold/30 rounded-full rotate-45 scale-x-[1.6]"></div>
                        <div className="absolute inset-0 border-[2px] border-primary/30 rounded-full -rotate-45 scale-x-[1.6]"></div>
                        <span className="material-symbols-outlined text-accent-gold text-7xl font-light opacity-90 gold-glow">
                            all_inclusive
                        </span>
                    </div>
                </div>

                <div className="text-center space-y-5">
                    <h1 className="text-creamy-gold text-5xl font-semibold tracking-tight gold-glow serif-rounded">
                        Socratic Gym
                    </h1>
                    <div className="flex flex-col items-center gap-3">
                        <div className="h-px w-8 bg-accent-gold/40"></div>
                        <h2 className="text-slate-300/90 text-lg font-normal tracking-[0.15em]">
                            지혜의 거울 <span className="mx-1 opacity-40">·</span> Wisdom Mirror
                        </h2>
                    </div>
                </div>

                <div className="mt-28 w-full px-12">
                    <div className="flex flex-col gap-5 items-center">
                        <p className="text-slate-400/80 text-sm font-light italic tracking-wide">귀하의 지혜를 깨우는 중...</p>
                        <div className="w-full h-[1.5px] bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ x: '-100%' }}
                                animate={{ x: '100%' }}
                                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                className="h-full bg-gradient-to-r from-transparent via-accent-gold/50 to-transparent w-1/2 rounded-full"
                            />
                        </div>
                    </div>
                </div>
            </motion.div>

            <div className="absolute bottom-12 text-slate-500 text-[10px] font-light tracking-[0.2em] opacity-40">
                © 2024 SOCRATIC GYM. ALL RIGHTS RESERVED.
            </div>
        </div>
    );
};
