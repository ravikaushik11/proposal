import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const Intro: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setShowButton(true), 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col items-center justify-center p-4 text-center z-10 relative"
        >
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-pink-600 mb-6 drop-shadow-sm">
                    Hi Spriha...
                </h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="text-xl md:text-2xl text-rose-800 font-medium font-serif italic"
                >
                    I made this just for you 💗
                </motion.p>
            </motion.div>

            {showButton && (
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={onComplete}
                    className="mt-12 px-8 py-3 bg-white/30 backdrop-blur-sm border border-white/50 rounded-full text-rose-700 shadow-lg hover:bg-white/50 transition-all font-medium"
                >
                    Open My Heart
                </motion.button>
            )}
        </motion.section>
    );
};
