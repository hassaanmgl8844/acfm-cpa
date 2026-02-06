
import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import { SERVICES } from '../constants';

interface HomeProps {
  onLinkClick: (isComingSoon?: boolean) => void;
}

const Home: React.FC<HomeProps> = ({ onLinkClick }) => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center px-6 lg:px-12 py-20 overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -right-1/4 w-[80vw] h-[80vw] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-0 -left-1/4 w-[60vw] h-[60vw] bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <ScrollReveal animation="fade-up">
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest uppercase text-[var(--accent)] bg-blue-500/10 rounded-full">
                Professional Expertise
              </span>
              <h1 className="text-fluid-h1 font-bold serif mb-8 tracking-tight text-[var(--primary-text)]">
                Excellence in <br />
                <span className="text-[var(--accent)]">Accounting.</span>
              </h1>
              <p className="text-fluid-body text-[var(--secondary-text)] max-w-lg mb-12 leading-relaxed">
                A.C.F.M. & Associates provides strategic tax solutions, audit services, and financial advisory to businesses and individuals worldwide. 
                Experience the precision and integrity that decades of expertise bring to your financial growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => onLinkClick(true)}
                  className="px-8 py-4 bg-[var(--accent)] text-white font-bold rounded-full shadow-2xl shadow-blue-500/30 hover:bg-[var(--accent-hover)] transition-all transform hover:-translate-y-1 active:scale-95 text-center"
                >
                  Consult an Expert
                </button>
                <Link 
                  to="/services" 
                  className="px-8 py-4 border border-[var(--border)] text-[var(--primary-text)] font-bold rounded-full hover:bg-[var(--surface)] transition-all text-center"
                >
                  Explore Services
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal animation="scale-in" delay={200}>
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-br from-[var(--accent)] to-indigo-600 rounded-3xl blur-2xl opacity-20 transition-opacity duration-500 group-hover:opacity-30"></div>
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop" 
                alt="ACFM Professional Office" 
                className="relative rounded-3xl w-full aspect-[4/5] object-cover shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-[var(--bg)]/80 backdrop-blur-md rounded-2xl border border-[var(--border)] shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-sm font-medium text-[var(--accent)] mb-1">Trusted Globally</p>
                <p className="text-xl font-bold serif text-[var(--accent)]">Personalized service with a worldwide reach.</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap justify-between items-center gap-8 opacity-60">
            <span className="text-2xl font-bold tracking-tighter serif uppercase">A.C.F.M. & Assoc</span>
            <span className="text-2xl font-bold tracking-tighter serif">CPAs</span>
            <span className="text-2xl font-bold tracking-tighter serif">AICPA Member</span>
            <span className="text-2xl font-bold tracking-tighter serif">CalCPA Member</span>
            <span className="text-2xl font-bold tracking-tighter serif">PCAOB Registered</span>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 px-6 lg:px-12 bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
            <ScrollReveal>
              <h2 className="text-fluid-h2 font-bold serif text-[var(--primary-text)]">
                Our Specialized <br /> Practice Areas.
              </h2>
            </ScrollReveal>
            <ScrollReveal animation="fade-in" delay={200}>
              <Link to="/services" className="text-[var(--accent)] font-bold flex items-center gap-2 group">
                View All Services 
                <svg className="w-5 h-5 transform transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </ScrollReveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 100}>
                <div className="p-8 h-full bg-[var(--surface)] rounded-3xl border border-[var(--border)] hover:border-[var(--accent)] transition-all group cursor-pointer hover:-translate-y-2">
                  <div className="w-16 h-16 bg-[var(--bg)] rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-[var(--accent)] group-hover:text-white transition-colors duration-300 text-[var(--accent)]">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-[var(--primary-text)]">{service.title}</h3>
                  <p className="text-[var(--secondary-text)] text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[var(--muted-text)] group-hover:text-[var(--accent)] transition-colors">
                    Learn More 
                    <svg className="ml-1 w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-6 lg:px-12 bg-[var(--surface)] relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-fluid-h2 serif font-bold mb-8 text-[var(--primary-text)]">Ready to optimize your finances?</h2>
            <p className="text-xl text-[var(--secondary-text)] mb-12 max-w-2xl mx-auto">
              Our team of experts is ready to help you navigate the complexities of tax laws and financial regulations.
            </p>
            <button 
              onClick={() => onLinkClick(true)}
              className="px-12 py-5 bg-[var(--accent)] text-white font-bold rounded-full shadow-2xl shadow-blue-500/40 hover:bg-[var(--accent-hover)] transition-all transform hover:scale-105"
            >
              Book a Strategy Session
            </button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Home;
