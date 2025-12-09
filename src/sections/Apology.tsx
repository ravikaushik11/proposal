import React, { useState } from 'react';
import { motion } from 'framer-motion';

const messages = [
    "I’m really, truly sorry for hurting you, Spriha.",
    "You mean so much more to me than my mistakes.",
    "I never want to be the reason behind your tears.",
    "You are not just 'someone' to me, you are my person.",
    "I’m learning, growing, and changing for us.",
    "Your happiness matters to me more than my ego.",
    "I love you more than I can put into words.",
    "Please don’t let this fight define us.",
    "I am here, I am staying, and I am trying.",
    "You’re the best thing that ever happened to me."
];

export const Apology: React.FC = () => {
    const [forgiven, setForgiven] = useState(false);

    return (
        <section className="py-20 px-4 max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-rose-800 mb-12 font-serif">From My Heart</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {messages.map((msg, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white/40 backdrop-blur-sm p-6 rounded-xl border border-white/50 shadow-sm hover:bg-white/60 transition-colors"
                    >
                        <p className="text-lg text-slate-800 font-medium">{msg}</p>
                    </motion.div>
                ))}
            </div>

            <div className="flex justify-center">
                {!forgiven ? (
                    <motion.button
                        onClick={() => setForgiven(true)}
                        whileHover={{ x: [0, -5, 5, -5, 5, 0] }}
                        className="px-8 py-3 bg-white text-rose-600 border-2 border-rose-200 rounded-full font-bold shadow-sm hover:border-rose-400 hover:shadow-md transition-all"
                    >
                        Forgive Me? 🥺
                    </motion.button>
                ) : (
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        className="px-8 py-3 bg-green-100 text-green-700 rounded-full font-bold border border-green-200 shadow-inner"
                    >
                        Thank you for loving me! ❤️
                    </motion.div>
                )}
            </div>
        </section>
    );
};
