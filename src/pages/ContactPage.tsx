import { ArrowRight, CheckCircle2, Loader2, MapPin } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ContactPage() {
  useDocumentMeta(
    'Contact Us — BINEY WILSON CONSULT',
    'Connect with BINEY WILSON CONSULT regarding large-scale sculptures, architectural murals, public art programmes, and creative consultancy in Ghana and internationally.'
  );

  const { data } = useSite();
  const company = data?.company;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);

  const socialLinks = [
    company?.linkedin_url ? { label: 'LinkedIn', url: company.linkedin_url } : null,
    company?.instagram_url ? { label: 'Instagram', url: company.instagram_url } : null,
    company?.facebook_url ? { label: 'Facebook', url: company.facebook_url } : null,
    ...(company?.other_social || []),
  ].filter((item): item is { label: string; url: string } => Boolean(item && item.url));

  const mapQuery = company?.map_embed_query?.trim();

  const buildMailtoHref = () => {
    const emails = (company?.email || 'yawnkunim@ymail.com | alornyobright28@gmail.com')
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const primary = emails[0] || 'yawnkunim@ymail.com';
    const cc = emails.slice(1).join(',');
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      organization ? `Organisation: ${organization}` : null,
      '',
      message,
    ].filter((line): line is string => line !== null);
    const params = new URLSearchParams();
    if (cc) params.set('cc', cc);
    params.set('subject', `[BINEY WILSON CONSULT] ${subject}`);
    params.set('body', bodyLines.join('\n'));
    return `mailto:${primary}?${params.toString()}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFallbackMailto(null);
    if (!name || !email || !subject || !message) {
      setError('Please complete your name, email, subject, and message.');
      return;
    }
    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, organization, subject, message }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        const href = buildMailtoHref();
        setFallbackMailto(href);
        setSent(true);
        return;
      }
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Unable to send message.');
      }
      setSent(true);
      setName('');
      setEmail('');
      setOrganization('');
      setSubject('');
      setMessage('');
    } catch (err) {
      if (err instanceof TypeError) {
        const href = buildMailtoHref();
        setFallbackMailto(href);
        setSent(true);
      } else {
        setError(err instanceof Error ? err.message : 'Unable to send message.');
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="pt-20 bg-[#F5F3EF] text-[#171717]">
      <section className="bg-[#0F261D] text-[#F5F3EF] py-20 lg:py-24 border-b border-[#C9A24D]/25">
        <div className="bwc-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-[#D4AF5A]">
              Contact &amp; Studio Directory · Est. 2001
            </p>
            <h1 className="bwc-page-title text-[#F5F3EF]">
              Consultations, Press &amp; Institutional Enquiries
            </h1>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              to="/commission"
              className="inline-flex items-center gap-2.5 px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase bg-[#1B4D38] border border-[#C9A24D]/55 text-[#F5F3EF] hover:bg-[#133828] transition-colors"
            >
              Discuss a Commission
              <ArrowRight className="w-4 h-4 text-[#D4AF5A]" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 border-b border-[#B8B6B0]/40">
        <div className="bwc-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Corporate Contact Directory */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8F6B1E]">
                Brand Identity &amp; Studio Details
              </p>
              <h2 className="bwc-section-heading text-[#171717]">Direct Channels</h2>
            </div>

            <dl className="divide-y divide-[#B8B6B0]/50 border-t border-b border-[#B8B6B0]/50">
              <div className="py-4">
                <dt className="text-xs uppercase tracking-[0.12em] text-[#171717]/60">
                  Enquiries &amp; Commissions Email
                </dt>
                <dd className="text-base text-[#171717] mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                  {(company?.email || 'yawnkunim@ymail.com | alornyobright28@gmail.com')
                    .split('|')
                    .map((item) => item.trim())
                    .filter(Boolean)
                    .map((addr, idx) => (
                      <span key={addr} className="inline-flex items-center gap-2">
                        {idx > 0 && <span className="text-[#171717]/40" aria-hidden="true">|</span>}
                        <a
                          href={`mailto:${addr}`}
                          className="hover:text-[#1B4D38] underline underline-offset-4 decoration-[#C9A24D]"
                        >
                          {addr}
                        </a>
                      </span>
                    ))}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs uppercase tracking-[0.12em] text-[#171717]/60">
                  Telephone / WhatsApp
                </dt>
                <dd className="text-base text-[#171717] mt-1 tabular-nums">
                  {company?.telephone || '+233 (0) 24 894 4657 | +233 (0) 59 207 6889'}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs uppercase tracking-[0.12em] text-[#171717]/60">
                  Principal Studio Location
                </dt>
                <dd className="text-base text-[#171717] mt-1">
                  {company?.office_address || 'Accra, Ghana'}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs uppercase tracking-[0.12em] text-[#171717]/60">
                  Practice Heritage
                </dt>
                <dd className="text-base text-[#171717] mt-1">
                  {company?.business_location || 'Accra, Ghana — 25 Years Shaping Public & Private Spaces'}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs uppercase tracking-[0.12em] text-[#171717]/60">Office Hours</dt>
                <dd className="text-base text-[#171717] mt-1">{company?.office_hours}</dd>
              </div>
              <div className="py-4">
                <dt className="text-xs uppercase tracking-[0.12em] text-[#171717]/60">
                  Social Platforms
                </dt>
                <dd className="mt-2">
                  {socialLinks.length > 0 ? (
                    <div className="flex flex-wrap gap-4 text-sm">
                      {socialLinks.map((s) => (
                        <a
                          key={s.label}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-4 text-[#171717] hover:text-[#1B4D38]"
                        >
                          {s.label}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <span className="text-sm text-[#171717]/60">
                      Social channels coordinated via studio correspondence.
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </div>

          {/* General Enquiry Form */}
          <div className="lg:col-span-7 bg-[#ECE8E0] border border-[#B8B6B0]/60 p-8 sm:p-10 space-y-6">
            <div className="space-y-2">
              <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#1B4D38]">
                General Correspondence
              </p>
              <h2 className="bwc-section-heading text-[#171717]">Send a Message</h2>
              <p className="text-sm text-[#171717]/75 max-w-[55ch]">
                For formal project briefs with architectural drawings and budgets, use the{' '}
                <Link to="/commission" className="text-[#1B4D38] underline underline-offset-4">
                  Discuss a Commission
                </Link>{' '}
                portal.
              </p>
            </div>

            {sent && (
              <div className="p-4 bg-white border border-[#1B4D38]/40 space-y-3 text-sm text-[#171717]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1B4D38] shrink-0 mt-0.5" />
                  <span>
                    {fallbackMailto
                      ? 'Your message has been prepared for direct email delivery to our studio inbox.'
                      : 'Your message has been logged in our consultancy inbox. We will respond shortly.'}
                  </span>
                </div>
                {fallbackMailto && (
                  <div className="pl-8">
                    <a
                      href={fallbackMailto}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] bg-[#1B4D38] text-[#F5F3EF] hover:bg-[#133828] transition-colors"
                    >
                      Open Pre-Filled Email Draft
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            )}

            {error && (
              <div className="p-4 bg-red-50 border border-red-300 text-sm text-red-800">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cName" className="block text-xs uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="cName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                  />
                </div>
                <div>
                  <label htmlFor="cEmail" className="block text-xs uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                    Email Address *
                  </label>
                  <input
                    id="cEmail"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cOrg" className="block text-xs uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                    Organisation / Institution
                  </label>
                  <input
                    id="cOrg"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                  />
                </div>
                <div>
                  <label htmlFor="cSubject" className="block text-xs uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                    Subject *
                  </label>
                  <input
                    id="cSubject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cMsg" className="block text-xs uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                  Message *
                </label>
                <textarea
                  id="cMsg"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="min-h-[44px] inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#1B4D38] text-[#F5F3EF] hover:bg-[#133828] disabled:opacity-60 transition-colors"
              >
                {sending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Google Maps Section (rendered when location query is provided) */}
      <section className="py-16 lg:py-20">
        <div className="bwc-container space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#1B4D38]">
                Studio Location Map
              </p>
              <h2 className="font-serif text-3xl text-[#171717] mt-1">
                {company?.business_location}
              </h2>
            </div>
          </div>

          {mapQuery ? (
            <div className="w-full h-[380px] border border-[#B8B6B0]/60 overflow-hidden bg-[#D8D0C4]">
              <iframe
                title="BINEY WILSON CONSULT Office Map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : (
            <div className="border border-[#B8B6B0]/60 bg-[#ECE8E0] p-12 text-center space-y-3">
              <MapPin className="w-6 h-6 text-[#1B4D38] mx-auto" />
              <p className="font-serif text-2xl text-[#171717]">
                Studio Visits by Appointment — Accra, Ghana
              </p>
              <p className="text-sm text-[#171717]/70 max-w-lg mx-auto">
                Direct directions and workshop coordinates are shared upon scheduling a studio
                consultation via email or telephone.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
