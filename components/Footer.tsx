import React from 'react';
import { Mail, Phone, Linkedin, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { PROFILE } from '../content/site';
import { ResumeButton } from './ui';
import { track } from './Seo';

const BehanceIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M8.2 11.3c.8-.4 1.3-1 1.3-2 0-2-1.5-2.6-3.3-2.6H1v10.6h5.4c2 0 3.9-1 3.9-3.2 0-1.4-.7-2.4-2.1-2.8zM3.4 8.5h2.3c.9 0 1.7.2 1.7 1.3 0 1-.6 1.4-1.6 1.4H3.4V8.5zm2.5 6.9H3.4v-3h2.6c1 0 1.7.4 1.7 1.5s-.8 1.5-1.8 1.5zM21.4 7.4h-5.7V6h5.7v1.4zM23 13.9c0-2.4-1.4-4.4-3.9-4.4-2.5 0-4.1 1.9-4.1 4.3 0 2.5 1.6 4.3 4.1 4.3 1.9 0 3.2-.9 3.8-2.8h-1.9c-.2.7-1.1 1.1-1.8 1.1-1.4 0-2.1-.8-2.1-2.2H23v-.3zm-5.9-1c.1-1.1.8-1.8 2-1.8s1.8.7 1.9 1.8h-3.9z" />
  </svg>
);

/** Contact section + footer. Shared by every page so details never drift. */
export const ContactFooter: React.FC = () => (
  <footer id="contact" className="bg-slate-900 dark:bg-black text-white px-4 md:px-8 pt-20 md:pt-28 pb-10">
    <div className="max-w-6xl mx-auto">
      <p className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">Contact</p>
      <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight max-w-4xl">
        Let&rsquo;s build something people enjoy using.
      </h2>
      <p className="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed">{PROFILE.availability}</p>
      <p className="mt-3 text-lg text-slate-300 max-w-2xl leading-relaxed">
        If you are hiring a designer who can own a complex product end to end — and help build it — I would like to talk.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href={`mailto:${PROFILE.email}`}
          onClick={() => track('contact_click', { channel: 'email' })}
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-white text-slate-900 font-semibold hover:bg-slate-200 transition-colors"
        >
          <Mail className="w-4 h-4" aria-hidden="true" /> Email me
        </a>
        <a
          href={PROFILE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('contact_click', { channel: 'whatsapp' })}
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-[#25D366] text-slate-900 font-semibold hover:bg-[#1ebe5b] transition-colors"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" /> Message on WhatsApp
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('contact_click', { channel: 'linkedin' })}
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-white/30 font-semibold hover:bg-white/10 transition-colors"
        >
          <Linkedin className="w-4 h-4" aria-hidden="true" /> LinkedIn
        </a>
        <a
          href={PROFILE.behance}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('contact_click', { channel: 'behance' })}
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-white/30 font-semibold hover:bg-white/10 transition-colors"
        >
          <BehanceIcon className="w-4 h-4" /> Behance
        </a>
        <ResumeButton
          source="contact"
          className="px-6 min-h-[48px] rounded-full border border-white/30 font-semibold hover:bg-white/10 transition-colors"
        />
      </div>

      <dl className="mt-14 grid gap-6 sm:grid-cols-3 border-t border-white/15 pt-10 text-slate-300">
        <div>
          <dt className="text-sm font-semibold text-white mb-1">Email</dt>
          <dd>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-white underline-offset-4 hover:underline break-all">
              {PROFILE.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-white mb-1">Phone &amp; WhatsApp</dt>
          <dd>
            <a
              href={PROFILE.phoneHref}
              onClick={() => track('contact_click', { channel: 'phone' })}
              className="inline-flex items-center gap-2 hover:text-white underline-offset-4 hover:underline"
            >
              <Phone className="w-4 h-4" aria-hidden="true" /> {PROFILE.phoneDisplay}
            </a>
          </dd>
          <dd className="mt-2">
            <a
              href={PROFILE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('contact_click', { channel: 'whatsapp' })}
              className="inline-flex items-center gap-2 hover:text-white underline-offset-4 hover:underline"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-white mb-1">Location</dt>
          <dd className="inline-flex items-center gap-2">
            <MapPin className="w-4 h-4" aria-hidden="true" /> {PROFILE.location}, India
          </dd>
        </div>
      </dl>

      <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center text-sm text-slate-400">
        <p>© 2026 Abhijith AK — UI/UX Designer, Kozhikode, Kerala.</p>
        <a
          href={PROFILE.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-colors"
        >
          <Instagram className="w-5 h-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  </footer>
);
