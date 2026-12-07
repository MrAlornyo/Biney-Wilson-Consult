import { CheckCircle2, FileText, Loader2, Sparkles, Upload, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const PROJECT_CATEGORIES = [
  'Sculpture',
  'Monumental Art',
  'Public Art',
  'Murals',
  'Architectural Art',
  'Installations',
  'Corporate Commissions',
  'BWC Prisms',
  'Experimental Works',
];

const BUDGET_RANGES = [
  'Under GHS 150,000 / USD 10,000',
  'GHS 150,000 – 500,000 / USD 10,000 – 35,000',
  'GHS 500,000 – 1,500,000 / USD 35,000 – 100,000',
  'GHS 1,500,000 – 5,000,000 / USD 100,000 – 350,000',
  'Above GHS 5,000,000 / USD 350,000+',
  'To Be Determined During Consultation',
];

interface StructuredBrief {
  suggested_title: string;
  suggested_category: string;
  refined_description: string;
  intended_purpose: string;
  recommended_materials: string;
  technical_considerations: string[];
  estimated_timeline_note: string;
}

export function CommissionPage() {
  useDocumentMeta(
    'Discuss a Commission — BINEY WILSON CONSULT',
    'Submit a formal project commission enquiry for monumental sculptures, architectural murals, public art installations, or creative placemaking.'
  );

  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'Monumental Art';

  // Form State
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');

  const [projectTitle, setProjectTitle] = useState('');
  const [projectCategory, setProjectCategory] = useState(
    PROJECT_CATEGORIES.includes(initialCategory) ? initialCategory : 'Monumental Art'
  );
  const [projectLocation, setProjectLocation] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [intendedPurpose, setIntendedPurpose] = useState('');
  const [approximateDimensions, setApproximateDimensions] = useState('');
  const [installationEnvironment, setInstallationEnvironment] = useState('');
  const [preferredMaterials, setPreferredMaterials] = useState('');
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[2]);
  const [commencementDate, setCommencementDate] = useState('');
  const [completionDate, setCompletionDate] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);

  const [files, setFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    reference_code: string;
    uploaded_count: number;
    mailto_href?: string;
    attached_names?: string[];
  } | null>(null);

  // Brief Structuring Assistant State
  const [roughNotes, setRoughNotes] = useState('');
  const [structuring, setStructuring] = useState(false);
  const [structureError, setStructureError] = useState<string | null>(null);
  const [structuredBrief, setStructuredBrief] = useState<StructuredBrief | null>(null);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && PROJECT_CATEGORIES.includes(cat)) {
      setProjectCategory(cat);
    }
  }, [searchParams]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const incoming = Array.from(e.target.files);
    const combined = [...files, ...incoming].slice(0, 6);
    setFiles(combined);
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleStructureBrief = async () => {
    setStructureError(null);
    if (roughNotes.trim().length < 15) {
      setStructureError('Enter a short summary of your site, scale, or artistic ambition (at least 15 characters).');
      return;
    }
    setStructuring(true);
    try {
      const res = await fetch('/api/gemini/brief-architect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          notes: roughNotes,
          environment: installationEnvironment,
          location: projectLocation,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'Automated brief drafting is unavailable in static hosting mode. Please complete the commission brief form below directly.'
        );
      }
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Unable to structure commission brief.');
      }
      setStructuredBrief(json as StructuredBrief);
    } catch (err) {
      setStructureError(err instanceof Error ? err.message : 'Error structuring brief.');
    } finally {
      setStructuring(false);
    }
  };

  const applyStructuredBrief = () => {
    if (!structuredBrief) return;
    if (!projectTitle) setProjectTitle(structuredBrief.suggested_title);
    if (PROJECT_CATEGORIES.includes(structuredBrief.suggested_category)) {
      setProjectCategory(structuredBrief.suggested_category);
    }
    setProjectDescription(structuredBrief.refined_description);
    setIntendedPurpose(structuredBrief.intended_purpose);
    setPreferredMaterials(structuredBrief.recommended_materials);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!fullName || !company || !email || !telephone || !projectTitle || !projectLocation || !projectDescription) {
      setSubmitError('Please complete all required Client Information and Project Information fields.');
      return;
    }
    if (!consentGiven) {
      setSubmitError('Please confirm permission for BINEY WILSON CONSULT to contact you regarding this enquiry.');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('full_name', fullName);
      formData.append('company', company);
      formData.append('job_title', jobTitle);
      formData.append('email', email);
      formData.append('telephone', telephone);
      formData.append('project_title', projectTitle);
      formData.append('project_category', projectCategory);
      formData.append('project_location', projectLocation);
      formData.append('project_description', projectDescription);
      formData.append('intended_purpose', intendedPurpose);
      formData.append('approximate_dimensions', approximateDimensions);
      formData.append('installation_environment', installationEnvironment);
      formData.append('preferred_materials', preferredMaterials);
      formData.append('budget_range', budgetRange);
      formData.append('commencement_date', commencementDate);
      formData.append('completion_date', completionDate);
      formData.append('consent_given', consentGiven ? 'true' : 'false');

      for (const file of files) {
        formData.append('documents', file);
      }

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        const refCode = `BWC-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`;
        const summaryLines = [
          `Reference: ${refCode}`,
          `Client: ${fullName}${jobTitle ? ` (${jobTitle})` : ''}`,
          `Company / Institution: ${company}`,
          `Email: ${email} | Telephone: ${telephone}`,
          '',
          `Project Title: ${projectTitle}`,
          `Category: ${projectCategory}`,
          `Location: ${projectLocation}`,
          `Budget Range: ${budgetRange}`,
          approximateDimensions ? `Approximate Dimensions: ${approximateDimensions}` : null,
          installationEnvironment ? `Environment: ${installationEnvironment}` : null,
          preferredMaterials ? `Preferred Materials: ${preferredMaterials}` : null,
          commencementDate || completionDate
            ? `Schedule: ${commencementDate || 'TBD'} to ${completionDate || 'TBD'}`
            : null,
          '',
          'Project Description:',
          projectDescription,
          intendedPurpose ? `\nIntended Purpose:\n${intendedPurpose}` : null,
        ].filter((line): line is string => line !== null);
        const params = new URLSearchParams({
          cc: 'alornyobright28@gmail.com',
          subject: `[Commission Brief ${refCode}] ${projectTitle}`,
          body: summaryLines.join('\n'),
        });
        setConfirmation({
          reference_code: refCode,
          uploaded_count: files.length,
          mailto_href: `mailto:yawnkunim@ymail.com?${params.toString()}`,
          attached_names: files.map((f) => f.name),
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Enquiry submission failed. Please review your entries.');
      }

      setConfirmation({
        reference_code: json.reference_code,
        uploaded_count: json.uploaded_count || 0,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-20 bg-[#F5F3EF] text-[#171717]">
      {/* Header */}
      <section className="bg-[#0F261D] text-[#F5F3EF] py-20 lg:py-24 border-b border-[#C9A24D]/25">
        <div className="bwc-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-[#D4AF5A]">
              Commission Enquiry · Est. 2001
            </p>
            <h1 className="bwc-page-title text-[#F5F3EF]">
              Let’s Discuss Your Next Project
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="font-serif text-base sm:text-lg text-[#D8D0C4] leading-relaxed max-w-[42ch]">
              Whether you are planning a monumental sculpture, architectural mural, diplomatic installation,
              or bespoke BWC Prisms crystal commission, share the parameters of your brief.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="bwc-container">
          {confirmation ? (
            <div className="max-w-3xl mx-auto bg-[#F5F3EF] border border-[#171717]/20 p-10 sm:p-14 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1B4D38]">
                <CheckCircle2 className="w-5 h-5" />
                Commission Enquiry Recorded
              </div>
              <h2 className="bwc-section-heading text-[#171717]">
                Thank You. Your Project Dossier Has Been Received.
              </h2>
              <p className="font-serif text-[17px] text-[#171717]/80 leading-relaxed max-w-[60ch]">
                {confirmation.mailto_href
                  ? 'Your commission dossier has been formatted for direct email submission to yawnkunim@ymail.com (cc: alornyobright28@gmail.com). Select the button below to open your email client and send your brief.'
                  : `Your commission enquiry and ${confirmation.uploaded_count} supporting document(s) have been securely archived for review by BINEY WILSON CONSULT’s senior project directors.`}
              </p>
              {confirmation.mailto_href && confirmation.attached_names && confirmation.attached_names.length > 0 && (
                <p className="text-xs font-sans text-[#171717]/75 bg-[#ECE8E0]/60 p-4 border border-[#B8B6B0]/50">
                  Please attach your selected reference file(s) directly to the email draft:{' '}
                  <span className="font-medium text-[#171717]">
                    {confirmation.attached_names.join(', ')}
                  </span>
                </p>
              )}
              <div className="p-5 bg-[#ECE8E0] border border-[#B8B6B0]/60 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.12em] text-[#171717]/70">
                  Reference Code
                </span>
                <span className="font-sans text-base font-semibold text-[#171717] tabular-nums">
                  {confirmation.reference_code}
                </span>
              </div>
              {confirmation.mailto_href && (
                <div>
                  <a
                    href={confirmation.mailto_href}
                    className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#1B4D38] text-[#F5F3EF] hover:bg-[#133828] transition-colors"
                  >
                    Send Commission Brief via Email
                  </a>
                </div>
              )}
              <button
                type="button"
                onClick={() => {
                  setConfirmation(null);
                  setFullName('');
                  setCompany('');
                  setJobTitle('');
                  setEmail('');
                  setTelephone('');
                  setProjectTitle('');
                  setProjectLocation('');
                  setProjectDescription('');
                  setIntendedPurpose('');
                  setApproximateDimensions('');
                  setInstallationEnvironment('');
                  setPreferredMaterials('');
                  setCommencementDate('');
                  setCompletionDate('');
                  setFiles([]);
                  setConsentGiven(false);
                }}
                className="min-h-[44px] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] bg-[#171717] text-[#F5F3EF] hover:bg-[#1B4D38] transition-colors"
              >
                Submit Another Commission Enquiry
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Sidebar: Brief Structuring Studio + Procurement Notes */}
              <aside className="lg:col-span-4 space-y-8">
                <div className="bg-[#ECE8E0] border border-[#B8B6B0]/60 p-7 space-y-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1B4D38]">
                    <Sparkles className="w-4 h-4" />
                    Commission Brief Studio
                  </div>
                  <h2 className="font-serif text-2xl text-[#171717]">
                    Drafting an Early-Stage Concept?
                  </h2>
                  <p className="text-sm text-[#171717]/75 leading-relaxed">
                    Describe your site, architectural vision, or rough goals below to structure material
                    recommendations, purpose framing, and technical considerations you can apply to the form.
                  </p>
                  <textarea
                    rows={4}
                    value={roughNotes}
                    onChange={(e) => setRoughNotes(e.target.value)}
                    placeholder="Example: An outdoor bronze and stone landmark for a 40m civic roundabout in Accra, celebrating regional heritage..."
                    className="w-full bg-[#F5F3EF] border border-[#B8B6B0] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#1B4D38]"
                  />
                  {structureError && (
                    <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-2.5">
                      {structureError}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={handleStructureBrief}
                    disabled={structuring}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] bg-[#171717] text-[#F5F3EF] hover:bg-[#1B4D38] disabled:opacity-50 transition-colors"
                  >
                    {structuring ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Structuring Brief...
                      </>
                    ) : (
                      'Structure Brief Recommendations'
                    )}
                  </button>

                  {structuredBrief && (
                    <div className="pt-4 border-t border-[#B8B6B0]/60 space-y-3 text-sm">
                      <p className="font-serif text-lg text-[#171717]">
                        {structuredBrief.suggested_title}
                      </p>
                      <p className="text-xs uppercase tracking-[0.1em] text-[#1B4D38]">
                        Recommended Category: {structuredBrief.suggested_category}
                      </p>
                      <p className="text-xs text-[#171717]/80 leading-relaxed">
                        {structuredBrief.refined_description}
                      </p>
                      <div>
                        <p className="text-xs font-semibold text-[#171717] mb-1">
                          Technical Considerations:
                        </p>
                        <ul className="space-y-1 text-xs text-[#171717]/75">
                          {structuredBrief.technical_considerations.map((item) => (
                            <li key={item}>· {item}</li>
                          ))}
                        </ul>
                      </div>
                      <button
                        type="button"
                        onClick={applyStructuredBrief}
                        className="w-full min-h-[44px] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] bg-[#1B4D38] text-[#F5F3EF] hover:bg-[#133828]"
                      >
                        Apply Draft to Enquiry Form
                      </button>
                    </div>
                  )}
                </div>

                <div className="border border-[#B8B6B0]/50 p-7 space-y-3">
                  <h3 className="font-serif text-2xl text-[#171717]">Institutional Procurement</h3>
                  <p className="text-sm text-[#171717]/75 leading-relaxed">
                    We accommodate formal RFP/tender documentation, architectural BIM drawings, structural
                    coordination schedules, and phased institutional sign-offs.
                  </p>
                </div>
              </aside>

              {/* Main Enquiry Form */}
              <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-12" noValidate>
                {submitError && (
                  <div
                    role="alert"
                    className="p-4 bg-red-50 border border-red-300 text-sm text-red-800"
                  >
                    {submitError}
                  </div>
                )}

                {/* Section 1: Client Information */}
                <fieldset className="space-y-6">
                  <legend className="text-xs font-sans font-semibold tracking-[0.18em] uppercase text-[#1B4D38] pb-3 border-b border-[#B8B6B0]/60 w-full">
                    01. Client Information
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Company or Organisation *
                      </label>
                      <input
                        id="company"
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                    <div>
                      <label htmlFor="jobTitle" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Job Title or Position
                      </label>
                      <input
                        id="jobTitle"
                        type="text"
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="telephone" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Telephone Number *
                      </label>
                      <input
                        id="telephone"
                        type="tel"
                        required
                        value={telephone}
                        onChange={(e) => setTelephone(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Section 2: Project Information */}
                <fieldset className="space-y-6">
                  <legend className="text-xs font-sans font-semibold tracking-[0.18em] uppercase text-[#1B4D38] pb-3 border-b border-[#B8B6B0]/60 w-full">
                    02. Project Information
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="sm:col-span-2">
                      <label htmlFor="projectTitle" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Project Title *
                      </label>
                      <input
                        id="projectTitle"
                        type="text"
                        required
                        value={projectTitle}
                        onChange={(e) => setProjectTitle(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                    <div>
                      <label htmlFor="projectCategory" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Project Category *
                      </label>
                      <select
                        id="projectCategory"
                        value={projectCategory}
                        onChange={(e) => setProjectCategory(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      >
                        {PROJECT_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="projectLocation" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Project Location *
                      </label>
                      <input
                        id="projectLocation"
                        type="text"
                        required
                        placeholder="City, Region, Country"
                        value={projectLocation}
                        onChange={(e) => setProjectLocation(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="projectDescription" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Project Description *
                      </label>
                      <textarea
                        id="projectDescription"
                        required
                        rows={5}
                        value={projectDescription}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        className="w-full bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                    <div>
                      <label htmlFor="intendedPurpose" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Intended Purpose
                      </label>
                      <input
                        id="intendedPurpose"
                        type="text"
                        placeholder="Civic landmark, atrium centerpiece, facade identity..."
                        value={intendedPurpose}
                        onChange={(e) => setIntendedPurpose(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                    <div>
                      <label htmlFor="approximateDimensions" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Approximate Dimensions or Scale
                      </label>
                      <input
                        id="approximateDimensions"
                        type="text"
                        placeholder="e.g., 8m H × 4m W, or 180 sq.m wall elevation"
                        value={approximateDimensions}
                        onChange={(e) => setApproximateDimensions(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                    <div>
                      <label htmlFor="installationEnvironment" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Proposed Installation Environment
                      </label>
                      <input
                        id="installationEnvironment"
                        type="text"
                        placeholder="Exterior plaza, interior atrium, coastal facade..."
                        value={installationEnvironment}
                        onChange={(e) => setInstallationEnvironment(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                    <div>
                      <label htmlFor="preferredMaterials" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Preferred Materials (If Known)
                      </label>
                      <input
                        id="preferredMaterials"
                        type="text"
                        placeholder="Bronze, Corten steel, concrete, timber, mixed media..."
                        value={preferredMaterials}
                        onChange={(e) => setPreferredMaterials(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="budgetRange" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Estimated Budget Range
                      </label>
                      <select
                        id="budgetRange"
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      >
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="commencementDate" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Expected Commencement Date
                      </label>
                      <input
                        id="commencementDate"
                        type="date"
                        value={commencementDate}
                        onChange={(e) => setCommencementDate(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                    <div>
                      <label htmlFor="completionDate" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                        Expected Completion Date
                      </label>
                      <input
                        id="completionDate"
                        type="date"
                        value={completionDate}
                        onChange={(e) => setCompletionDate(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#B8B6B0] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4D38]"
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Section 3: Supporting Documents */}
                <fieldset className="space-y-5">
                  <legend className="text-xs font-sans font-semibold tracking-[0.18em] uppercase text-[#1B4D38] pb-3 border-b border-[#B8B6B0]/60 w-full">
                    03. Supporting Documents (Up to 6 Files · Max 10MB Each)
                  </legend>
                  <p className="text-sm text-[#171717]/75">
                    Attach reference photographs, architectural drawings, site plans, concept sketches, or
                    institutional project briefs (PDF, JPG, PNG, WEBP, DWG, DXF, DOC, DOCX, TXT).
                  </p>

                  <label className="flex flex-col items-center justify-center border border-dashed border-[#B8B6B0] bg-white/70 hover:bg-white p-8 cursor-pointer transition-colors">
                    <Upload className="w-6 h-6 text-[#1B4D38] mb-2" />
                    <span className="text-sm font-medium text-[#171717]">
                      Select Supporting Documents
                    </span>
                    <span className="text-xs text-[#171717]/60 mt-1">
                      PDF, Architectural Drawings, Site Photos, Briefs
                    </span>
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png,.webp,.dwg,.dxf,.doc,.docx,.txt"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>

                  {files.length > 0 && (
                    <ul className="divide-y divide-[#B8B6B0]/40 border border-[#B8B6B0]/50 bg-white">
                      {files.map((file, idx) => (
                        <li key={`${file.name}-${idx}`} className="px-4 py-3 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3 min-w-0">
                            <FileText className="w-4 h-4 text-[#1B4D38] shrink-0" />
                            <span className="text-sm text-[#171717] truncate">{file.name}</span>
                            <span className="text-xs font-sans text-[#171717]/55 tabular-nums shrink-0">
                              {(file.size / 1024).toFixed(0)} KB
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(idx)}
                            aria-label={`Remove ${file.name}`}
                            className="p-2 text-[#171717]/60 hover:text-red-700"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </fieldset>

                {/* Consent & Submit */}
                <div className="space-y-6 pt-4 border-t border-[#B8B6B0]/60">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentGiven}
                      onChange={(e) => setConsentGiven(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#1B4D38]"
                    />
                    <span className="text-sm text-[#171717]/80 leading-relaxed">
                      I confirm that BINEY WILSON CONSULT has permission to review these details and contact
                      me or my organisation regarding this project commission enquiry. *
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="min-h-[48px] inline-flex items-center justify-center gap-3 px-9 py-4 text-xs font-semibold tracking-[0.14em] uppercase bg-[#1B4D38] text-[#F5F3EF] hover:bg-[#133828] disabled:opacity-60 transition-colors"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting Commission Enquiry...
                      </>
                    ) : (
                      'SUBMIT PROJECT ENQUIRY'
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
