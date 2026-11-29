import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faqs } from '../../data/faq';

/** Contact page FAQ. Rendered by BookingDock directly below the booking calendar. */
const ContactFAQ = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="py-24 bg-az-tint">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-jakarta font-bold text-brand-dark mb-4">
            Frequently Asked Questions
          </h2>
          <div className="h-1 w-24 bg-brand-gradient mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`border rounded-2xl transition-all duration-300 ${openFaq === index ? 'border-brand-blue shadow-sm' : 'border-brand-border hover:border-brand-blue/30'}`}
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-jakarta font-bold text-brand-dark">{faq.question}</span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openFaq === index ? 'bg-brand-blue text-white' : 'bg-brand-light text-brand-blue'}`}>
                  <span className="text-xl leading-none">{openFaq === index ? '−' : '+'}</span>
                </div>
              </button>
              <AnimatePresence>
                {openFaq === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-brand-gray leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactFAQ;
