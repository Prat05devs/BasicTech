import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { Reveal } from '../components/ui/Reveal';
import { useContact } from '../components/layout/ContactContext';
import {
  CLAUDE_METHOD,
  CLAUDE_PLATFORMS,
  CLAUDE_OFFERINGS,
  DELIVERY_ACCELERATORS,
  type TitledItem,
} from '../data/claudeServices';

const ClaudeServices: React.FC = () => {
  const { open } = useContact();
  const book = () => open('Claude architecture assessment');

  return (
    <section className="pt-32 pb-24 bg-white min-h-screen">
      <Seo
        title="Claude Consulting, Implementation & Managed Services | Basic Tech"
        description="Enterprise Claude consulting, implementation, and managed AI services led by forward-deployed engineers — on the Claude API, Amazon Bedrock, Google Cloud Vertex AI, and Microsoft Foundry."
        canonical="https://basictech.in/claude-services"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Claude Consulting, Implementation & Managed AI Services',
          provider: { '@type': 'Organization', name: 'Basic Tech' },
          areaServed: ['IN', 'AE', 'EU'],
          url: 'https://basictech.in/claude-services',
        }}
      />
      <div className="container mx-auto px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12 max-w-6xl">
        <Reveal>
          <p className="text-xs sm:text-sm font-semibold tracking-widest text-[#b4532a] uppercase mb-4">Claude practice</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight mb-6 max-w-4xl">
            Enterprise Claude consulting, implementation &amp; managed AI services.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-light max-w-3xl leading-relaxed">
            Our forward-deployed engineers take Claude from first use case to governed production systems — and keep
            them running. Every project we ship is built with Claude, from discovery and evaluation through to
            integration and ongoing operations.
          </p>
          <button onClick={book} className="mt-8 bg-slate-900 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors shadow-lg">
            Book a Claude architecture assessment
          </button>
        </Reveal>

        <Block eyebrow="Our 6-step FDE method, applied to Claude" items={CLAUDE_METHOD} numbered columns="lg:grid-cols-3" />
        <Block eyebrow="Supported deployment platforms" items={CLAUDE_PLATFORMS} columns="lg:grid-cols-5" testId="platforms" />
        <Block eyebrow="Core service offerings" items={CLAUDE_OFFERINGS} columns="lg:grid-cols-4" />
        <Block
          eyebrow="Reusable delivery accelerators"
          intro="Our in-house products are not sold as off-the-shelf tools — they're accelerators we customise inside client engagements to get Claude into production faster."
          items={DELIVERY_ACCELERATORS}
          columns="lg:grid-cols-3"
        />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/case-studies" className="block bg-slate-50 rounded-lg p-8 hover:bg-slate-100 transition-colors">
            <p className="text-lg font-semibold text-slate-900">Case studies →</p>
            <p className="text-sm text-slate-600 font-light mt-2">How we've delivered for clients in India, the UAE, and Europe.</p>
          </Link>
          <Link to="/security-governance" className="block bg-slate-50 rounded-lg p-8 hover:bg-slate-100 transition-colors">
            <p className="text-lg font-semibold text-slate-900">Security &amp; governance →</p>
            <p className="text-sm text-slate-600 font-light mt-2">Data handling, guardrails, evaluations, and DPDP Act alignment.</p>
          </Link>
        </div>

        <div className="mt-12 text-center bg-slate-900 rounded-lg py-12 px-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-4">Start with a Claude architecture assessment.</h2>
          <p className="text-slate-300 font-light mb-8 max-w-xl mx-auto">We review your use cases, data, and platform, and come back with a deployment plan.</p>
          <button onClick={book} className="bg-brand-blue text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-blue-600 transition-colors">
            Book an assessment
          </button>
        </div>
      </div>
    </section>
  );
};

const Block: React.FC<{
  eyebrow: string;
  intro?: string;
  items: TitledItem[];
  columns: string;
  numbered?: boolean;
  testId?: string;
}> = ({ eyebrow, intro, items, columns, numbered, testId }) => (
  <div className="mt-20" data-testid={testId}>
    <h2 className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-3">{eyebrow}</h2>
    {intro && <p className="text-base text-slate-600 font-light max-w-3xl mb-6">{intro}</p>}
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${columns} gap-6 ${intro ? '' : 'mt-6'}`}>
      {items.map((item, i) => (
        <div key={item.title} className="border-l-2 border-brand-blue pl-4">
          {numbered && <p className="font-mono text-xs text-brand-blue mb-1">0{i + 1}</p>}
          <h3 className="text-base font-semibold text-slate-900 leading-snug">{item.title}</h3>
          <p className="text-sm text-slate-600 font-light leading-relaxed mt-1.5">{item.description}</p>
        </div>
      ))}
    </div>
  </div>
);

export default ClaudeServices;
