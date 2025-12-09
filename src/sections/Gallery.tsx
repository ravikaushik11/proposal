import React from 'react';
import { motion } from 'framer-motion';

// User Photos
import mainPhoto from '../assets/e2054b6624f77a93a94fed1f6d8ef854.jpg';
import photo1 from '../assets/IMG-20251112-WA0010.jpg';
import photo2 from '../assets/IMG_20250926_221020_0787.jpg';
import photo3 from '../assets/IMG_5435.jpg';
import photo4 from '../assets/Snapchat-383083507.jpg';
import photo5 from '../assets/Snapchat-437128065.jpg';
import photo6 from '../assets/Snapchat-580757289.jpg';

const photos = [
    {
        url: mainPhoto,
        caption: "Our Special Moment ❤️"
    },
    {
        url: photo1, // IMG-20251112-WA0010.jpg
        caption: "Beautiful Memories"
    },
    {
        url: photo2, // IMG_20250926_221020_0787.JPG
        caption: "Unforgettable"
    },
    {
        url: photo3, // IMG_5435.JPG
        caption: "Just Us"
    },
    {
        url: photo4, // Snapchat-383083507.jpg
        caption: "Snapshots of Love"
    },
    {
        url: photo5, // Snapchat-437128065.jpg
        caption: "Everyday Magic"
    },
    {
        url: photo6, // Snapchat-580757289.jpg
        caption: "Forever Yours"
    }
];

export const Gallery: React.FC = () => {
    return (
        <section className="py-20 px-4 max-w-6xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold text-center text-rose-800 mb-12 font-serif"
            >
                Our Special Moments
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {photos.map((photo, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.03, rotate: index % 2 === 0 ? 1 : -1 }}
                        className="relative group overflow-hidden rounded-2xl shadow-lg aspect-[3/4] cursor-pointer bg-white/50 backdrop-blur-sm p-2"
                    >
                        <div className="w-full h-full overflow-hidden rounded-xl relative">
                            <img
                                src={photo.url}
                                alt={photo.caption}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                <p className="text-white font-medium text-center font-handwriting text-lg shadow-black drop-shadow-md">
                                    {photo.caption}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
