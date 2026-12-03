import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Button from '../ui/Button';
import { isPageHidden } from '../../data/site';

const WhyChooseUs = () => {
  const points = [
    { title: "Passionate Drive", desc: "Fresh perspectives, boundless energy, and a hunger to prove ourselves through exceptional work." },
    { title: "Problem-First Approach", desc: "We don't just write code; we solve the underlying business problems with the right technology." },
    { title: "End-to-End Delivery", desc: "From UI/UX design to backend architecture and deployment, we handle the entire lifecycle." },
    { title: "Affordable & Transparent", desc: "No hidden fees, no enterprise bloat. Just honest pricing for high-quality software." },
    { title: "Ongoing Support", desc: "We don't disappear after launch. We offer reliable maintenance and updates." },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Content */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-jakarta font-bold text-brand-dark mb-6">
                Why Partner With Us?
              </h2>
              <p className="text-brand-gray text-lg mb-8 leading-relaxed">
                We combine academic excellence with practical development experience to deliver solutions that are both theoretically sound and highly pragmatic.
              </p>

              <div className="flex flex-col gap-6">
                {points.map((point, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <CheckCircle2 className="text-brand-blue" size={24} />
                    </div>
                    <div>
                      <h4 className="font-jakarta font-bold text-brand-dark text-lg mb-1">{point.title}</h4>
                      <p className="text-brand-gray">{point.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {!isPageHidden('/about') && (
                <div className="mt-10">
                  <Button to="/about" variant="primary">Learn More About Us</Button>
                </div>
              )}
            </motion.div>
          </div>

          {/* How we deliver — built in code instead of a stock photo */}
          <div className="relative flex w-full items-center justify-center lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 80, damping: 18 }}
              className="relative w-full max-w-md"
            >
              <div aria-hidden="true" className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(33,150,243,0.22),transparent)]" />
              <div className="rounded-[28px] border border-brand-border bg-white p-6 shadow-brand-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-deep">How we deliver</div>
                    <div className="mt-1 font-jakarta text-xl font-bold text-brand-dark">Your project, start to launch</div>
                  </div>
                  <div className="flex -space-x-2">
                    {['A', 'Z'].map((l) => (
                      <span key={l} className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-brand-gradient font-jakarta text-sm font-bold text-white">
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
                <ol className="mt-6 space-y-3">
                  {[
                    { t: 'Discovery call', d: 'We map the problem and the numbers', done: true },
                    { t: 'Design & prototype', d: 'Clickable flows before any code', done: true },
                    { t: 'Build & integrate', d: 'Your CRM, phone system and tools', active: true },
                    { t: 'Launch & support', d: 'Monitoring, fixes and improvements' },
                  ].map((s, i) => (
                    <motion.li
                      key={s.t}
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + i * 0.08, type: 'spring', stiffness: 120, damping: 18 }}
                      className={`flex items-center gap-3.5 rounded-2xl p-3 ${s.active ? 'bg-brand-tint ring-1 ring-brand-blue/25' : ''}`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          s.done ? 'bg-emerald-500 text-white' : s.active ? 'bg-brand-gradient text-white' : 'bg-brand-light text-brand-gray'
                        }`}
                      >
                        {s.done ? <CheckCircle2 size={18} /> : i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-jakarta font-bold text-brand-dark">{s.t}</span>
                        <span className="block text-sm text-brand-gray">{s.d}</span>
                        {s.active && (
                          <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white">
                            <span className="block h-full w-[68%] origin-left rounded-full bg-brand-gradient" style={{ animation: 'demo-grow 1.4s 0.5s cubic-bezier(0.16,1,0.3,1) both' }} />
                          </span>
                        )}
                      </span>
                    </motion.li>
                  ))}
                </ol>
              </div>

              <div className="absolute -right-6 top-[46%] animate-float rounded-2xl border border-brand-border bg-white px-4 py-2.5 shadow-brand-lg">
                <div className="font-jakarta text-xs font-bold text-brand-dark">Founder-led</div>
                <div className="text-[11px] text-brand-gray">You work with Ali &amp; Zain</div>
              </div>
              <div className="absolute -bottom-5 -left-4 animate-float-slow rounded-2xl border border-brand-border bg-white px-4 py-2.5 shadow-brand-lg" style={{ animationDelay: '-2s' }}>
                <div className="font-jakarta text-xs font-bold text-gradient">Upwork Verified</div>
                <div className="text-[11px] text-brand-gray">5.0 founder rating</div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
