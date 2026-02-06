
import React from 'react';
import ScrollReveal from '../components/ScrollReveal';

const About: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="pt-20 pb-24 px-6 lg:px-12 bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <span className="text-[var(--accent)] font-bold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
            <h1 className="text-fluid-h1 font-bold serif text-[var(--primary-text)] mb-12">
              Decades of <span className="italic">Integrity.</span>
            </h1>
          </ScrollReveal>
          
          <div className="lg:grid lg:grid-cols-2 gap-16 items-start">
            <ScrollReveal animation="fade-up" delay={100}>
              <div className="space-y-6 text-fluid-body text-[var(--secondary-text)] leading-relaxed">
                <p>
                  A.C.F.M. & Associates, CPAs has grown to become a prominent accounting and tax powerhouse. Based in San Jose, we serve a diverse range of clients, from startups and real estate developers to high-net-worth families.
                </p>
                <p>
                  Our founder, Anselmo C. Feliciano, CPA, envisioned a firm that didn't just crunch numbers but provided genuine strategic partnerships. Today, that vision continues as we help our clients navigate the intricacies of international tax, complex audits, and business transitions.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="scale-in" delay={200}>
              <img 
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1000" 
                alt="Modern Professional Office" 
                className="rounded-3xl shadow-xl w-full h-[400px] object-cover"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 lg:px-12 bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <ScrollReveal delay={0}>
              <div className="p-8 border-l-4 border-[var(--accent)] bg-[var(--bg)]">
                <h3 className="text-2xl font-bold serif mb-4 text-[var(--primary-text)]">Expertise</h3>
                <p className="text-[var(--secondary-text)]">
                  We maintain the highest standards of technical knowledge, ensuring our clients benefit from cutting-edge tax and financial strategies.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className="p-8 border-l-4 border-[var(--accent)] bg-[var(--bg)]">
                <h3 className="text-2xl font-bold serif mb-4 text-[var(--primary-text)]">Integrity</h3>
                <p className="text-[var(--secondary-text)]">
                  Transparency and ethics are at the core of everything we do. We build trust through honest, dependable communication.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="p-8 border-l-4 border-[var(--accent)] bg-[var(--bg)]">
                <h3 className="text-2xl font-bold serif mb-4 text-[var(--primary-text)]">Innovation</h3>
                <p className="text-[var(--secondary-text)]">
                  Leveraging the latest in financial technology to provide real-time insights and secure, streamlined accounting processes.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-24 px-6 lg:px-12 bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="text-fluid-h2 font-bold serif text-[var(--primary-text)] mb-16">Leadership Team.</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Anselmo C. Feliciano", title: "CPA, Founder & Principal", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=500" },
              { name: "Michael Feliciano", title: "CPA, Director", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=500" },
              { name: "Strategic Associate", title: "Expert Consultant", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=500" }
            ].map((leader, i) => (
              <ScrollReveal key={leader.name} delay={i * 100}>
                <div className="group overflow-hidden rounded-2xl relative">
                  <img src={leader.image} alt={leader.name} className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent opacity-90"></div>
                  <div className="absolute bottom-6 left-6">
                    <h4 className="text-xl font-bold text-[var(--primary-text)]">{leader.name}</h4>
                    <p className="text-sm text-[var(--secondary-text)]">{leader.title}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
