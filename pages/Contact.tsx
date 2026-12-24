import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Seo } from '../components/Seo';
import { Reveal } from '../components/ui/Reveal';
import { useContact } from '../components/layout/ContactContext';
import { COMPANY } from '../data/company';

const Contact: React.FC = () => {
  const { open } = useContact();
  const { contactPerson } = COMPANY;

  return (
    <section className="pt-32 pb-24 bg-white min-h-screen">
      <Seo
        title="Contact | Basic Tech"
        description={`Contact Basic Tech (${COMPANY.legalName}) — ${COMPANY.phone}, ${COMPANY.email}. ${COMPANY.addressSingleLine}.`}
        canonical="https://basictech.in/contact"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Basic Tech',
          url: 'https://basictech.in/contact',
        }}
      />
      <div className="container mx-auto px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12 max-w-5xl">
        <Reveal>
          <p className="text-xs sm:text-sm font-semibold tracking-widest text-slate-400 uppercase mb-4">Contact</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight mb-4 max-w-2xl">Talk to us.</h1>
          <p className="text-base sm:text-lg text-slate-600 font-light mb-12 max-w-2xl">
            Tell us what you're building, or book a Claude architecture assessment. We reply within one business day.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-50 rounded-lg p-8">
            <h2 className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-4">Primary contact</h2>
            <p className="text-xl font-semibold text-slate-900">{contactPerson.name}</p>
            <p className="text-sm text-slate-500 mb-6">{contactPerson.designation}</p>
            <ul className="space-y-4 text-sm text-slate-700">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-blue" aria-hidden="true" />
                <a href={COMPANY.phoneHref} className="hover:text-brand-blue">{contactPerson.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-blue" aria-hidden="true" />
                <a href={`mailto:${contactPerson.email}`} className="hover:text-brand-blue">{contactPerson.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-blue" aria-hidden="true" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-brand-blue">{COMPANY.email}</a>
                <span className="text-slate-400">(general)</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-50 rounded-lg p-8">
            <h2 className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-4">Registered office</h2>
            <div className="flex gap-3 text-sm text-slate-700">
              <MapPin className="w-4 h-4 text-brand-blue mt-0.5 shrink-0" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                <span className="font-semibold text-slate-900">{COMPANY.legalName}</span>
                {COMPANY.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
              </address>
            </div>
            <dl className="mt-6 text-sm text-slate-600 space-y-1">
              <div><dt className="inline text-slate-400">LLPIN: </dt><dd className="inline">{COMPANY.llpin}</dd></div>
              <div><dt className="inline text-slate-400">GSTIN: </dt><dd className="inline">{COMPANY.gstin}</dd></div>
            </dl>
          </div>
        </div>

        <div className="mt-12 text-center bg-slate-900 rounded-lg py-12 px-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-4">Send us a project inquiry</h2>
          <p className="text-slate-300 font-light mb-8 max-w-xl mx-auto">Share your name, work email, company, and project scope — we'll come back with how we'd approach it.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => open('Contact page')} className="bg-brand-blue text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-blue-600 transition-colors">
              Open inquiry form
            </button>
            <button onClick={() => open('Claude architecture assessment')} className="bg-white/10 border border-white/30 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-white/20 transition-colors">
              Book a Claude architecture assessment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
