import React from 'react';
import { motion } from 'framer-motion';

interface ProposalProps {
    onPropose: () => void;
}

export const Proposal: React.FC<ProposalProps> = ({ onPropose }) => {
    return (
        <section className="py-24 px-4 text-center">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-xl mx-auto bg-white/30 backdrop-blur-lg p-10 rounded-3xl shadow-xl border border-white/60"
            >
                <h2 className="text-3xl md:text-5xl font-bold text-rose-600 mb-6 font-serif">
                    Will You Be Mine?
                </h2>
                <p className="text-lg text-slate-700 mb-10 leading-relaxed">
                    Every day with you is a gift. I want to spend the rest of my life making you happy.
                    Let's continue this beautiful journey together.
                </p>

                <motion.button
                    onClick={onPropose}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-full text-xl font-bold shadow-lg hover:shadow-rose-300/50 transition-all"
                >
                    <span>I love you too</span>
                    <span className="text-2xl">💍</span>
                    <motion.div
                        className="absolute -inset-1 rounded-full opacity-30 bg-rose-400 blur-sm group-hover:opacity-50 transition-opacity"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </motion.button>
            </motion.div>
        </section>
    );
};
