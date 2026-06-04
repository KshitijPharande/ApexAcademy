"use client";

import { motion } from "framer-motion";

const toppers = [
  { id: 1, name: "Rahul Deshmukh", year: "2024", exam: "JEE Advanced", rank: "AIR 412", college: "IIT Bombay" },
  { id: 2, name: "Ananya Joshi", year: "2024", exam: "NEET UG", rank: "Score: 685", college: "B.J. Medical" },
  { id: 3, name: "Aditya Patil", year: "2024", exam: "MHT-CET", rank: "99.98%ile", college: "COEP Pune" },
  { id: 4, name: "Sneha Wagh", year: "2023", exam: "NEET UG", rank: "Score: 670", college: "AFMC Pune" },
];

export default function ResultsPage() {
  return (
    <div className="bg-primary min-h-screen pt-32 pb-24 text-base-white selection:bg-accent selection:text-primary">
      
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        <div className="mb-24">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-base-white/60 mb-6">Our Legacy</p>
          <h1 className="font-heading text-5xl md:text-7xl leading-tight mb-8 text-base-white">
            The results of <br/>
            <em className="italic-display text-accent">quiet discipline.</em>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-base-white/10 mb-32">
          <div className="p-10 border-b border-r border-base-white/10">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-4">Overall Pass Rate</p>
            <p className="italic-display text-6xl">94.2%</p>
          </div>
          <div className="p-10 border-b border-r border-base-white/10 bg-base-white/5">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-4">Average JEE</p>
            <p className="italic-display text-6xl">96.8<span className="text-3xl">%ile</span></p>
          </div>
          <div className="p-10 border-b border-r border-base-white/10">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-4">Top Rank &apos;24</p>
            <p className="italic-display text-6xl">AIR 412</p>
          </div>
        </div>

        <div className="mb-16 border-b border-base-white/10 pb-8 flex justify-between items-end">
          <h2 className="italic-display text-4xl">Featured Alumni</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {toppers.map((topper, idx) => (
            <motion.div
              key={topper.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="aspect-[3/4] bg-base-white/5 mb-6 relative overflow-hidden flex items-center justify-center">
                {/* Photo Placeholder */}
                <div className="text-base-white/20 font-heading italic text-xl">Photo</div>
                <div className="absolute top-0 right-0 bg-accent text-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                  {topper.year}
                </div>
              </div>
              <h3 className="italic-display text-2xl mb-1">{topper.name}</h3>
              <p className="text-xs uppercase tracking-widest text-base-white/60 mb-3">{topper.exam} &middot; {topper.rank}</p>
              <p className="text-sm font-light text-accent border-t border-base-white/10 pt-3">
                Admitted to {topper.college}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
