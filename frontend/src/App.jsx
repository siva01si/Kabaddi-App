import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Swords,
  Flame,
  Shield,
  Skull,
  Dumbbell,
  Trophy,
  Bomb,
  Siren,
  Zap
} from 'lucide-react';

const CHARACTERS = [
  {
    id: 'kabaddi',
    name: 'KABADDI',
    role: 'POWER STRIKER',
    color: '#ff0033',
    power: '92%',
    icon: <Flame size={22} />,
    img:  'https://drive.google.com/file/d/1DFMTlUGnyM-S4z0Dc4sYt3x7eler6PWn/view?usp=drivesdk'},
  {
    id: 'starc',
    name: 'STARC',
    role: 'HEAVY FIGHTER',
    color: '#00ccff',
    power: '87%',
    icon: <Shield size={22} />,
    img: 'https://www.bbc.com/sport/cricket/articles/cwyjdvwj34qo'
  },
  {
    id: 'jaya',
    name: 'JAYA',
    role: 'TACTICAL FIGHTER',
    color: '#33ff00',
    power: '95%',
    icon: <Skull size={22} />,
    img: 'https://characterprofile.fandom.com/wiki/Might_Guy'
  }
];

export default function App() {
  const [screen, setScreen] = useState('splash');
  const [selectedChar, setSelectedChar] = useState(null);

  return (
    <div className="h-screen w-screen overflow-hidden bg-black text-white relative font-sans">

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511882150382-421056c89033?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20" />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/80" />

      {/* RED BLOOD GLOWS */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-red-700/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-red-900/20 blur-3xl rounded-full" />

      {/* GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <AnimatePresence mode="wait">

        {/* SPLASH SCREEN */}
        {screen === 'splash' && (
          <motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full flex flex-col items-center justify-center relative overflow-hidden"
          >

            {/* BOXING GLOVES */}
            <img
              src="https://pngimg.com/d/boxing_gloves_PNG10471.png"
              className="absolute left-10 top-1/2 -translate-y-1/2 w-80 opacity-70 rotate-[-15deg]"
            />

            <img
              src="https://pngimg.com/d/boxing_gloves_PNG10471.png"
              className="absolute right-10 top-1/2 -translate-y-1/2 w-80 opacity-70 rotate-[15deg] scale-x-[-1]"
            />

            {/* TITLE SECTION */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative z-10 flex flex-col items-center"
            >

              {/* COMBAT TAG */}
              <div className="mb-4 flex items-center gap-4 text-zinc-400 text-sm tracking-[0.5em] uppercase">
                <Bomb className="text-red-500" size={18} />
                COMBAT • SURVIVE • DOMINATE
                <Zap className="text-yellow-500" size={18} />
              </div>

              {/* BLOOD SPLASH */}
              <div className="absolute top-10 w-[900px] h-[350px] bg-[radial-gradient(circle,rgba(255,0,0,0.35),transparent_70%)] blur-3xl" />

              {/* MAIN TITLE */}
              <div className="relative">

                {/* BLOOD SHADOW */}
                <h1 className="absolute inset-0 text-[11rem] font-black italic uppercase tracking-tight text-red-700 blur-sm opacity-60 scale-105">
                  KABADDI
                </h1>

                {/* FRONT TITLE */}
                <motion.h1
                  initial={{ y: -30 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="relative text-[11rem] leading-none font-black italic uppercase tracking-tight text-white drop-shadow-[0_0_35px_rgba(255,0,0,1)]"
                >
                  KABADDI
                </motion.h1>

              </div>

              {/* SECOND TITLE */}
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-[6rem] font-black italic uppercase text-red-700 tracking-tight mt-[-20px] drop-shadow-[0_0_20px_rgba(255,0,0,0.8)]"
              >
                GROUND
              </motion.h2>

              {/* TAGLINE */}
              <div className="mt-8 flex items-center gap-4 text-zinc-300 text-2xl uppercase tracking-[0.3em] font-bold">
                <Dumbbell className="text-red-500" />
                TAG • TACKLE • CONQUER
                <Trophy className="text-yellow-500" />
              </div>

              {/* WARNING */}
              <div className="mt-6 border border-red-800 bg-red-950/30 px-6 py-3">
                <p className="text-red-500 uppercase tracking-[0.2em] font-bold text-sm">
                  ⚠ THIS IS NOT JUST A GAME. IT'S WAR.
                </p>
              </div>

              {/* BUTTON */}
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0px 0px 45px rgba(255,0,0,0.8)'
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setScreen('select')}
                className="mt-16 px-20 py-5 bg-red-700 border-2 border-red-500 text-white text-3xl font-black italic uppercase tracking-[0.2em] skew-x-[-10deg] shadow-[0_0_25px_rgba(255,0,0,0.5)] transition-all duration-300"
              >
                ⚔ ENTER ARENA ⚔
              </motion.button>

            </motion.div>

            {/* BOTTOM LINE */}
            <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-red-900 via-red-500 to-red-900" />

          </motion.div>
        )}

        {/* CHARACTER SELECT SCREEN */}
        {screen === 'select' && (
          <motion.div
            key="select"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full p-10 relative"
          >

            {/* HEADER */}
            <div className="mb-10">

              <div className="flex items-center gap-4">

                <Swords className="text-red-600" size={45} />

                <h1 className="text-7xl font-black italic uppercase tracking-tight text-white drop-shadow-[0_0_20px_rgba(255,0,0,0.8)]">
                  SELECT <span className="text-red-700">WARRIOR</span>
                </h1>

              </div>

              <div className="flex items-center gap-3 mt-4 ml-14 text-zinc-500 uppercase tracking-[0.3em] text-sm">
                <Siren className="text-red-500" size={18} />
                SEASON 01 // BLOOD COMBAT ARENA
              </div>

            </div>

            {/* CHARACTER SECTION */}
            <div className="flex gap-6 w-[72%] h-[440px]">

              {CHARACTERS.map((c) => (
                <motion.div
                  key={c.id}
                  whileHover={{
                    y: -12,
                    scale: 1.03
                  }}
                  onClick={() => setSelectedChar(c)}
                  className={`w-64 relative overflow-hidden cursor-pointer border transition-all duration-300 ${
                    selectedChar?.id === c.id
                      ? 'border-red-500 ring-4 ring-red-500/30 scale-105 shadow-[0_0_25px_rgba(255,0,0,0.4)]'
                      : 'border-zinc-800 opacity-60 grayscale hover:opacity-100 hover:grayscale-0'
                  }`}
                >

                  {/* IMAGE */}
                  <img
                    src={c.img}
                    alt={c.name}
                    className="w-full h-full object-cover"
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  {/* BOTTOM CONTENT */}
                  <div className="absolute bottom-4 left-4 right-4">

                    <div
                      className="flex items-center gap-2 mb-2"
                      style={{ color: c.color }}
                    >
                      {c.icon}

                      <h2 className="text-2xl font-black italic tracking-wide">
                        {c.name}
                      </h2>
                    </div>

                    <p className="text-xs uppercase tracking-[0.3em] text-zinc-300 font-bold">
                      {c.role}
                    </p>

                    {/* POWER BAR */}
                    <div className="mt-4">

                      <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-1">
                        <span>Power</span>
                        <span>{c.power}</span>
                      </div>

                      <div className="w-full h-2 bg-zinc-900 overflow-hidden">
                        <div
                          className="h-full bg-red-600 shadow-[0_0_10px_red]"
                          style={{ width: c.power }}
                        />
                      </div>

                    </div>

                  </div>

                </motion.div>
              ))}

            </div>

            {/* TOP RIGHT STATUS PANEL */}
            <div className="absolute top-10 right-10">

              <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="bg-black/70 border border-red-700 shadow-[0_0_30px_rgba(255,0,0,0.4)] backdrop-blur-md p-6 w-[340px] relative overflow-hidden"
              >

                {/* PANEL GLOW */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,0,0,0.25),transparent_70%)]" />

                {/* HEADER */}
                <div className="flex items-center justify-between mb-5 relative z-10">

                  <div className="flex items-center gap-3">
                    <Swords className="text-red-500" size={28} />

                    <h3 className="text-red-500 uppercase text-lg font-black tracking-[0.2em]">
                      COMBAT STATUS
                    </h3>
                  </div>

                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_red]" />

                </div>

                {/* STATUS */}
                <p className="text-zinc-500 uppercase tracking-[0.3em] text-xs mb-3">
                  Fighter Status
                </p>

                <h2 className="text-3xl font-black italic uppercase leading-tight">

                  {selectedChar ? (
                    <span className="text-green-400 drop-shadow-[0_0_15px_rgba(0,255,0,0.8)]">
                      LOCKED & READY
                    </span>
                  ) : (
                    <span className="text-zinc-600">
                      AWAITING FIGHTER...
                    </span>
                  )}

                </h2>

                {/* STATS */}
                <div className="mt-6 space-y-4">

                  <div>
                    <div className="flex justify-between text-xs uppercase tracking-[0.2em] text-zinc-400 mb-1">
                      <span>RAGE</span>
                      <span>92%</span>
                    </div>

                    <div className="w-full h-2 bg-zinc-900 overflow-hidden">
                      <div className="h-full w-[92%] bg-red-600 shadow-[0_0_10px_red]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs uppercase tracking-[0.2em] text-zinc-400 mb-1">
                      <span>POWER</span>
                      <span>87%</span>
                    </div>

                    <div className="w-full h-2 bg-zinc-900 overflow-hidden">
                      <div className="h-full w-[87%] bg-yellow-500 shadow-[0_0_10px_yellow]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs uppercase tracking-[0.2em] text-zinc-400 mb-1">
                      <span>AGGRESSION</span>
                      <span>99%</span>
                    </div>

                    <div className="w-full h-2 bg-zinc-900 overflow-hidden">
                      <div className="h-full w-[99%] bg-green-500 shadow-[0_0_10px_lime]" />
                    </div>
                  </div>

                </div>

                {/* WARNING */}
                <div className="mt-6 border border-red-800 bg-red-950/40 p-3">

                  <p className="text-red-500 text-xs uppercase tracking-[0.2em] font-bold">
                    ⚠ HIGH IMPACT COMBAT MODE ENABLED
                  </p>

                </div>

              </motion.div>

            </div>

            {/* MATCH BUTTON */}
            <div className="absolute bottom-10 right-10">

              <motion.button
                disabled={!selectedChar}
                whileHover={selectedChar ? {
                  scale: 1.05,
                  x: -5
                } : {}}
                whileTap={{ scale: 0.95 }}
                className={`px-14 py-5 text-2xl font-black uppercase tracking-[0.2em] skew-x-[-10deg] transition-all duration-300 flex items-center gap-3 ${
                  selectedChar
                    ? 'bg-red-700 text-white border-2 border-red-400 shadow-[0_0_30px_rgba(255,0,0,0.7)] cursor-pointer'
                    : 'bg-zinc-900 text-zinc-600 border-2 border-zinc-800 cursor-not-allowed opacity-40'
                }`}
              >
                <Swords size={28} />
                MATCHMAKE
              </motion.button>

            </div>

          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}