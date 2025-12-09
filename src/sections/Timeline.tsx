import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const milestones = [
    { date: '25-04-2022', title: 'The Beginning', description: 'The day my life changed forever. We started our beautiful journey.' },
    { date: 'First Date', title: 'Magic in the Air', description: 'I remember every moment, every smile, every look.' },
    { date: 'Today', title: 'Still Falling', description: 'Every single day, I fall in love with you all over again.' },
];

export const Timeline: React.FC = () => {
    return (
        <section className="py-20 px-4 max-w-4xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold text-center text-rose-800 mb-12 font-serif"
            >
                Our Love Story
            </motion.h2>

            <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                {milestones.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                    >
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-rose-500 text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                            <Heart size={16} fill="currentColor" />
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-white/40 bg-white/40 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between space-x-2 mb-1">
                                <div className="font-bold text-slate-900">{item.title}</div>
                                <time className="font-caveat font-medium text-rose-500">{item.date}</time>
                            </div>
                            <div className="text-slate-700">{item.description}</div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
