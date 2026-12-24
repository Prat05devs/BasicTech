import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { Reveal } from '../components/ui/Reveal';
import { useContact } from '../components/layout/ContactContext';
import { COMPANY } from '../data/company';
import { PROCESS_STEPS } from '../constants';

const REGIONS = [
  { name: 'India', detail: `Headquartered in Dehradun, Uttarakhand. Engineering, product, and delivery teams.` },
  { name: 'UAE / Middle East', detail: 'Healthcare and enterprise clients in Dubai, delivered with our forward-deployed model.' },
  { name: 'Europe', detail: 'Cross-border AI engineering engagements for European product companies.' },
];

const About: React.FC = () => {
  const { open } = useContact();

  return (
    <section className="pt-32 pb-24 bg-white min-h-screen">
      <Seo
        title="About | Basic Tech"
        description={`Basic Tech is the technology brand of ${COMPANY.legalName} — an India-headquartered, forward-deployed AI engineering consultancy serving clients in India, the UAE, and Europe.`}
        canonical="https://basictech.in/about"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: COMPANY.brand,
          legalName: COMPANY.legalName,
          url: COMPANY.website,
          email: COMPANY.email,
          telephone: COMPANY.phone,
          foundingDate: COMPANY.incorporated,
          address: {
            '@type': 'PostalAddress',
            streetAddress: COMPANY.addressLines[0],
            addressLocality: 'Dehradun',
            addressRegion: 'Uttarakhand',
            postalCode: '248001',
            addressCountry: 'IN',
          },
        }}
      />
      <div className="container mx-auto px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12 max-w-5xl">
        <Reveal>
          <p className="text-xs sm:text-sm font-semibold tracking-widest text-slate-400 uppercase mb-4">About</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight mb-6 max-w-3xl">
            A forward-deployed AI engineering consultancy.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-light max-w-3xl leading-relaxed">
            {COMPANY.brand} designs, builds, and runs custom AI systems for mid-market and enterprise teams. Our engineers
            embed with your team, learn how your business actually runs, and ship production software built with
            Claude — then stay to measure and improve it. We offer consulting, implementation, and managed AI services,
            not off-the-shelf software.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-4">The company</h2>
            <dl className="space-y-3 text-sm text-slate-700">
              <Row label="Legal entity" value={`${COMPANY.legalName} (${COMPANY.constitution})`} />
              <Row label="Brands" value={`${COMPANY.brand} (technology) · ${COMPANY.sisterBrand.name} (${COMPANY.sisterBrand.focus})`} />
              <Row label="LLPIN" value={COMPANY.llpin} />
              <Row label="GSTIN" value={COMPANY.gstin} />
              <Row label="MSME (Udyam)" value={COMPANY.udyam} />
              <Row label="Incorporated" value="19 November 2023" />
              <Row label="Registered office" value={COMPANY.addressSingleLine} />
            </dl>
          </div>
          <div>
            <h2 className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-4">Leadership</h2>
            <ul className="space-y-4">
              {COMPANY.partners.map((name) => (
                <li key={name} className="border-l-2 border-brand-blue pl-4">
                  <p className="text-base font-semibold text-slate-900">{name}</p>
                  <p className="text-sm text-slate-500">Designated Partner</p>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-600 font-light mt-6">
              Meet the engineers behind the work on our <Link to="/team" className="text-brand-blue hover:underline">team page</Link>.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-4">Delivery footprint</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REGIONS.map((r) => (
              <div key={r.name} className="bg-slate-50 rounded-lg p-6">
                <p className="text-lg font-semibold text-slate-900">{r.name}</p>
                <p className="text-sm text-slate-600 font-light mt-2 leading-relaxed">{r.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-4">How we deliver</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((s) => (
              <li key={s.number}>
                <p className="font-mono text-xs text-brand-blue">{s.number}</p>
                <p className="text-base font-semibold text-slate-900 mt-1">{s.title}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16">
          <h2 className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-4">Ecosystem</h2>
          <p className="text-base text-slate-700 font-light leading-relaxed max-w-3xl">
            Our AI practice is built on Anthropic's Claude. We deploy Claude through the Claude API, Claude Team and
            Enterprise, Amazon Bedrock, Google Cloud Vertex AI, and Microsoft Foundry, depending on where our clients
            already run. See our <Link to="/claude-services" className="text-brand-blue hover:underline">Claude services</Link> and{' '}
            <Link to="/security-governance" className="text-brand-blue hover:underline">security &amp; governance</Link> practices.
          </p>
        </div>

        <div className="mt-20 text-center bg-slate-50 rounded-lg py-12 px-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight mb-4">Work with us.</h2>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => open('About page')} className="bg-slate-900 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors shadow-lg">
              Start a conversation
            </button>
            <Link to="/contact" className="px-6 py-3 rounded-full text-sm font-medium border border-slate-300 text-slate-800 hover:bg-white transition-colors">
              Contact details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="grid grid-cols-3 gap-3">
    <dt className="text-slate-400">{label}</dt>
    <dd className="col-span-2 text-slate-800">{value}</dd>
  </div>
);

export default About;
