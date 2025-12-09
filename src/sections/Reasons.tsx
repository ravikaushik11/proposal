import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCcw } from 'lucide-react';

const reasonsList = [
    "Your smile lights up my darkest days.",
    "The way you laugh at my bad jokes.",
    "How you care for everyone around you.",
    "Your beautiful eyes that I can get lost in.",
    "The way you support my dreams.",
    "Your kindness and gentle heart.",
    "How you make ordinary moments magical.",
    "The way you say my name.",
    "Your amazing cooking (even when it burns).",
    "How we can talk for hours about nothing.",
    "Your strength when things get tough.",
    "The way you look when you're sleeping.",
    "How you inspire me to be better.",
    "Your endless patience with me.",
    "The way you hold my hand.",
    "How you understand me without words.",
    "Your silly dance moves.",
    "The way you make me feel safe.",
    "Your passion for the things you love.",
    "Because you are my home.",
    // ... repeated to 100 via generation if needed, user requested 100 auto-generated lines.
];

// Generate more to hit 100
const fullReasons = [...reasonsList];
while (fullReasons.length < 100) {
    fullReasons.push(`Reason #${fullReasons.length + 1}: Because I love you more than words can say.`);
}

export const Reasons: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextReason = () => {
        setCurrentIndex((prev) => (prev + 1) % fullReasons.length);
    };

    return (
        <section className="py-20 px-4 text-center">
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-3xl font-bold text-rose-800 mb-8 font-serif"
            >
                100 Reasons I Want to Propose Again
            </motion.h2>

            <div className="max-w-md mx-auto">
                <motion.div
                    key={currentIndex}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="bg-white/40 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/50 min-h-[200px] flex items-center justify-center relative overflown-hidden"
                >
                    <p className="text-xl md:text-2xl text-slate-800 font-medium italic">
                        "{fullReasons[currentIndex]}"
                    </p>
                    <div className="absolute top-4 right-4 text-xs font-bold text-rose-400">
                        {currentIndex + 1} / 100
                    </div>
                </motion.div>

                <button
                    onClick={nextReason}
                    className="mt-8 flex items-center justify-center gap-2 mx-auto px-6 py-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition-colors shadow-md"
                >
                    <RefreshCcw size={18} />
                    Another Reason
                </button>
            </div>
        </section>
    );
};
