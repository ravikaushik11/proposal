import React from 'react';
import { useAudio } from '../hooks/useAudio';
import { Music, Pause, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const MUSIC_URL = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lo-fi-chill-hop-112999.mp3"; // Placeholder URL

export const MusicPlayer: React.FC = () => {
    const { playing, toggle } = useAudio(MUSIC_URL);

    return (
        <motion.button
            onClick={toggle}
            className="fixed bottom-4 right-4 z-50 p-3 bg-white/50 backdrop-blur-md rounded-full shadow-lg border border-white/60 hover:bg-white/70 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <div className="flex items-center gap-2 text-rose-600">
                {playing ? <Pause size={20} /> : <Play size={20} />}
                <Music size={16} className={`hidden sm:block ${playing ? 'animate-pulse' : ''}`} />
            </div>
        </motion.button>
    );
};
