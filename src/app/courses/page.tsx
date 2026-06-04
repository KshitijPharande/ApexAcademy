"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const courses = [
  {
    id: "jee",
    title: "JEE Mains & Advanced",
    duration: "1 or 2 Years",
    batchSize: "Max 30 Students",
    fee: "₹1,20,000 / year",
    startDate: "15 June 2024",
    faculty: "Prof. Deshmukh & Team",
    highlights: ["Complete NCERT coverage", "Advanced problem solving sessions", "Weekly mock tests with AI analysis", "Dedicated doubt counters"],
  },
  {
    id: "neet",
    title: "NEET UG Target",
    duration: "2 Years",
    batchSize: "Max 30 Students",
    fee: "₹1,10,000 / year",
    startDate: "15 June 2024",
    faculty: "Dr. Sharma & Team",
    highlights: ["In-depth biology diagrams & concepts", "Physics numerical workshops", "Daily practice papers (DPP)", "Past 10 years paper solving"],
  },
  {
    id: "mht-cet",
    title: "MHT-CET Focused",
    duration: "1 Year / 45 Days",
    batchSize: "Max 40 Students",
    fee: "₹65,000 / year",
    startDate: "01 July 2024",
    faculty: "Prof. Kadam",
    highlights: ["State board syllabus focus", "Time management strategies", "Daily full-length mocks in last month", "High-weightage topic masterclasses"],
  },
];

export default function CoursesPage() {
  return (
    <div className="bg-base-white min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Header */}
        <div className="mb-24 md:w-2/3">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-text-soft mb-6">Curriculum</p>
          <h1 className="font-heading text-5xl md:text-7xl text-primary leading-tight mb-8">
            Programs designed <br/>
            <em className="italic-display text-accent">for depth.</em>
          </h1>
          <p className="text-lg text-text-soft leading-relaxed max-w-xl font-light">
            We don&apos;t offer shortcuts. Our programs require discipline, consistency, and a willingness to embrace the struggle of learning complex concepts.
          </p>
        </div>

        {/* Course List */}
        <div className="space-y-32">
          {courses.map((course, idx) => (
            <motion.div 
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-border pt-16"
            >
              <div className="md:col-span-5">
                <h2 className="italic-display text-4xl md:text-5xl text-primary mb-6">{course.title}</h2>
                <div className="flex flex-col gap-4 text-sm text-text-soft mb-10">
                  <div className="flex justify-between border-b border-border/50 pb-2">
                    <span className="uppercase tracking-widest text-[10px] font-bold">Duration</span>
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex justify-between border-b border-border/50 pb-2">
                    <span className="uppercase tracking-widest text-[10px] font-bold">Batch Size</span>
                    <span>{course.batchSize}</span>
                  </div>
                  <div className="flex justify-between border-b border-border/50 pb-2">
                    <span className="uppercase tracking-widest text-[10px] font-bold">Commencement</span>
                    <span>{course.startDate}</span>
                  </div>
                  <div className="flex justify-between border-b border-border/50 pb-2">
                    <span className="uppercase tracking-widest text-[10px] font-bold">Lead Faculty</span>
                    <span>{course.faculty}</span>
                  </div>
                </div>
                
                <Link href="/contact" className="inline-block bg-primary text-base-white px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-primary-light transition-colors">
                  Enquire for admission
                </Link>
              </div>

              <div className="md:col-span-6 md:col-start-7 bg-base-grey/30 p-10 md:p-16">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-8">Pedagogy Highlights</h3>
                <ul className="space-y-6">
                  {course.highlights.map((h, i) => (
                    <li key={i} className="flex items-start text-primary">
                      <span className="italic-display text-accent mr-4 text-xl leading-none">{(i + 1).toString().padStart(2, '0')}</span>
                      <span className="text-sm leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
