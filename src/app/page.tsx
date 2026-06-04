"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import CountUpNumber from "@/components/CountUpNumber";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

export default function Home() {
  return (
    <div className="bg-base-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-base-white/40 via-base-white/10 to-base-white z-10" />
          <div className="w-full h-full bg-border/40 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-multiply" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col pt-32">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.p variants={fadeInUp} className="text-[11px] font-bold uppercase tracking-[0.4em] text-accent mb-8">
              Est. 2017 — Pune, India
            </motion.p>
            <motion.h1 variants={fadeInUp} className="font-heading text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.95] text-primary mb-12">
              Education that asks <br/>
              <em className="italic-display text-accent">for absolute focus.</em>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-text-soft max-w-2xl leading-relaxed mb-12 font-light">
              We are a small, fiercely dedicated institute for JEE, NEET, and MHT-CET. 
              We believe in quiet discipline, rigorous methodology, and the kind of results that speak for themselves.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-6">
              <Link
                href="/results"
                className="group flex items-center gap-4 bg-primary px-8 py-5 text-[11px] font-bold uppercase tracking-[0.25em] text-base-white transition-all hover:bg-primary-light"
              >
                Explore our legacy 
                <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </Link>
              <Link
                href="/contact"
                className="link-line text-[11px] font-bold uppercase tracking-[0.2em] text-primary"
              >
                Schedule a consultation
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS STRIP */}
      <section className="py-24 border-y border-border/50 bg-base-grey/30">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 divide-x divide-border">
            {[
              { end: 800, suffix: "+", label: "Students Placed" },
              { end: 94, suffix: "%", label: "Success Rate" },
              { end: 12, suffix: "", label: "Master Faculty" },
              { end: 7, suffix: "", label: "Years of Excellence" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col pl-8 first:pl-0 first:border-0 border-border">
                <div className="italic-display text-5xl md:text-6xl text-primary mb-3">
                  <CountUpNumber end={stat.end} suffix={stat.suffix} />
                </div>
                <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-text-soft">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PHILOSOPHY SECTION */}
      <section className="py-32 bg-base-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-20">
            <h2 className="italic-display text-5xl md:text-7xl text-primary">The Philosophy</h2>
          </div>
          
          <div className="flex flex-col md:flex-row gap-0">
            {/* Feature 1 */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
              className="flex-1 border border-border p-10 md:p-16 transition-colors hover:bg-base-grey/20 group"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-8">01 — Scale</p>
              <h3 className="italic-display text-4xl md:text-5xl text-primary mb-6">Small Batches</h3>
              <p className="text-sm leading-relaxed text-text-soft max-w-sm">
                We reject the crowded hall. With a strict 15:1 student-to-faculty ratio, no question goes unanswered, and no student falls behind unseen.
              </p>
            </motion.div>
            
            {/* Feature 2 */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
              className="flex-1 border-y border-r border-l-0 md:border-l border-border p-10 md:p-16 transition-colors hover:bg-base-grey/20 group md:-ml-px"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-8">02 — Depth</p>
              <h3 className="italic-display text-4xl md:text-5xl text-primary mb-6">Expert Faculty</h3>
              <p className="text-sm leading-relaxed text-text-soft max-w-sm">
                Our educators are veterans of IITs and top medical colleges. They don&apos;t just teach the syllabus; they teach the architecture of problem-solving.
              </p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
              className="flex-1 border-y border-r border-l-0 md:border-l border-border p-10 md:p-16 transition-colors hover:bg-base-grey/20 group md:-ml-px"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-8">03 — Rigor</p>
              <h3 className="italic-display text-4xl md:text-5xl text-primary mb-6">Constant Testing</h3>
              <p className="text-sm leading-relaxed text-text-soft max-w-sm">
                Excellence is a habit forged under pressure. Our weekly CBT mocks mirror actual exam environments, conditioning students for the final day.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. HIGHLIGHT SECTION */}
      <section className="py-32 bg-primary text-base-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-current" preserveAspectRatio="none">
            <polygon points="100,0 100,100 0,100" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
              <motion.h2 variants={fadeInUp} className="italic-display text-5xl md:text-7xl mb-8">
                The Kothrud Origins.
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-base-white/70 text-lg leading-relaxed mb-8 max-w-md font-light">
                In 2017, the coaching industry in Pune was becoming dangerously commercial. Huge batch sizes, outsourced test papers, and marketing budgets that exceeded teaching budgets.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-base-white/70 text-lg leading-relaxed mb-12 max-w-md font-light">
                Apex Academy started as a quiet rebellion against that system. We believed that if you strip away the noise and focus entirely on the student&apos;s comprehension, the results will follow.
              </motion.p>
              <motion.div variants={fadeInUp}>
                <Link href="/about" className="link-line text-[11px] font-bold uppercase tracking-[0.2em] text-base-white after:bg-base-white">
                  Read our full story
                </Link>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative aspect-[4/5] bg-primary-light shadow-2xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-60 mix-blend-luminosity" />
              <div className="absolute inset-0 border border-base-white/20 m-4" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. COURSES LIST */}
      <section className="py-32 bg-base-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-border pb-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-text-soft mb-4">Curriculum</p>
              <h2 className="italic-display text-5xl md:text-6xl text-primary">Academic Programs</h2>
            </div>
            <Link href="/courses" className="link-line text-[11px] font-bold uppercase tracking-[0.2em] text-primary self-start md:self-auto">
              View all programs &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {[
              { title: "JEE Advanced", desc: "Rigorous preparation for India's premier engineering institutes.", cat: "Engineering", img: "/images/jee_advanced_engineering_1780605894628.png" },
              { title: "NEET UG", desc: "In-depth biology and conceptual physics for medical aspirants.", cat: "Medical", img: "/images/neet_ug_medical_1780605905011.png" },
              { title: "MHT-CET", desc: "State-level focus with specialized time-management strategies.", cat: "State Engg.", img: "/images/mht_cet_engineering_1780605917646.png" },
              { title: "Foundation", desc: "Building the architecture of thought for 8th-10th graders.", cat: "Junior", img: "/images/foundation_junior_1780605930524.png" },
            ].map((course, i) => (
              <motion.div 
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeInUp}
                className="group cursor-pointer block"
              >
                <div className="relative aspect-[3/4] bg-base-grey mb-6 overflow-hidden">
                  <img src={course.img} alt={course.title} className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105 opacity-90 group-hover:opacity-100 mix-blend-luminosity" />
                  <div className="absolute inset-0 bg-primary/10 transition-colors duration-[1200ms] group-hover:bg-primary/0 pointer-events-none" />
                </div>
                <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-accent mb-2">{course.cat}</p>
                <h3 className="italic-display text-2xl text-primary mb-3">{course.title}</h3>
                <p className="text-sm text-text-soft leading-relaxed">{course.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. QUOTE SECTION */}
      <section className="py-32 bg-base-grey/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-heading italic text-3xl md:text-5xl leading-tight text-primary mb-10">
            &quot;We shifted our son from a heavily marketed national brand to Apex. Best decision. The personal attention here is real, not just a brochure promise.&quot;
          </p>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-soft">
            — Sunil Kulkarni, Parent of Arnav (JEE Ranker)
          </p>
        </div>
      </section>

    </div>
  );
}
