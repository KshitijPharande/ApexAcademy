"use client";

import { motion } from "framer-motion";

const timeline = [
  { year: "2017", title: "The Beginning", desc: "Started in a single 200 sq.ft room in Kothrud with just 12 students and a whiteboard. We focused entirely on concept clarity, rejecting the factory model of education." },
  { year: "2019", title: "First Milestones", desc: "Produced our first top 1000 ranker in JEE Advanced. The results proved our hypothesis: small batches and focused attention outcompete massive infrastructure." },
  { year: "2021", title: "Medical Wing", desc: "Launched specialized NEET batches. We brought in dedicated biology faculty and a rigorous testing schedule that simulated the pressure of the real exam." },
  { year: "2024", title: "Pune's Choice", desc: "Over 800 students placed in top institutions. We remain deeply committed to our core philosophy: no shortcuts, only hard work and absolute focus." },
];

export default function AboutPage() {
  return (
    <div className="bg-base-white min-h-screen pt-32 pb-24">
      
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mb-32">
        <div className="md:w-3/4">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-text-soft mb-6">The Institute</p>
          <h1 className="font-heading text-5xl md:text-7xl text-primary leading-tight mb-8">
            An institution built on <br/>
            <em className="italic-display text-accent">rigor and restraint.</em>
          </h1>
          <p className="text-lg md:text-xl text-text-soft leading-relaxed max-w-2xl font-light">
            We are not a franchise. We are educators from Pune, for Pune, obsessed with unlocking the true academic potential of every student who walks through our doors.
          </p>
        </div>
      </section>

      {/* Image Strip */}
      <section className="w-full h-[50vh] md:h-[70vh] bg-[url('https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mb-32 mix-blend-luminosity opacity-80" />

      {/* Timeline */}
      <section className="max-w-7xl mx-auto px-6 md:px-10">
        <h2 className="italic-display text-4xl md:text-5xl text-primary mb-20 border-b border-border pb-8">The Timeline</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-24">
          {timeline.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="font-heading italic text-7xl text-border absolute -top-10 -left-6 -z-10 select-none">
                {item.year}
              </div>
              <h3 className="text-2xl text-primary mb-4 font-heading">{item.title}</h3>
              <p className="text-text-soft leading-relaxed text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}
