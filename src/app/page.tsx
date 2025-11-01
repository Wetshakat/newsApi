'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import Image from 'next/image';

// Next.js app/page.jsx — client component
// Requires: framer-motion, react-confetti, tailwindcss

export default function HappyBirthdayPage() {
  const [showConfetti, setShowConfetti] = useState(false);
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState({ width: 1200, height: 800 });
  const confettiTimeout = useRef(null);

  useEffect(() => {
    function handleResize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (showConfetti) {
      clearTimeout(confettiTimeout.current);
      confettiTimeout.current = setTimeout(() => setShowConfetti(false), 6000);
    }
    return () => clearTimeout(confettiTimeout.current);
  }, [showConfetti]);

  const heartVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: (i) => ({
      opacity: 1,
      y: -60 - i * 10,
      transition: { duration: 1.6 + i * 0.1, ease: 'easeOut' },
    }),
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-50 via-rose-50 to-purple-100 p-6">
      {showConfetti && <Confetti width={size.width} height={size.height} recycle={false} />}

      <div className="relative max-w-4xl w-full">
        {/* Floating emoji cluster */}
        <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          <AnimatePresence>
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: 0, opacity: 0, scale: 0.8 }}
                animate={{ y: [-6, 6, -8, 0], opacity: [0, 1, 1, 1], rotate: [0, 10, -10, 0], scale: [0.9, 1.05, 0.95, 1] }}
                transition={{ duration: 4 + i * 0.4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                className="text-3xl"
              >
                {"🎉❤️🥰💐🌟🍰"[i]}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.section
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 md:p-12 border border-white/60"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1 text-center md:text-left">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-extrabold tracking-tight text-rose-600"
              >
                Happy Birthday, <span className="text-pink-500">My Love</span>! 🎂❤️
              </motion.h1>

              <motion.p
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-4 text-lg md:text-xl text-gray-700"
              >
                Today is all about you — your smile, your laugh, the way you light up my world. I hope this day is as magical
                as you are. ✨🌸
              </motion.p>

              <motion.div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    setShowConfetti(true);
                    setOpen(true);
                  }}
                  className="px-5 py-3 rounded-full bg-rose-500 text-white font-semibold shadow-md hover:bg-rose-600"
                >
                  Open your surprise 🎁
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    setOpen(false);
                    setShowConfetti(true);
                  }}
                  className="px-5 py-3 rounded-full border-2 border-rose-300 text-rose-600 font-semibold bg-white/60 hover:bg-white"
                >
                  Make a wish ✨
                </motion.button>
              </motion.div>

              <motion.div className="mt-6 text-sm text-gray-500">
                <span>From: </span>
                <span className="font-medium text-gray-700">Your Man Crush</span>
              </motion.div>
            </div>

            <div className="w-44 h-44 md:w-56 md:h-56 flex-shrink-0 relative">
              <motion.div
                initial={{ rotate: -8 }}
                animate={{ rotate: [ -8, 8, -8 ] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full rounded-3xl bg-gradient-to-br from-pink-200 to-rose-100 flex items-center justify-center shadow-xl border border-white/40"
              >
                <motion.div
                  animate={{ scale: [1, 1.06, 1], rotate: [0, 4, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-6xl"
                  aria-hidden
                >
                  🥰
                </motion.div>
              </motion.div>

              {/* Tiny floating hearts around picture */}
              <div className="absolute -top-3 -right-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    variants={heartVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-xl"
                    style={{ position: 'relative' }}
                  >
                    ❤️
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Surprise panel */}
          <div className="mt-8">
            <AnimatePresence>
              {open ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-xl p-6 bg-gradient-to-r from-rose-50 to-pink-50 border border-white/50 shadow-inner"
                >
                  <h3 className="text-lg font-bold text-rose-600">Surprise! 🌸</h3>
                  <p className="mt-2 text-gray-700">I've planned a little day for you — coffee, a walk, and a tiny cake. But most of all, more time with you. 🥺💖</p>

                  <div className="mt-4 flex gap-3">
                    <motion.button
                      onClick={() => {
                        setShowConfetti(true);
                      }}
                      whileTap={{ scale: 0.96 }}
                      className="px-4 py-2 rounded-md bg-rose-500 text-white font-medium"
                    >
                      Yay! 🎉
                    </motion.button>

                    <motion.button
                      onClick={() => {
                        setOpen(false);
                      }}
                      whileTap={{ scale: 0.96 }}
                      className="px-4 py-2 rounded-md border border-rose-200 font-medium"
                    >
                      Not yet
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-xl p-6 bg-gradient-to-r from-white to-white/60 border border-white/40"
                >
                  <h3 className="text-md font-semibold text-gray-700">A little note</h3>
                  <p className="mt-2 text-gray-600">Every day with you is my favorite. Today I'm extra thankful for you — for your kindness, your wit, and your huge heart. 💞</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <footer className="mt-6 text-xs text-gray-400 text-center">Built with love and a little bit of code. 💻💕</footer>
        </motion.section>

        {/* Decorative floating hearts + stars */}
        <div className="absolute inset-0 pointer-events-none">
          <FloatingDecorations />
        </div>
      </div>
    </main>
  );
}

function FloatingDecorations() {
  return (
    <svg className="absolute inset-0 w-full h-full" aria-hidden>
      <defs>
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0%" stopColor="#fff1f2" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#fff7ed" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      <g>
        {/* subtle animated blobs using framer-motion */}
        <motion.circle
          initial={{ cy: 700, opacity: 0 }}
          animate={{ cy: [700, 300, 700], opacity: [0.05, 0.2, 0.05] }}
          transition={{ duration: 12, repeat: Infinity }}
          cx="12%"
          r="120"
          fill="url(#g1)"
        />

        <motion.circle
          initial={{ cy: 200, opacity: 0 }}
          animate={{ cy: [200, 90, 200], opacity: [0.02, 0.12, 0.02] }}
          transition={{ duration: 18, repeat: Infinity }}
          cx="86%"
          r="90"
          fill="url(#g1)"
        />
      </g>
    </svg>
  );
}
