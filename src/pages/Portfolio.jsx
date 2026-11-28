import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Badge from '../components/ui/Badge';
import RevealText from '../components/ui/RevealText';
import ProductShowcase from '../components/sections/ProductShowcase';
import VideoShowcase from '../components/sections/VideoShowcase';

const Portfolio = () => {
  return (
    <>
      <Helmet>
        <title>Portfolio | AI Voice Agents, Automations & Product Films | AZync Solutions</title>
        <meta
          name="description"
          content="See AZync Solutions' AI products running live: Riley the AI voice receptionist, autonomous AI agents, outreach automation, lead routing workflows, CRM pipelines and product films."
        />
        <link rel="canonical" href="https://www.azyncsolutions.com/portfolio" />
      </Helmet>

      <section className="relative overflow-hidden bg-brand-light pb-16 pt-32">
        <div aria-hidden="true" className="bg-grid-light pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,black,transparent)]" />
        <div className="container relative z-10 mx-auto max-w-7xl px-4 text-center md:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-6">Our Work</Badge>
          </motion.div>
          <RevealText
            as="h1"
            text="Projects That"
            highlight="Speak for Themselves"
            highlightClassName="text-gradient-animated"
            className="mb-6 font-jakarta text-4xl font-bold text-brand-dark md:text-5xl lg:text-6xl"
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mx-auto max-w-2xl text-lg leading-relaxed text-brand-gray"
          >
            Voice agents, AI agents and automations we design and build, shown running live, plus the product films we make for them.
          </motion.p>
        </div>
      </section>

      <ProductShowcase id="work" />
      <VideoShowcase />
    </>
  );
};

export default Portfolio;
