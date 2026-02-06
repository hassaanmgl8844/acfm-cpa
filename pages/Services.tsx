
import React from 'react';
import ScrollReveal from '../components/ScrollReveal';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="pt-20 pb-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h1 className="text-fluid-h1 font-bold serif text-[var(--primary-text)] mb-8">Comprehensive <span className="text-[var(--accent)]">Solutions.</span></h1>
            <p className="text-xl text-[var(--secondary-text)] max-w-2xl leading-relaxed">
              From foundational accounting to sophisticated tax optimization, we provide the financial clarity required for success in a global market.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Service Detail Grid */}
      <section className="py-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          {SERVICES.map((service, idx) => {
            const serviceImages = [
              "https://images.unsplash.com/photo-1454165833767-027ffea9e778?auto=format&fit=crop&q=80&w=800",
              "https://images.unsplash.com/photo-1554224155-1696413575b8?auto=format&fit=crop&q=80&w=800",
              "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
              "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&q=80&w=800"
            ];
            return (
              <ScrollReveal key={service.id} animation={idx % 2 === 0 ? 'fade-up' : 'fade-up'}>
                <div className={`flex flex-col lg:flex-row gap-12 p-8 lg:p-16 rounded-[2.5rem] bg-[var(--surface)] border border-[var(--border)] items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className="flex-1">
                    <div className="w-20 h-20 bg-[var(--bg)] text-[var(--accent)] rounded-2xl flex items-center justify-center mb-8 shadow-sm">
                      {service.icon}
                    </div>
                    <h2 className="text-3xl font-bold serif mb-6 text-[var(--primary-text)]">{service.title}</h2>
                    <p className="text-lg text-[var(--secondary-text)] leading-relaxed mb-8">
                      {service.description}
                    </p>
                    <ul className="space-y-4 mb-8">
                      {["Expert Advisory", "Compliant Planning", "Strategic Insights"].map(item => (
                        <li key={item} className="flex items-center gap-3 text-[var(--primary-text)] font-medium">
                          <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <button className="px-8 py-3 bg-[var(--accent)] text-white font-bold rounded-full hover:bg-[var(--accent-hover)] transition-all">
                      Consultation
                    </button>
                  </div>
                  <div className="flex-1 w-full">
                    <img 
                      src={serviceImages[idx] || serviceImages[0]} 
                      alt={service.title} 
                      className="rounded-3xl w-full aspect-video object-cover shadow-lg"
                    />
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* FAQ/Support Section */}
      <section className="py-24 px-6 lg:px-12 bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="text-fluid-h2 font-bold serif text-[var(--primary-text)] mb-8">Frequently Asked Questions</h2>
            <div className="space-y-6 text-left">
              {[
                { q: "What tax areas do you specialize in?", a: "We specialize in corporate, partnership, trust/estate, and individual tax planning, with a heavy emphasis on international cross-border compliance." },
                { q: "Do you handle international entities?", a: "Yes, we have deep expertise in outbound and inbound international tax filings and structures." }
              ].map((faq, i) => (
                <div key={i} className="p-6 bg-[var(--surface)] rounded-2xl border border-[var(--border)]">
                  <h4 className="font-bold text-lg mb-2 text-[var(--primary-text)]">{faq.q}</h4>
                  <p className="text-[var(--secondary-text)]">{faq.a}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Services;
