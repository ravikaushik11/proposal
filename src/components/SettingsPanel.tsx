import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, X, Save } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const SettingsPanel: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { theme, setTheme } = useTheme();
    const [note, setNote] = useState("");

    useEffect(() => {
        const savedNote = localStorage.getItem('love-note');
        if (savedNote) setNote(savedNote);
    }, []);

    const saveNote = () => {
        localStorage.setItem('love-note', note);
        // Maybe show a toast
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="fixed top-4 right-4 z-40 p-2 bg-white/30 backdrop-blur rounded-full hover:bg-white/50 transition-colors text-rose-700"
            >
                <Settings size={20} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            className="fixed inset-y-0 right-0 w-80 bg-white/90 backdrop-blur-xl shadow-2xl z-50 p-6 flex flex-col h-full"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-bold text-slate-800">Settings</h3>
                                <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-slate-100 rounded-full">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="mb-8">
                                <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Theme</h4>
                                <div className="grid grid-cols-3 gap-3">
                                    {['pink', 'peach', 'lavender'].map((t) => (
                                        <button
                                            key={t}
                                            onClick={() => setTheme(t as any)}
                                            className={`flex flex-col items-center gap-2 p-2 rounded-lg border-2 transition-all ${theme === t ? 'border-rose-500 bg-rose-50' : 'border-transparent hover:bg-slate-100'}`}
                                        >
                                            <div className={`w-8 h-8 rounded-full shadow-sm ${t === 'pink' ? 'bg-rose-400' : t === 'peach' ? 'bg-orange-300' : 'bg-violet-400'
                                                }`} />
                                            <span className="text-xs capitalize">{t}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex-1 flex flex-col">
                                <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Your Notes</h4>
                                <textarea
                                    value={note}
                                    onChange={(e) => setNote(e.target.value)}
                                    placeholder="Write something sweet here..."
                                    className="flex-1 w-full p-4 rounded-xl bg-slate-50 border border-slate-200 resize-none focus:outline-none focus:ring-2 focus:ring-rose-200 mb-4 font-handwriting text-slate-700 text-lg"
                                />
                                <button
                                    onClick={saveNote}
                                    className="w-full flex items-center justify-center gap-2 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors"
                                >
                                    <Save size={16} /> Save Note
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};
