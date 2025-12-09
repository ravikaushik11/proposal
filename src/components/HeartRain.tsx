import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeartRainProps {
    active: boolean;
}

const Heart = ({ style }: { style: React.CSSProperties }) => (
    <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: window.innerHeight + 100, opacity: [0, 1, 0] }}
        transition={{ duration: 4, ease: "easeIn", delay: Math.random() * 2 }}
        style={{
            position: 'fixed',
            ...style,
            userSelect: 'none',
            pointerEvents: 'none',
        }}
        className="text-4xl"
    >
        ❤️
    </motion.div>
);

export const HeartRain: React.FC<HeartRainProps> = ({ active }) => {
    const [hearts, setHearts] = useState<{ id: number, style: React.CSSProperties }[]>([]);

    useEffect(() => {
        if (active) {
            const newHearts = Array.from({ length: 50 }).map((_, i) => ({
                id: i,
                style: {
                    left: `${Math.random() * 100}vw`,
                    fontSize: `${Math.random() * 20 + 20}px`,
                    zIndex: 9999,
                }
            }));
            setHearts(newHearts);
        } else {
            setHearts([]);
        }
    }, [active]);

    return (
        <AnimatePresence>
            {active && hearts.map((heart) => (
                <Heart key={heart.id} style={heart.style} />
            ))}
        </AnimatePresence>
    );
};
