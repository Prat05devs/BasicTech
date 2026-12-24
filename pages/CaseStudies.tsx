import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { Reveal } from '../components/ui/Reveal';
import { ProjectCard } from '../components/work/ProjectCard';
import { getCaseStudies } from '../lib/projects';

const CaseStudies: React.FC = () => {
  const studies = getCaseStudies();

  return (
    <section className="pt-32 pb-24 bg-white min-h-screen">
      <Seo
        title="Case Studies | Basic Tech"
        description="Client case studies from Basic Tech's forward-deployed AI engineering practice, built with Claude — across India, the UAE, and Europe."
        canonical="https://basictech.in/case-studies"
        jsonLd={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Basic Tech Case Studies', url: 'https://basictech.in/case-studies' }}
      />
      <div className="container mx-auto px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <Reveal>
          <p className="text-xs sm:text-sm font-semibold tracking-widest text-slate-400 uppercase mb-4">Case studies</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight mb-4 max-w-3xl">
            Client work, from discovery to production.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-light mb-12 max-w-2xl">
            Each case study covers the client's challenge, our approach, and the outcome. Every project is built with Claude.
          </p>
        </Reveal>
        <div data-testid="case-study-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {studies.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
        <p className="mt-16 text-center text-sm text-slate-600">
          Looking for more? <Link to="/work" className="text-brand-blue hover:underline">See all our work →</Link>
        </p>
      </div>
    </section>
  );
};

export default CaseStudies;
