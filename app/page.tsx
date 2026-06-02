import Link from 'next/link';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import Section from '../components/Section';
import ServiceCard from '../components/ServiceCard';
import IndustryCard from '../components/IndustryCard';

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Teaser */}
        <Section id="about" className="bg-zinc-950 py-20">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Engineering Intelligent Digital Growth
            </h2>
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto mb-12">
              Agnexis is a next-generation technology company specializing in Artificial Intelligence, 
              Cloud Engineering, Software Development, and Digital Transformation.
            </p>
            <a 
              href="/about" 
              className="inline-block bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full font-semibold text-lg transition"
            >
              Learn More About Us →
            </a>
          </div>
        </Section>

        {/* Services Teaser */}
        <Section id="services" className="bg-zinc-900 py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Our Services</h2>
              <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
                We deliver end-to-end digital engineering solutions powered by AI and modern cloud technologies.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ServiceCard 
                title="AI & Intelligent Automation"
                description="Generative AI, AI Assistants, RAG, Intelligent Document Processing, and Business Process Automation."
                icon="🤖"
                href="/services"
              />
              <ServiceCard 
                title="Cloud & Platform Engineering"
                description="Cloud Architecture, AWS, Azure, Kubernetes, Serverless, and Platform Modernization."
                icon="☁️"
                href="/services"
              />
              <ServiceCard 
                title="Software Engineering"
                description="Custom Applications, SaaS Products, Microservices, Mobile Apps, and Product Modernization."
                icon="💻"
                href="/services"
              />
              <ServiceCard 
                title="Web & Ecommerce"
                description="Corporate Websites, Headless Commerce, Progressive Web Apps, and Digital Experiences."
                icon="🌐"
                href="/services"
              />
              <ServiceCard 
                title="DevOps & SRE"
                description="CI/CD, Infrastructure as Code, Observability, Reliability Engineering, and Cloud Operations."
                icon="⚡"
                href="/services"
              />
              <ServiceCard 
                title="Digital Transformation"
                description="Legacy Modernization, Enterprise Architecture, Digital Strategy, and Technology Roadmaps."
                icon="🔄"
                href="/services"
              />
            </div>

            <div className="text-center mt-12">
              <a 
                href="/services" 
                className="text-orange-400 hover:text-orange-500 font-medium text-lg inline-flex items-center gap-2"
              >
                View All Services →
              </a>
            </div>
          </div>
        </Section>

        {/* Industries We Serve */}
        <Section id="industries" className="bg-zinc-950 py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Industries We Serve</h2>
              <p className="text-zinc-400 text-lg">Tailored solutions for diverse sectors</p>
            </div>

            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[
                "Financial Services & FinTech",
                "Retail & Ecommerce",
                "Healthcare & Life Sciences",
                "Manufacturing",
                "Logistics & Supply Chain",
                "Education & EdTech",
                "Technology Startups",
                "Government & Public Sector"
              ].map((industry, index) => (
                <IndustryCard 
                  key={index}
                  title={industry}
                  description="Industry-specific digital solutions"
                  icon="🏢"
                />
              ))}
            </div>
          </div>
        </Section>

        {/* Why Choose Agnexis */}
        <Section className="bg-zinc-900 py-20">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-6">Why Agnexis?</h2>
            <p className="text-xl text-zinc-300 mb-12 max-w-3xl mx-auto">
              Intelligence. Engineered for Scale.
            </p>

            <div className="grid md:grid-cols-3 gap-10">
              <div className="bg-zinc-800/50 p-8 rounded-2xl border border-zinc-700">
                <div className="text-5xl mb-4">🧠</div>
                <h3 className="text-2xl font-semibold mb-3">AI-Native Thinking</h3>
                <p className="text-zinc-400">Intelligence built into the foundation of every solution.</p>
              </div>
              <div className="bg-zinc-800/50 p-8 rounded-2xl border border-zinc-700">
                <div className="text-5xl mb-4">☁️</div>
                <h3 className="text-2xl font-semibold mb-3">Cloud-First Architecture</h3>
                <p className="text-zinc-400">Scalable, resilient, and future-ready platforms.</p>
              </div>
              <div className="bg-zinc-800/50 p-8 rounded-2xl border border-zinc-700">
                <div className="text-5xl mb-4">🤝</div>
                <h3 className="text-2xl font-semibold mb-3">Long-Term Partnership</h3>
                <p className="text-zinc-400">We grow with you, from idea to transformation.</p>
              </div>
            </div>
          </div>
        </Section>

        {/* Final CTA */}
        <Section className="bg-gradient-to-br from-orange-600 to-amber-600 py-24 text-center">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-5xl font-bold mb-6">Ready to Engineer Your Future?</h2>
            <p className="text-xl mb-10 text-orange-100">
              Let&apos;s build intelligent digital solutions that drive real business growth.
            </p>
            <a 
              href="/contact"
              className="inline-block bg-white text-black hover:bg-zinc-100 px-10 py-5 rounded-full text-xl font-semibold transition"
            >
              Start a Conversation
            </a>
          </div>
        </Section>
      </main>

      <Footer />
    </>
  );
}