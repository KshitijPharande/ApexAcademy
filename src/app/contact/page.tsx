"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-base-white min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Header */}
        <div className="mb-24 md:w-2/3">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-text-soft mb-6">Admissions</p>
          <h1 className="font-heading text-5xl md:text-7xl text-primary leading-tight mb-8">
            Begin the <br/>
            <em className="italic-display text-accent">conversation.</em>
          </h1>
          <p className="text-lg text-text-soft leading-relaxed max-w-xl font-light">
            Admission to Apex Academy requires a consultation. We want to ensure our rigorous environment is the right fit for the student&apos;s aspirations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 border-t border-border pt-20">
          
          {/* Left: Info */}
          <div className="lg:col-span-5 space-y-16">
            
            <div>
              <h2 className="italic-display text-3xl text-primary mb-8 border-b border-border pb-4">Contact Details</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-accent shrink-0 mt-1" size={20} strokeWidth={1.5} />
                  <p className="text-sm text-text-soft leading-relaxed">
                    Apex Academy, 2nd Floor,<br />
                    Sudarshan Complex, Karve Road,<br />
                    Kothrud, Pune - 411038
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-accent shrink-0 mt-1" size={20} strokeWidth={1.5} />
                  <p className="text-sm text-text-soft leading-relaxed">
                    +91 98765 43210<br />
                    +91 98765 43211
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="text-accent shrink-0 mt-1" size={20} strokeWidth={1.5} />
                  <p className="text-sm text-text-soft leading-relaxed">
                    admissions@apexacademy.in
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-accent shrink-0 mt-1" size={20} strokeWidth={1.5} />
                  <p className="text-sm text-text-soft leading-relaxed">
                    Mon - Sat: 9:00 AM - 8:00 PM<br />
                    Sunday: 10:00 AM - 2:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-primary text-base-white p-10">
              <h3 className="italic-display text-2xl mb-4">Direct Priority</h3>
              <p className="text-sm text-base-white/70 leading-relaxed mb-8">
                We respond to all WhatsApp inquiries within 2 hours during working hours.
              </p>
              <a href="https://wa.me/919876543210" className="inline-block border border-base-white/30 px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-base-white hover:text-primary">
                Message on WhatsApp
              </a>
            </div>

          </div>

          {/* Right: Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="italic-display text-3xl text-primary mb-8 border-b border-border pb-4">Schedule a Consultation</h2>
            
            <form className="space-y-10">
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-text-soft">Student Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-border py-3 text-primary focus:outline-none focus:border-primary transition-colors text-lg font-light"
                  placeholder="Enter full name"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-text-soft">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full bg-transparent border-b border-border py-3 text-primary focus:outline-none focus:border-primary transition-colors text-lg font-light"
                  placeholder="+91"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-text-soft">Program of Interest</label>
                  <select defaultValue="" className="w-full bg-transparent border-b border-border py-3 text-primary focus:outline-none focus:border-primary transition-colors text-lg font-light appearance-none rounded-none">
                    <option value="" disabled>Select Program</option>
                    <option>JEE Advanced</option>
                    <option>NEET UG</option>
                    <option>MHT-CET</option>
                    <option>Foundation</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-text-soft">Current Grade</label>
                  <select defaultValue="" className="w-full bg-transparent border-b border-border py-3 text-primary focus:outline-none focus:border-primary transition-colors text-lg font-light appearance-none rounded-none">
                    <option value="" disabled>Select Grade</option>
                    <option>8th</option>
                    <option>9th</option>
                    <option>10th</option>
                    <option>11th</option>
                    <option>12th</option>
                    <option>Dropper</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-text-soft">Message</label>
                <textarea 
                  rows={3}
                  className="w-full bg-transparent border-b border-border py-3 text-primary focus:outline-none focus:border-primary transition-colors text-lg font-light resize-none"
                  placeholder="Tell us about the student&apos;s goals..."
                ></textarea>
              </div>

              <button 
                type="button"
                className="w-full bg-primary text-base-white py-5 text-[11px] font-bold uppercase tracking-[0.25em] transition-colors hover:bg-primary-light mt-4"
              >
                Submit Request
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
