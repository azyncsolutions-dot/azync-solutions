import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { CalendarCheck, CheckCircle2, House, Images, Mail, MessageCircle, Play, UserRound } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import ChatWithSofia from '../components/ui/ChatWithSofia';
import BookMeeting from '../components/ui/BookMeeting';
import PropertyDemo from '../components/demos/PropertyDemo';
import SofiaLive from '../components/sections/SofiaLive';
import { useMediaQuery } from '../hooks/useMediaQuery';

const highlights = ['Shows your listings', 'Books viewings', 'Hands buyers to you'];

const steps = [
  {
    step: '01',
    title: 'Greets every visitor',
    desc: 'Sofía starts the conversation the moment someone asks a question on your website, day or night.',
  },
  {
    step: '02',
    title: 'Shows the right homes',
    desc: 'She presents your listings with photos, key details and video tours, and notes which ones the buyer likes.',
  },
  {
    step: '03',
    title: 'Books the viewing',
    desc: 'Buyers pick a time from your live calendar or ask to talk to you, and Sofía puts them in touch with you.',
  },
];

const features = [
  { icon: MessageCircle, title: 'Answers instantly, 24/7', desc: 'Every website visitor gets a reply in seconds, including evenings and weekends.' },
  { icon: Images, title: 'Listings with photos', desc: 'Properties appear in a swipeable carousel with photos, bedrooms and bathrooms.' },
  { icon: Play, title: 'Video tours in the chat', desc: 'Buyers can open a video tour without leaving the conversation.' },
  { icon: CalendarCheck, title: 'Live calendar booking', desc: "Buyers see the agent's real-time availability and book a viewing on the spot." },
  { icon: UserRound, title: 'Agent handoff', desc: 'Buyers who want to talk to a person are put straight in touch with you.' },
  { icon: Mail, title: 'Email confirmations', desc: 'After booking, buyers get the viewing details by email.' },
];

const Sofia = () => {
  const { hash } = useLocation();
  const wideDemo = useMediaQuery('(min-width: 900px)');

  // Links to /sofia#live (e.g. "Chat with Sofía live" on the Home page) land on the live chat.
  useEffect(() => {
    if (hash !== '#live') return undefined;
    const t = setTimeout(() => document.getElementById('live')?.scrollIntoView({ block: 'start' }), 0);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <>
      <Helmet>
        <title>Sofía | AI Chat Assistant for Real Estate</title>
        <meta
          name="description"
          content="Sofía is an AI chat assistant for real estate agents. She answers website visitors 24/7, shows listings with photos and video tours, and books viewings."
        />
        <link rel="canonical" href="https://www.azyncsolutions.com/sofia" />
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-light pb-20 pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
          <div className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_20%,black,transparent)]" />
          <div className="absolute -top-40 left-[10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(16,109,255,0.16),transparent)] animate-aurora" />
          <div className="absolute -right-32 top-1/3 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(69,23,234,0.12),transparent)] animate-aurora-slow" />
        </div>

        <div className="container relative z-10 mx-auto max-w-7xl px-4 text-center md:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-6">
              <House size={14} className="-mt-0.5 mr-1.5 inline" />
              AI chat assistant for real estate
            </Badge>
            <h1 className="mb-6 font-jakarta text-4xl font-bold leading-tight text-brand-dark md:text-6xl lg:text-7xl">
              Sofía: AI Chat Assistant for <br className="hidden md:block" />
              <span className="text-azync">Real Estate Agents</span>
            </h1>
            <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-brand-gray md:text-xl">
              Sofía answers every visitor on your website, shows your listings with photos and video tours, books viewings and puts serious buyers straight in touch with you, day or night.
            </p>
            <div className="mb-6 flex flex-wrap justify-center gap-3">
              <ChatWithSofia />
              <BookMeeting />
            </div>
            <ul className="mb-14 flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="What Sofía does">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm font-medium text-brand-dark/80">
                  <CheckCircle2 size={16} className="text-brand-blue" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.25, type: 'spring', stiffness: 60, damping: 16 }}
            className="relative mx-auto max-w-5xl text-left"
          >
            <div aria-hidden="true" className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(16,109,255,0.2),transparent)]" />
            <div className="rounded-[28px] bg-white p-1.5 shadow-[0_50px_120px_-36px_rgba(16,64,180,0.45)] ring-1 ring-az-line">
              <div className="flex items-center gap-3 px-4 py-3">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5C7A]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]/80" />
                </span>
                <span className="flex-1 truncate text-center text-xs font-medium text-slate-500">your-brokerage.com · Sofía</span>
                <span className="rounded-full bg-az-mist px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 ring-1 ring-az-line">Sample chat</span>
              </div>
              <div className="h-[560px] overflow-hidden rounded-[22px] md:h-[520px]">
                <PropertyDemo wide={wideDemo} />
              </div>
            </div>
            <p className="mt-5 text-center text-sm text-slate-500">
              A scripted sample conversation. Tap the options or swipe the listings.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The real Sofía, live */}
      <SofiaLive />

      {/* Problem & Solution */}
      <section className="bg-az-tint py-24">
        <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <Card className="border-red-100 bg-red-50/60 p-8 md:p-10">
              <Badge className="mb-4 border-red-200 bg-red-100 text-red-700">The Problem</Badge>
              <h3 className="mb-4 font-jakarta text-2xl font-bold text-gray-900">Slow Replies = Lost Buyers</h3>
              <p className="mb-4 text-base leading-relaxed text-gray-600">
                Buyers browse listings in the evening and at weekends. If nobody replies quickly, they message the next agent and the lead is gone.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2"><span className="text-red-500">✕</span> Website enquiries wait hours for an answer.</li>
                <li className="flex items-center gap-2"><span className="text-red-500">✕</span> The same questions about listings and visits fill your day.</li>
                <li className="flex items-center gap-2"><span className="text-red-500">✕</span> Viewings get lost in back-and-forth messages.</li>
              </ul>
            </Card>

            <Card className="border-brand-border bg-white p-8 md:p-10">
              <Badge className="mb-4">The Solution</Badge>
              <h3 className="mb-4 font-jakarta text-2xl font-bold text-brand-dark">Sofía: Your 24/7 Real Estate Assistant</h3>
              <p className="mb-4 text-base leading-relaxed text-brand-gray">
                Sofía greets every visitor, shows the right listings with photos and video tours, books the viewing and passes serious buyers to you.
              </p>
              <ul className="space-y-2 text-sm text-brand-gray">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="shrink-0 text-green-500" /> Shows listings in a photo carousel with video tours.</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="shrink-0 text-green-500" /> Books viewings straight from the chat.</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="shrink-0 text-green-500" /> Puts interested buyers in touch with you.</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-24">
        <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <Badge className="mb-4">How it works</Badge>
            <h2 className="mb-4 font-jakarta text-3xl font-bold text-brand-dark md:text-5xl">From first question to booked viewing</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((item, index) => (
              <motion.div key={item.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.15 }}>
                <Card className="h-full">
                  <div className="mb-4 font-jakarta text-4xl font-extrabold text-brand-blue/30">{item.step}</div>
                  <h3 className="mb-3 font-jakarta text-xl font-bold text-brand-dark">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-brand-gray">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-az-tint py-24">
        <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <Badge className="mb-4">Capabilities</Badge>
            <h2 className="mb-4 font-jakarta text-3xl font-bold text-brand-dark md:text-5xl">Built for Real Estate Agents</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <Card key={feat.title} className="h-full">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                    <Icon size={24} />
                  </div>
                  <h3 className="mb-2 font-jakarta text-lg font-bold text-brand-dark">{feat.title}</h3>
                  <p className="text-sm leading-relaxed text-brand-gray">{feat.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-brand-dark py-20 text-center text-white">
        <div className="container relative z-10 mx-auto max-w-4xl px-4">
          <h2 className="mb-6 font-jakarta text-3xl font-bold md:text-5xl">Ready to put Sofía on your website?</h2>
          <p className="mx-auto mb-8 max-w-xl text-lg text-white/80">
            Book a call with co-founders Ali &amp; Zain to see Sofía working with your own listings.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <ChatWithSofia tone="dark" />
            <BookMeeting />
          </div>
        </div>
      </section>
    </>
  );
};

export default Sofia;
