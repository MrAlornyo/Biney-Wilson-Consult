import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';

export function Footer() {
  const { data } = useSite();
  const company = data?.company;
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    company?.linkedin_url ? { label: 'LinkedIn', url: company.linkedin_url } : null,
    company?.instagram_url ? { label: 'Instagram', url: company.instagram_url } : null,
    company?.facebook_url ? { label: 'Facebook', url: company.facebook_url } : null,
    ...(company?.other_social || []),
  ].filter((item): item is { label: string; url: string } => Boolean(item && item.url));

  return (
    <footer className="bg-[#0F261D] text-[#F5F3EF] border-t border-[#C9A24D]/25">
      <div className="bwc-container py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-[#C9A24D]/20">
          {/* Brand Statement */}
          <div className="lg:col-span-5 space-y-6">
            <Link
              to="/"
              className="inline-flex items-center gap-4 font-display text-2xl sm:text-3xl tracking-[0.14em] uppercase text-[#F5F3EF] focus-visible:outline-2 focus-visible:outline-[#D4AF5A]"
            >
              <img
                src="/assets/aistudio/Refined_Gold_BWC_Emblem-3_1335cbe7.webp"
                alt="BWC Emblem"
                className="w-14 h-14 object-cover border border-[#C9A24D]/65 shrink-0"
              />
              <span>{company?.company_name || 'BINEY WILSON CONSULT'}</span>
            </Link>
            <p className="text-xs font-sans uppercase tracking-[0.18em] text-[#D4AF5A]">
              Est. 2001 · Accra, Ghana
            </p>
            <p className="font-serif text-xl sm:text-2xl italic text-[#D8D0C4] leading-snug max-w-md">
              “Transforming Spaces. Shaping Experiences. Creating Landmarks.”
            </p>
            <p className="text-sm text-[#D8D0C4]/85 max-w-md leading-relaxed">
              Ghanaian sculptural and fine art practice led by Principal Sculptor Yaw Nkunim,
              specialising in monumental public art, large-scale murals, diplomatic commissions, and
              BWC Prisms.
            </p>
            <div className="pt-2">
              <Link
                to="/commission"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase border border-[#D4AF5A]/70 text-[#F5F3EF] hover:bg-[#D4AF5A] hover:text-[#0F261D] transition-colors"
              >
                Discuss a Commission
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-xs font-sans font-semibold tracking-[0.18em] uppercase text-[#D4AF5A]">
              Consultancy
            </h3>
            <ul className="space-y-3 text-sm text-[#D8D0C4]">
              <li>
                <Link to="/work" className="hover:text-[#F5F3EF] transition-colors">
                  Projects Archive
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#F5F3EF] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/approach" className="hover:text-[#F5F3EF] transition-colors">
                  Studio &amp; Process
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F5F3EF] transition-colors">
                  About Us &amp; Founder
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-[#F5F3EF] transition-colors">
                  Journal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F5F3EF] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Channels & Social */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="text-xs font-sans font-semibold tracking-[0.18em] uppercase text-[#D4AF5A]">
              Commission Enquiries
            </h3>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-xs text-[#D8D0C4]/70">Email</dt>
                <dd className="text-[#F5F3EF] mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                  {(company?.email || 'yawnkunim@ymail.com | alornyobright28@gmail.com')
                    .split('|')
                    .map((item) => item.trim())
                    .filter(Boolean)
                    .map((addr, idx) => (
                      <span key={addr} className="inline-flex items-center gap-2">
                        {idx > 0 && <span className="text-[#D8D0C4]/50" aria-hidden="true">|</span>}
                        <a href={`mailto:${addr}`} className="hover:text-[#D4AF5A] transition-colors">
                          {addr}
                        </a>
                      </span>
                    ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#D8D0C4]/70">Telephone / WhatsApp</dt>
                <dd className="text-[#F5F3EF] mt-0.5 tabular-nums">
                  {company?.telephone || '+233 (0) 24 894 4657 | +233 (0) 59 207 6889'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#D8D0C4]/70">Location</dt>
                <dd className="text-[#D8D0C4] mt-0.5">
                  {company?.office_address || 'Accra, Ghana'}
                </dd>
              </div>
            </dl>

            <div className="pt-2">
              <p className="text-xs text-[#D8D0C4]/70 mb-2">Channels</p>
              {socialLinks.length > 0 ? (
                <div className="flex flex-wrap gap-5 text-sm">
                  {socialLinks.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D8D0C4] hover:text-[#D4AF5A] underline underline-offset-4"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#D8D0C4]/65">
                  LinkedIn, Instagram &amp; Facebook configurable in Studio CMS.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D8D0C4]/75">
          <p className="tabular-nums">
            © {currentYear} BINEY WILSON CONSULT · Accra, Ghana. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="hover:text-[#D4AF5A] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#D4AF5A] transition-colors">
              Terms and Conditions
            </Link>
            <Link to="/admin" className="hover:text-[#D4AF5A] transition-colors">
              Studio CMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
