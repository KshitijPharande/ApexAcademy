import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-base-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-24">
          
          <div className="md:col-span-5">
            <Link href="/" className="block mb-8">
              <span className="italic-display text-4xl text-primary">Apex Academy</span>
            </Link>
            <p className="text-text-soft text-[13px] leading-relaxed max-w-sm mb-8">
              An institution dedicated to unhurried, profound understanding of the sciences. We believe in small batches, deep focus, and results that speak for themselves.
            </p>
            <a href="https://wa.me/919876543210" className="inline-flex items-center gap-2 border-b border-primary pb-1 text-[11px] font-bold uppercase tracking-[0.2em] text-primary transition-colors hover:text-accent hover:border-accent">
              Message on WhatsApp &rarr;
            </a>
          </div>

          <div className="md:col-span-2 md:col-start-7">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-soft mb-6">Programs</h4>
            <ul className="space-y-4">
              <li><Link href="/courses" className="link-line text-[13px] text-primary">JEE Advanced</Link></li>
              <li><Link href="/courses" className="link-line text-[13px] text-primary">NEET UG</Link></li>
              <li><Link href="/courses" className="link-line text-[13px] text-primary">MHT-CET</Link></li>
              <li><Link href="/courses" className="link-line text-[13px] text-primary">Foundation</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-soft mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="link-line text-[13px] text-primary">The Institute</Link></li>
              <li><Link href="/results" className="link-line text-[13px] text-primary">Our Legacy</Link></li>
              <li><Link href="/contact" className="link-line text-[13px] text-primary">Admissions</Link></li>
              <li><Link href="/contact" className="link-line text-[13px] text-primary">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-soft mb-6">Visit</h4>
            <p className="text-[13px] text-primary leading-relaxed">
              2nd Floor, Sudarshan Complex<br />
              Karve Road, Kothrud<br />
              Pune - 411038
            </p>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50 text-[11px] text-text-soft tracking-wider">
          <p>&copy; {new Date().getFullYear()} Apex Academy Pune. All rights reserved.</p>
          <p className="italic-display text-lg text-primary mt-4 md:mt-0">Results over rhetoric.</p>
        </div>
      </div>
    </footer>
  );
}
