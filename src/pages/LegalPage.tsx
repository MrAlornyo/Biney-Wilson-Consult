import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';
  useDocumentMeta(
    `${isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'} — BINEY WILSON CONSULT`,
    `${isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'} governing BINEY WILSON CONSULT's digital platform and commission enquiries.`
  );

  return (
    <div className="pt-28 pb-24 bg-[#F5F3EF] text-[#171717]">
      <div className="bwc-container">
        <div className="max-w-[65ch] space-y-8">
          <div className="space-y-3 border-b border-[#B8B6B0]/50 pb-6">
            <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8F6B1E]">
              Legal Governance
            </p>
            <h1 className="bwc-page-title text-[#171717]">
              {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
            </h1>
          </div>

          {isPrivacy ? (
            <div className="space-y-5 font-serif text-[18px] text-[#171717]/85 leading-[1.75]">
              <p>
                BINEY WILSON CONSULT respects the confidentiality of institutional briefs, architectural
                drawings, tender specifications, and personal contact information submitted through our
                digital platform.
              </p>
              <h2 className="font-serif text-2xl text-[#171717] pt-3">
                Information Collected Through Project Enquiries
              </h2>
              <p>
                Details provided via the Discuss a Commission portal and Contact page—including client names,
                organisational roles, email addresses, telephone numbers, project descriptions, and uploaded
                supporting documents—are stored securely and reviewed solely by authorised consultancy
                directors for project evaluation and correspondence.
              </p>
              <h2 className="font-serif text-2xl text-[#171717] pt-3">Confidentiality &amp; Retention</h2>
              <p>
                We do not sell, rent, or distribute client project briefs or architectural files to
                unauthorised third parties. Supporting documents uploaded with commission enquiries are held in
                restricted server storage accessible only to authenticated studio administrators.
              </p>
            </div>
          ) : (
            <div className="space-y-5 font-serif text-[18px] text-[#171717]/85 leading-[1.75]">
              <p>
                By accessing this website, you agree to the following terms governing the digital presence of
                BINEY WILSON CONSULT.
              </p>
              <h2 className="font-serif text-2xl text-[#171717] pt-3">
                Intellectual Property &amp; Concept Documentation
              </h2>
              <p>
                All editorial copy, sculptural concepts, visual documentation, and consultancy frameworks
                published on this website remain the intellectual property of BINEY WILSON CONSULT unless
                explicitly stated otherwise. CGI architectural renders and concept visualisations are clearly
                labelled as Concept Development proposals.
              </p>
              <h2 className="font-serif text-2xl text-[#171717] pt-3">Commission Engagements</h2>
              <p>
                Submitting a project enquiry through this website initiates a consultative review and does not
                constitute a binding artistic commission contract. Formal project scopes, timelines,
                fabrication milestones, and fees are governed by executed written agreements.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
