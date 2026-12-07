import {
  CheckCircle2,
  Download,
  FileText,
  Loader2,
  Lock,
  LogOut,
  Plus,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import { useSite } from '../context/SiteContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type {
  Article,
  CompanySettings,
  ContactMessage,
  Enquiry,
  PartnerItem,
  Project,
  ProjectCategory,
  ProjectStage,
  ServiceItem,
  TeamMember,
  TestimonialItem,
} from '../types';

type AdminTab = 'enquiries' | 'projects' | 'services' | 'insights' | 'studio' | 'contact';

interface AdminOverview {
  enquiries: Enquiry[];
  contactMessages: ContactMessage[];
  projects: Project[];
  services: ServiceItem[];
  company: CompanySettings;
  team: TeamMember[];
  partners: PartnerItem[];
  testimonials: TestimonialItem[];
  articles: Article[];
}

const PROJECT_STAGES: ProjectStage[] = [
  'Concept Development (CGI)',
  'Work in Progress',
  'Finished Piece',
];

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Sculptures',
  'Murals',
  'Concept Developments',
];

export function AdminPage() {
  useDocumentMeta('Studio CMS — BINEY WILSON CONSULT', 'Authorised administrator content management system.');

  const { adminToken, setAdminToken, refresh: refreshPublicSite } = useSite();
  const [authStatus, setAuthStatus] = useState<{
    envPasscodeConfigured: boolean;
    claimed: boolean;
    authenticated: boolean;
  } | null>(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<AdminTab>('enquiries');
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [analysingEnquiryId, setAnalysingEnquiryId] = useState<number | null>(null);

  // Project Editor State
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [collectionReport, setCollectionReport] = useState<{
    variant: 'full' | 'thumb';
    matchedCount: number;
    unmatched: string[];
  } | null>(null);

  // Article Editor State
  const [editingArticle, setEditingArticle] = useState<Partial<Article> | null>(null);

  // Company / Contact Editor State
  const [companyDraft, setCompanyDraft] = useState<CompanySettings | null>(null);

  // Team / Partner / Testimonial Quick Add
  const [newTeam, setNewTeam] = useState({ name: '', role: '', department: 'Creative Team', bio: '' });
  const [newPartner, setNewPartner] = useState({ name: '', sector: '' });
  const [newTestimonial, setNewTestimonial] = useState({
    quote: '',
    author_name: '',
    author_role: '',
    organization: '',
  });

  const authHeaders = useCallback(
    (extra: Record<string, string> = {}) => ({
      ...extra,
      ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {}),
    }),
    [adminToken]
  );

  const [staticHostingMode, setStaticHostingMode] = useState(false);

  const fetchAuthStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/auth/status', {
        headers: {
          Accept: 'application/json',
          ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {}),
        },
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        setStaticHostingMode(true);
        return;
      }
      const json = await res.json();
      setStaticHostingMode(false);
      setAuthStatus(json);
    } catch {
      setStaticHostingMode(true);
    }
  }, [adminToken]);

  const loadOverview = useCallback(async () => {
    if (!adminToken) return;
    setLoadingData(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/admin/overview', {
        headers: authHeaders(),
      });
      if (res.status === 401) {
        setAdminToken(null);
        return;
      }
      const json = (await res.json()) as AdminOverview;
      setOverview(json);
      setCompanyDraft(json.company);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load CMS data.');
    } finally {
      setLoadingData(false);
    }
  }, [adminToken, authHeaders, setAdminToken]);

  useEffect(() => {
    void fetchAuthStatus();
  }, [fetchAuthStatus]);

  useEffect(() => {
    if (adminToken) {
      void loadOverview();
    }
  }, [adminToken, loadOverview]);

  const flashNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 4000);
  };

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passwordInput.length < 8) {
      setAuthError('Password must be at least 8 characters long.');
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/auth/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Unable to claim administrator access.');
      setAdminToken(json.token);
      setPasswordInput('');
      setConfirmPasswordInput('');
      await fetchAuthStatus();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Setup failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Authentication failed.');
      setAdminToken(json.token);
      setPasswordInput('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const uploadMediaFiles = async (fileList: FileList | null): Promise<string[]> => {
    if (!fileList || fileList.length === 0) return [];
    setUploadingMedia(true);
    try {
      const formData = new FormData();
      Array.from(fileList).forEach((f) => formData.append('files', f));
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: authHeaders(),
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Media upload failed.');
      return json.urls as string[];
    } finally {
      setUploadingMedia(false);
    }
  };

  const uploadCollectionBatch = async (fileList: FileList | null, variant: 'full' | 'thumb') => {
    if (!fileList || fileList.length === 0) return;
    setUploadingMedia(true);
    setErrorMsg(null);
    setCollectionReport(null);
    try {
      const formData = new FormData();
      formData.append('variant', variant);
      Array.from(fileList).forEach((f) => formData.append('files', f));
      const res = await fetch('/api/admin/upload-collection', {
        method: 'POST',
        headers: authHeaders(),
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Collection batch upload failed.');
      const matched = (json.matched as { filename: string }[]) || [];
      const unmatched = (json.unmatched as string[]) || [];
      setCollectionReport({ variant, matchedCount: matched.length, unmatched });
      flashNotice(`Uploaded & matched ${matched.length} ${variant === 'full' ? 'full-size' : 'thumbnail'} sculpture images.`);
      await loadOverview();
      await refreshPublicSite();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Collection upload failed.');
    } finally {
      setUploadingMedia(false);
    }
  };

  const downloadEnquiryFile = async (fileId: number, originalName: string) => {
    const res = await fetch(`/api/admin/enquiries/files/${fileId}`, {
      headers: authHeaders(),
    });
    if (!res.ok) {
      setErrorMsg('Unable to download supporting document.');
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = originalName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleUpdateEnquiry = async (id: number, status: string, admin_notes: string) => {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: 'PATCH',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ status, admin_notes }),
    });
    if (res.ok) {
      flashNotice('Enquiry record updated.');
      await loadOverview();
    }
  };

  const handleAnalyseEnquiry = async (id: number) => {
    setAnalysingEnquiryId(id);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/admin/gemini/analyse-enquiry/${id}`, {
        method: 'POST',
        headers: authHeaders(),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Unable to generate technical memo.');
      flashNotice('Technical consultancy memo generated.');
      await loadOverview();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Analysis failed.');
    } finally {
      setAnalysingEnquiryId(null);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    const isEdit = Boolean(editingProject.id);
    const url = isEdit ? `/api/admin/projects/${editingProject.id}` : '/api/admin/projects';
    const method = isEdit ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(editingProject),
    });
    if (res.ok) {
      setEditingProject(null);
      flashNotice(isEdit ? 'Project case study updated.' : 'New project case study published.');
      await loadOverview();
      await refreshPublicSite();
    } else {
      const j = await res.json();
      setErrorMsg(j.error || 'Failed to save project.');
    }
  };

  const handleDeleteProject = async (id: number) => {
    const res = await fetch(`/api/admin/projects/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (res.ok) {
      flashNotice('Project deleted.');
      await loadOverview();
      await refreshPublicSite();
    }
  };

  const handleSaveService = async (service: ServiceItem) => {
    const res = await fetch(`/api/admin/services/${service.id}`, {
      method: 'PUT',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(service),
    });
    if (res.ok) {
      flashNotice(`Service "${service.title}" updated.`);
      await loadOverview();
      await refreshPublicSite();
    }
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle) return;
    const isEdit = Boolean(editingArticle.id);
    const url = isEdit ? `/api/admin/articles/${editingArticle.id}` : '/api/admin/articles';
    const res = await fetch(url, {
      method: isEdit ? 'PUT' : 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(editingArticle),
    });
    if (res.ok) {
      setEditingArticle(null);
      flashNotice(isEdit ? 'Journal article updated.' : 'Journal article published.');
      await loadOverview();
      await refreshPublicSite();
    }
  };

  const handleDeleteArticle = async (id: number) => {
    const res = await fetch(`/api/admin/articles/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (res.ok) {
      flashNotice('Article deleted.');
      await loadOverview();
      await refreshPublicSite();
    }
  };

  const handleSaveCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyDraft) return;
    const res = await fetch('/api/admin/company', {
      method: 'PUT',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(companyDraft),
    });
    if (res.ok) {
      flashNotice('Studio & contact settings saved.');
      await loadOverview();
      await refreshPublicSite();
    }
  };

  // Unauthenticated Auth Gate
  if (!adminToken) {
    const needsFirstRunClaim = authStatus && !authStatus.envPasscodeConfigured && !authStatus.claimed;

    return (
      <div className="pt-28 pb-24 bg-[#F5F3EF] min-h-screen flex items-center justify-center px-5">
        <div className="w-full max-w-md bg-white border border-[#B8B6B0]/60 p-8 sm:p-10 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1B4D38]">
              <Lock className="w-3.5 h-3.5" />
              Authorised Access Only
            </div>
            <h1 className="font-serif text-3xl text-[#171717]">
              {needsFirstRunClaim ? 'Claim Studio CMS Access' : 'BINEY WILSON CONSULT CMS'}
            </h1>
            <p className="text-sm text-[#171717]/70 leading-relaxed">
              {needsFirstRunClaim
                ? 'First-run setup: establish the primary administrator password to manage projects, enquiries, and studio records.'
                : 'Enter your administrator credentials to review commission enquiries and manage site content.'}
            </p>
          </div>

          {staticHostingMode ? (
            <div className="p-4 bg-[#ECE8E0] border border-[#B8B6B0]/60 space-y-3 text-sm text-[#171717]/85">
              <p>
                This website is currently running in <strong>static hosting mode</strong>. All public
                pages, sculptures, murals, concept developments, and partner records are active,
                while live CMS editing requires the Node.js backend server.
              </p>
              <a
                href="/"
                className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#1B4D38] underline underline-offset-4"
              >
                Return to Website
              </a>
            </div>
          ) : (
            <>
              {authError && (
                <div className="p-3 bg-red-50 border border-red-300 text-xs text-red-800">{authError}</div>
              )}

          {needsFirstRunClaim ? (
            <form onSubmit={handleClaim} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5">
                  Create Administrator Password (min 8 chars)
                </label>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full border border-[#B8B6B0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1B4D38]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5">
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  className="w-full border border-[#B8B6B0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1B4D38]"
                />
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 text-xs font-semibold uppercase tracking-[0.12em] bg-[#171717] text-[#F5F3EF] hover:bg-[#1B4D38] disabled:opacity-60"
              >
                {authLoading ? 'Securing Studio CMS...' : 'Claim & Enter Studio CMS'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5">
                  Administrator Password
                </label>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full border border-[#B8B6B0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1B4D38]"
                />
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 text-xs font-semibold uppercase tracking-[0.12em] bg-[#171717] text-[#F5F3EF] hover:bg-[#1B4D38] disabled:opacity-60"
              >
                {authLoading ? 'Verifying...' : 'Sign In to Studio CMS'}
              </button>
            </form>
          )}
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-24 bg-[#F5F3EF] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#B8B6B0]/60 pb-6">
          <div>
            <p className="text-xs font-sans font-semibold tracking-[0.18em] uppercase text-[#1B4D38]">
              Administrator Workspace
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#171717]">
              BINEY WILSON CONSULT — Studio CMS
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setAdminToken(null)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] border border-[#171717]/30 text-[#171717] hover:bg-[#171717] hover:text-[#F5F3EF] self-start sm:self-auto"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#B8B6B0]/50 pb-4">
          {(
            [
              ['enquiries', `Commission Enquiries (${overview?.enquiries.length || 0})`],
              ['projects', `Projects & Case Studies (${overview?.projects.length || 0})`],
              ['services', `Services (${overview?.services.length || 0})`],
              ['insights', `Insights & Journal (${overview?.articles.length || 0})`],
              ['studio', 'Company, Team, Partners & Testimonials'],
              ['contact', 'Contact & Location Settings'],
            ] as [AdminTab, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                tab === key
                  ? 'bg-[#171717] text-[#F5F3EF]'
                  : 'bg-white border border-[#B8B6B0]/50 text-[#171717]/80 hover:border-[#171717]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {notice && (
          <div className="p-3.5 bg-white border border-[#1B4D38] flex items-center gap-2 text-sm text-[#171717]">
            <CheckCircle2 className="w-4 h-4 text-[#1B4D38]" />
            <span>{notice}</span>
          </div>
        )}
        {errorMsg && (
          <div className="p-3.5 bg-red-50 border border-red-300 text-sm text-red-800">{errorMsg}</div>
        )}

        {loadingData || !overview ? (
          <div className="py-16 flex items-center gap-3 text-sm text-[#171717]/70">
            <Loader2 className="w-5 h-5 animate-spin text-[#1B4D38]" />
            Loading consultancy database...
          </div>
        ) : (
          <>
            {/* TAB 1: ENQUIRIES & CONTACT MESSAGES */}
            {tab === 'enquiries' && (
              <div className="space-y-10">
                <div className="space-y-4">
                  <h2 className="font-serif text-2xl text-[#171717]">
                    Project Commission Enquiries
                  </h2>
                  {overview.enquiries.length === 0 ? (
                    <p className="p-8 bg-white border border-[#B8B6B0]/50 text-sm text-[#171717]/70">
                      No project commission enquiries have been submitted yet.
                    </p>
                  ) : (
                    <div className="space-y-6">
                      {overview.enquiries.map((enq) => (
                        <EnquiryCard
                          key={enq.id}
                          enquiry={enq}
                          analysing={analysingEnquiryId === enq.id}
                          onSave={handleUpdateEnquiry}
                          onAnalyse={handleAnalyseEnquiry}
                          onDownloadFile={downloadEnquiryFile}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-4 pt-6 border-t border-[#B8B6B0]/50">
                  <h2 className="font-serif text-2xl text-[#171717]">
                    General Contact Messages ({overview.contactMessages.length})
                  </h2>
                  {overview.contactMessages.length === 0 ? (
                    <p className="p-6 bg-white border border-[#B8B6B0]/50 text-sm text-[#171717]/70">
                      No general contact messages received yet.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {overview.contactMessages.map((m) => (
                        <div key={m.id} className="bg-white border border-[#B8B6B0]/50 p-5 space-y-2">
                          <div className="flex justify-between text-xs text-[#171717]/60">
                            <span>{m.organization || 'Individual'}</span>
                            <span className="font-mono tabular-nums">{m.created_at}</span>
                          </div>
                          <h3 className="font-serif text-xl text-[#171717]">{m.subject}</h3>
                          <p className="text-xs text-[#1B4D38]">
                            {m.name} · {m.email}
                          </p>
                          <p className="text-sm text-[#171717]/80">{m.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PROJECTS CRUD */}
            {tab === 'projects' && (
              <div className="space-y-8">
                {/* Bulk Upload Studio Collection WebPs */}
                <div className="bg-white border border-[#B8B6B0]/60 p-6 space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1B4D38]">
                      Studio Sculpture Collection · Auto-Matcher
                    </p>
                    <h2 className="font-serif text-2xl text-[#171717]">
                      Bulk Upload <code className="font-mono text-lg">webp/</code> &amp;{' '}
                      <code className="font-mono text-lg">webp-560/</code> Image Packs
                    </h2>
                    <p className="text-xs sm:text-sm text-[#171717]/75 max-w-3xl leading-relaxed">
                      Select multiple files named with the catalog stems (e.g.{' '}
                      <code className="font-mono">01-seated-figure.webp</code> through{' '}
                      <code className="font-mono">16-green-public-sculpture.webp</code>) to attach them
                      automatically to the 18 catalogued sculpture records.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-1">
                    <label className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171717] text-[#F5F3EF] hover:bg-[#1B4D38] text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>
                        {uploadingMedia ? 'Uploading...' : 'Upload Full-Size WebPs (1122 × 1402)'}
                      </span>
                      <input
                        type="file"
                        multiple
                        accept=".webp,.png,.jpg,.jpeg,image/webp,image/png,image/jpeg"
                        disabled={uploadingMedia}
                        className="sr-only"
                        onChange={(e) => {
                          void uploadCollectionBatch(e.target.files, 'full');
                          e.target.value = '';
                        }}
                      />
                    </label>

                    <label className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F5F3EF] border border-[#B8B6B0] hover:border-[#171717] text-[#171717] text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5 text-[#1B4D38]" />
                      <span>Upload Thumbnails (560 × 700, Optional)</span>
                      <input
                        type="file"
                        multiple
                        accept=".webp,.png,.jpg,.jpeg,image/webp,image/png,image/jpeg"
                        disabled={uploadingMedia}
                        className="sr-only"
                        onChange={(e) => {
                          void uploadCollectionBatch(e.target.files, 'thumb');
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>

                  {collectionReport && (
                    <div className="p-3.5 bg-[#F5F3EF] border border-[#B8B6B0]/50 text-xs space-y-1">
                      <p className="font-semibold text-[#171717]">
                        {collectionReport.matchedCount}{' '}
                        {collectionReport.variant === 'full' ? 'full-size' : 'thumbnail'} file(s) matched and
                        published to the portfolio.
                      </p>
                      {collectionReport.unmatched.length > 0 && (
                        <p className="text-[#1B4D38]">
                          Unmatched filenames (verify filename stem matches slug):{' '}
                          {collectionReport.unmatched.join(', ')}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl text-[#171717]">Portfolio Case Studies</h2>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProject({
                        title: '',
                        category: 'Sculptures',
                        is_public_work: false,
                        client_institution: '',
                        location: '',
                        year: String(new Date().getFullYear()),
                        brief_summary: '',
                        background: '',
                        creative_brief: '',
                        artistic_concept: '',
                        design_development: '',
                        materials_techniques: '',
                        fabrication_execution: '',
                        installation_process: '',
                        final_work: '',
                        hero_image: '/assets/aistudio/c07-gold-monument-night_f3653ae8.webp',
                        thumbnail_image: '',
                        alt_text: '',
                        source_photo: '',
                        review_note: '',
                        priority_review: false,
                        is_studio_cutout: false,
                        aspect_ratio: '4/3',
                        project_stage: 'Finished Piece',
                        gallery_images: [],
                        behind_the_scenes_images: [],
                        video_url: '',
                        featured: true,
                        is_placeholder: false,
                        display_order: overview.projects.length + 1,
                      })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] bg-[#1B4D38] text-[#F5F3EF] hover:bg-[#133828]"
                  >
                    <Plus className="w-4 h-4" />
                    Add New Project
                  </button>
                </div>

                {editingProject && (
                  <form
                    onSubmit={handleSaveProject}
                    className="bg-white border border-[#171717]/30 p-6 sm:p-8 space-y-6"
                  >
                    <div className="flex items-center justify-between border-b border-[#B8B6B0]/50 pb-4">
                      <h3 className="font-serif text-2xl text-[#171717]">
                        {editingProject.id ? 'Edit Case Study' : 'New Project Case Study'}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setEditingProject(null)}
                        className="text-xs uppercase tracking-[0.1em] text-[#171717]/70 hover:text-[#171717]"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs uppercase mb-1">Title *</label>
                        <input
                          required
                          value={editingProject.title || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase mb-1">Division *</label>
                        <select
                          value={editingProject.category || 'Sculptures'}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              category: e.target.value as ProjectCategory,
                            })
                          }
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                        >
                          {PROJECT_CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs uppercase mb-1">Client / Institution</label>
                        <input
                          value={editingProject.client_institution || ''}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, client_institution: e.target.value })
                          }
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase mb-1">Location</label>
                        <input
                          value={editingProject.location || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase mb-1">Year</label>
                        <input
                          value={editingProject.year || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, year: e.target.value })}
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase mb-1">Production Stage *</label>
                        <select
                          value={editingProject.project_stage || 'Finished Piece'}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              project_stage: e.target.value as ProjectStage,
                            })
                          }
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                        >
                          {PROJECT_STAGES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs uppercase mb-1">Video URL or Uploaded Video</label>
                        <input
                          value={editingProject.video_url || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, video_url: e.target.value })}
                          placeholder="https://... or upload video below"
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                        />
                      </div>
                    </div>

                    {/* Media Uploaders */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-[#F5F3EF] border border-[#B8B6B0]/50">
                      <div>
                        <label className="block text-xs uppercase mb-1">Hero Image Path / Upload</label>
                        <input
                          value={editingProject.hero_image || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, hero_image: e.target.value })}
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm bg-white mb-2"
                        />
                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B4D38] cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{uploadingMedia ? 'Uploading...' : 'Upload Hero Photo'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={async (e) => {
                              const urls = await uploadMediaFiles(e.target.files);
                              if (urls[0]) setEditingProject({ ...editingProject, hero_image: urls[0] });
                            }}
                          />
                        </label>
                      </div>

                      <div>
                        <label className="block text-xs uppercase mb-1">
                          Upload Multiple Gallery Images or Video
                        </label>
                        <div className="flex flex-wrap gap-3 pt-1">
                          <label className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-[#B8B6B0] text-xs cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#1B4D38]" />
                            <span>Add Gallery Photos</span>
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              className="sr-only"
                              onChange={async (e) => {
                                const urls = await uploadMediaFiles(e.target.files);
                                if (urls.length > 0) {
                                  setEditingProject({
                                    ...editingProject,
                                    gallery_images: [...(editingProject.gallery_images || []), ...urls],
                                  });
                                }
                              }}
                            />
                          </label>
                          <label className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-[#B8B6B0] text-xs cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#1B4D38]" />
                            <span>Upload Project Video</span>
                            <input
                              type="file"
                              accept="video/*"
                              className="sr-only"
                              onChange={async (e) => {
                                const urls = await uploadMediaFiles(e.target.files);
                                if (urls[0]) setEditingProject({ ...editingProject, video_url: urls[0] });
                              }}
                            />
                          </label>
                        </div>
                        <p className="text-xs text-[#171717]/60 mt-2">
                          Gallery items: {(editingProject.gallery_images || []).length}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {(
                        [
                          ['brief_summary', 'Brief Summary'],
                          ['background', 'Project Background'],
                          ['creative_brief', 'The Creative Brief'],
                          ['artistic_concept', 'Artistic Concept'],
                          ['design_development', 'Design Development'],
                          ['materials_techniques', 'Materials & Techniques'],
                          ['fabrication_execution', 'Fabrication & Execution'],
                          ['installation_process', 'Installation Process'],
                          ['final_work', 'Final Completed Work'],
                        ] as [keyof Project, string][]
                      ).map(([field, label]) => (
                        <div key={field}>
                          <label className="block text-xs uppercase mb-1">{label}</label>
                          <textarea
                            rows={3}
                            value={String(editingProject[field] || '')}
                            onChange={(e) =>
                              setEditingProject({ ...editingProject, [field]: e.target.value })
                            }
                            className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-[#F5F3EF] border border-[#B8B6B0]/50">
                      <div>
                        <label className="block text-xs uppercase mb-1">Thumbnail Image Path (560 × 700, Optional)</label>
                        <input
                          value={editingProject.thumbnail_image || ''}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, thumbnail_image: e.target.value })
                          }
                          placeholder="/webp-560/..."
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase mb-1">Source Photo Filename</label>
                        <input
                          value={editingProject.source_photo || ''}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, source_photo: e.target.value })
                          }
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase mb-1">Accessible Alt Text</label>
                        <input
                          value={editingProject.alt_text || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, alt_text: e.target.value })}
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase mb-1">Studio Review Note</label>
                        <input
                          value={editingProject.review_note || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, review_note: e.target.value })}
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm bg-white"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-6">
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={Boolean(editingProject.featured)}
                          onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                        />
                        Featured on Homepage
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={Boolean(editingProject.is_studio_cutout)}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              is_studio_cutout: e.target.checked,
                              aspect_ratio: e.target.checked ? '4/5' : '4/3',
                            })
                          }
                        />
                        Studio Cutout Presentation (4:5 Warm Plaster)
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={Boolean(editingProject.priority_review)}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, priority_review: e.target.checked })
                          }
                        />
                        Priority Fidelity Review
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={Boolean(editingProject.is_public_work)}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, is_public_work: e.target.checked })
                          }
                        />
                        Public Work (Civic / Outdoor Commission)
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={Boolean(editingProject.is_placeholder)}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, is_placeholder: e.target.checked })
                          }
                        />
                        Mark as Placeholder Concept
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="px-7 py-3 text-xs font-semibold uppercase tracking-[0.12em] bg-[#171717] text-[#F5F3EF] hover:bg-[#1B4D38]"
                    >
                      Save Case Study
                    </button>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {overview.projects.map((p) => (
                    <div key={p.id} className="bg-white border border-[#B8B6B0]/50 p-5 flex justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-xs uppercase tracking-[0.08em] text-[#1B4D38]">
                          {p.project_stage || 'Finished Piece'} · {p.category}
                          {p.is_studio_cutout ? ' · Studio Cutout' : ''}
                          {p.priority_review ? ' · Priority Review' : ''}
                        </p>
                        <h3 className="font-serif text-xl text-[#171717]">{p.title}</h3>
                        <p className="text-xs text-[#171717]/65">
                          {p.location} {p.source_photo ? `· ${p.source_photo}` : ''}
                        </p>
                      </div>
                      <div className="flex items-start gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingProject(p)}
                          className="px-3 py-1.5 text-xs uppercase border border-[#B8B6B0] hover:border-[#171717]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(p.id)}
                          aria-label={`Delete ${p.title}`}
                          className="p-1.5 text-red-700 hover:bg-red-50 border border-transparent hover:border-red-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: SERVICES */}
            {tab === 'services' && (
              <div className="space-y-6">
                <h2 className="font-serif text-2xl text-[#171717]">Edit Consultancy Services</h2>
                <div className="space-y-6">
                  {overview.services.map((svc) => (
                    <ServiceEditorCard
                      key={svc.id}
                      service={svc}
                      onSave={handleSaveService}
                      onUploadBanner={uploadMediaFiles}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: INSIGHTS & JOURNAL */}
            {tab === 'insights' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl text-[#171717]">Insights & Journal Articles</h2>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingArticle({
                        title: '',
                        category: 'Contemporary Sculpture',
                        published_at: new Date().toISOString().slice(0, 10),
                        read_time: '5 min read',
                        excerpt: '',
                        content: '',
                        cover_image: '/assets/aistudio/c07-gold-monument-night_f3653ae8.webp',
                        author: 'BINEY WILSON CONSULT Editorial',
                      })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] bg-[#1B4D38] text-[#F5F3EF]"
                  >
                    <Plus className="w-4 h-4" />
                    Publish Article
                  </button>
                </div>

                {editingArticle && (
                  <form
                    onSubmit={handleSaveArticle}
                    className="bg-white border border-[#171717]/30 p-6 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase mb-1">Article Title *</label>
                        <input
                          required
                          value={editingArticle.title || ''}
                          onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase mb-1">Topic Category</label>
                        <input
                          value={editingArticle.category || ''}
                          onChange={(e) => setEditingArticle({ ...editingArticle, category: e.target.value })}
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase mb-1">Publish Date</label>
                        <input
                          type="date"
                          value={editingArticle.published_at || ''}
                          onChange={(e) =>
                            setEditingArticle({ ...editingArticle, published_at: e.target.value })
                          }
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase mb-1">Read Time</label>
                        <input
                          value={editingArticle.read_time || ''}
                          onChange={(e) => setEditingArticle({ ...editingArticle, read_time: e.target.value })}
                          className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs uppercase mb-1">Excerpt</label>
                      <textarea
                        rows={2}
                        value={editingArticle.excerpt || ''}
                        onChange={(e) => setEditingArticle({ ...editingArticle, excerpt: e.target.value })}
                        className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase mb-1">Full Essay Content</label>
                      <textarea
                        rows={6}
                        value={editingArticle.content || ''}
                        onChange={(e) => setEditingArticle({ ...editingArticle, content: e.target.value })}
                        className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="submit"
                        className="px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] bg-[#171717] text-[#F5F3EF]"
                      >
                        Save Article
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingArticle(null)}
                        className="px-6 py-2.5 text-xs uppercase border border-[#B8B6B0]"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-3">
                  {overview.articles.map((art) => (
                    <div key={art.id} className="bg-white border border-[#B8B6B0]/50 p-5 flex justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase text-[#1B4D38]">
                          {art.category} · {art.published_at}
                        </p>
                        <h3 className="font-serif text-xl text-[#171717]">{art.title}</h3>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingArticle(art)}
                          className="px-3 py-1.5 text-xs uppercase border border-[#B8B6B0]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteArticle(art.id)}
                          className="p-1.5 text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: COMPANY, TEAM, PARTNERS, TESTIMONIALS */}
            {tab === 'studio' && companyDraft && (
              <div className="space-y-12">
                <form onSubmit={handleSaveCompany} className="bg-white border border-[#B8B6B0]/50 p-6 space-y-5">
                  <h2 className="font-serif text-2xl text-[#171717]">Company Profile & Philosophy</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase mb-1">Our Story</label>
                      <textarea
                        rows={4}
                        value={companyDraft.our_story}
                        onChange={(e) => setCompanyDraft({ ...companyDraft, our_story: e.target.value })}
                        className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase mb-1">Our Philosophy</label>
                      <textarea
                        rows={4}
                        value={companyDraft.philosophy}
                        onChange={(e) => setCompanyDraft({ ...companyDraft, philosophy: e.target.value })}
                        className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase mb-1">Our Vision</label>
                      <textarea
                        rows={3}
                        value={companyDraft.vision}
                        onChange={(e) => setCompanyDraft({ ...companyDraft, vision: e.target.value })}
                        className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase mb-1">Our Mission</label>
                      <textarea
                        rows={3}
                        value={companyDraft.mission}
                        onChange={(e) => setCompanyDraft({ ...companyDraft, mission: e.target.value })}
                        className="w-full border border-[#B8B6B0] px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] bg-[#171717] text-[#F5F3EF]"
                  >
                    Save Company Information
                  </button>
                </form>

                {/* Team Management */}
                <div className="bg-white border border-[#B8B6B0]/50 p-6 space-y-5">
                  <h2 className="font-serif text-2xl text-[#171717]">Team & Collaborator Profiles</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {overview.team.map((m) => (
                      <div key={m.id} className="border border-[#B8B6B0]/40 p-4 space-y-2">
                        <p className="text-xs uppercase text-[#1B4D38]">{m.department}</p>
                        <p className="font-serif text-lg">{m.name}</p>
                        <p className="text-xs text-[#171717]/70">{m.role}</p>
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch(`/api/admin/team/${m.id}`, {
                              method: 'DELETE',
                              headers: authHeaders(),
                            });
                            await loadOverview();
                            await refreshPublicSite();
                          }}
                          className="text-xs text-red-700 underline"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-4 border-t border-[#B8B6B0]/40">
                    <input
                      placeholder="Full Name"
                      value={newTeam.name}
                      onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
                      className="border border-[#B8B6B0] px-3 py-2 text-sm"
                    />
                    <input
                      placeholder="Role / Title"
                      value={newTeam.role}
                      onChange={(e) => setNewTeam({ ...newTeam, role: e.target.value })}
                      className="border border-[#B8B6B0] px-3 py-2 text-sm"
                    />
                    <select
                      value={newTeam.department}
                      onChange={(e) => setNewTeam({ ...newTeam, department: e.target.value })}
                      className="border border-[#B8B6B0] px-3 py-2 text-sm"
                    >
                      <option value="Leadership">Leadership</option>
                      <option value="Creative Team">Creative Team</option>
                      <option value="Collaborators">Collaborators</option>
                    </select>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!newTeam.name) return;
                        await fetch('/api/admin/team', {
                          method: 'POST',
                          headers: authHeaders({ 'Content-Type': 'application/json' }),
                          body: JSON.stringify({ ...newTeam, is_placeholder: false }),
                        });
                        setNewTeam({ name: '', role: '', department: 'Creative Team', bio: '' });
                        await loadOverview();
                        await refreshPublicSite();
                      }}
                      className="px-4 py-2 text-xs font-semibold uppercase bg-[#171717] text-[#F5F3EF]"
                    >
                      Add Profile
                    </button>
                  </div>
                </div>

                {/* Partner Logos */}
                <div className="bg-white border border-[#B8B6B0]/50 p-6 space-y-5">
                  <h2 className="font-serif text-2xl text-[#171717]">Client & Partner Logos</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {overview.partners.map((pt) => (
                      <div key={pt.id} className="border border-[#B8B6B0]/40 p-4 flex justify-between gap-3">
                        <div>
                          <p className="font-serif text-lg">{pt.name}</p>
                          <p className="text-xs text-[#171717]/65">{pt.sector}</p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch(`/api/admin/partners/${pt.id}`, {
                              method: 'DELETE',
                              headers: authHeaders(),
                            });
                            await loadOverview();
                            await refreshPublicSite();
                          }}
                          className="text-xs text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#B8B6B0]/40">
                    <input
                      placeholder="Partner / Institution Name"
                      value={newPartner.name}
                      onChange={(e) => setNewPartner({ ...newPartner, name: e.target.value })}
                      className="border border-[#B8B6B0] px-3 py-2 text-sm"
                    />
                    <input
                      placeholder="Sector (e.g. Architecture, Municipal)"
                      value={newPartner.sector}
                      onChange={(e) => setNewPartner({ ...newPartner, sector: e.target.value })}
                      className="border border-[#B8B6B0] px-3 py-2 text-sm"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        if (!newPartner.name) return;
                        await fetch('/api/admin/partners', {
                          method: 'POST',
                          headers: authHeaders({ 'Content-Type': 'application/json' }),
                          body: JSON.stringify({ ...newPartner, is_placeholder: false }),
                        });
                        setNewPartner({ name: '', sector: '' });
                        await loadOverview();
                        await refreshPublicSite();
                      }}
                      className="px-4 py-2 text-xs font-semibold uppercase bg-[#171717] text-[#F5F3EF]"
                    >
                      Add Partner
                    </button>
                  </div>
                </div>

                {/* Testimonials */}
                <div className="bg-white border border-[#B8B6B0]/50 p-6 space-y-5">
                  <h2 className="font-serif text-2xl text-[#171717]">Client Testimonials</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {overview.testimonials.map((tm) => (
                      <div key={tm.id} className="border border-[#B8B6B0]/40 p-4 space-y-2">
                        <p className="text-sm italic">“{tm.quote}”</p>
                        <p className="text-xs text-[#171717]/70">
                          {tm.author_name} · {tm.author_role}, {tm.organization}
                        </p>
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch(`/api/admin/testimonials/${tm.id}`, {
                              method: 'DELETE',
                              headers: authHeaders(),
                            });
                            await loadOverview();
                            await refreshPublicSite();
                          }}
                          className="text-xs text-red-700 underline"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#B8B6B0]/40">
                    <input
                      placeholder="Author Name"
                      value={newTestimonial.author_name}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, author_name: e.target.value })}
                      className="border border-[#B8B6B0] px-3 py-2 text-sm"
                    />
                    <input
                      placeholder="Role & Organisation"
                      value={newTestimonial.organization}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, organization: e.target.value })}
                      className="border border-[#B8B6B0] px-3 py-2 text-sm"
                    />
                    <textarea
                      placeholder="Verified client quote"
                      value={newTestimonial.quote}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })}
                      className="sm:col-span-2 border border-[#B8B6B0] px-3 py-2 text-sm"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        if (!newTestimonial.quote) return;
                        await fetch('/api/admin/testimonials', {
                          method: 'POST',
                          headers: authHeaders({ 'Content-Type': 'application/json' }),
                          body: JSON.stringify({ ...newTestimonial, is_placeholder: false }),
                        });
                        setNewTestimonial({ quote: '', author_name: '', author_role: '', organization: '' });
                        await loadOverview();
                        await refreshPublicSite();
                      }}
                      className="px-4 py-2 text-xs font-semibold uppercase bg-[#171717] text-[#F5F3EF] justify-self-start"
                    >
                      Publish Testimonial
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 6: CONTACT & MAP SETTINGS */}
            {tab === 'contact' && companyDraft && (
              <form onSubmit={handleSaveCompany} className="bg-white border border-[#B8B6B0]/50 p-6 sm:p-8 space-y-6">
                <h2 className="font-serif text-2xl text-[#171717]">
                  Contact Directory, Socials & Google Maps Location
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase mb-1">Company Email</label>
                    <input
                      value={companyDraft.email}
                      onChange={(e) => setCompanyDraft({ ...companyDraft, email: e.target.value })}
                      className="w-full border border-[#B8B6B0] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase mb-1">Business Telephone</label>
                    <input
                      value={companyDraft.telephone}
                      onChange={(e) => setCompanyDraft({ ...companyDraft, telephone: e.target.value })}
                      className="w-full border border-[#B8B6B0] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase mb-1">Office Address</label>
                    <input
                      value={companyDraft.office_address}
                      onChange={(e) => setCompanyDraft({ ...companyDraft, office_address: e.target.value })}
                      className="w-full border border-[#B8B6B0] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase mb-1">Business Location Label</label>
                    <input
                      value={companyDraft.business_location}
                      onChange={(e) =>
                        setCompanyDraft({ ...companyDraft, business_location: e.target.value })
                      }
                      className="w-full border border-[#B8B6B0] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase mb-1">
                      Google Maps Search Query / Coordinates (activates Map Embed)
                    </label>
                    <input
                      placeholder="e.g. Osu, Accra, Ghana or 5.5600,-0.1790"
                      value={companyDraft.map_embed_query}
                      onChange={(e) => setCompanyDraft({ ...companyDraft, map_embed_query: e.target.value })}
                      className="w-full border border-[#B8B6B0] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase mb-1">Office Hours</label>
                    <input
                      value={companyDraft.office_hours}
                      onChange={(e) => setCompanyDraft({ ...companyDraft, office_hours: e.target.value })}
                      className="w-full border border-[#B8B6B0] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase mb-1">LinkedIn URL</label>
                    <input
                      value={companyDraft.linkedin_url}
                      onChange={(e) => setCompanyDraft({ ...companyDraft, linkedin_url: e.target.value })}
                      className="w-full border border-[#B8B6B0] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase mb-1">Instagram URL</label>
                    <input
                      value={companyDraft.instagram_url}
                      onChange={(e) => setCompanyDraft({ ...companyDraft, instagram_url: e.target.value })}
                      className="w-full border border-[#B8B6B0] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase mb-1">Facebook URL</label>
                    <input
                      value={companyDraft.facebook_url}
                      onChange={(e) => setCompanyDraft({ ...companyDraft, facebook_url: e.target.value })}
                      className="w-full border border-[#B8B6B0] px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-7 py-3 text-xs font-semibold uppercase tracking-[0.12em] bg-[#171717] text-[#F5F3EF] hover:bg-[#1B4D38]"
                >
                  Save Contact & Location Settings
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function EnquiryCard({
  enquiry,
  analysing,
  onSave,
  onAnalyse,
  onDownloadFile,
}: {
  enquiry: Enquiry;
  analysing: boolean;
  onSave: (id: number, status: string, notes: string) => Promise<void>;
  onAnalyse: (id: number) => Promise<void>;
  onDownloadFile: (fileId: number, originalName: string) => Promise<void>;
}) {
  const [status, setStatus] = useState(enquiry.status);
  const [notes, setNotes] = useState(enquiry.admin_notes);

  return (
    <div className="bg-white border border-[#B8B6B0]/60 p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#B8B6B0]/40 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.08em]">
            <span className="font-mono text-[#1B4D38] font-semibold">{enquiry.reference_code}</span>
            <span aria-hidden="true">·</span>
            <span>{enquiry.project_category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-[#171717]/60">{enquiry.created_at}</span>
          </div>
          <h3 className="font-serif text-2xl text-[#171717]">{enquiry.project_title}</h3>
          <p className="text-sm text-[#171717]/75">
            {enquiry.full_name} ({enquiry.job_title || 'Representative'}) · {enquiry.company} ·{' '}
            {enquiry.email} · {enquiry.telephone}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as Enquiry['status'])}
            className="border border-[#B8B6B0] px-3 py-2 text-xs uppercase font-semibold bg-[#F5F3EF]"
          >
            <option value="New">New</option>
            <option value="In Review">In Review</option>
            <option value="Proposal Issued">Proposal Issued</option>
            <option value="Archived">Archived</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs bg-[#F5F3EF] p-4">
        <div>
          <span className="uppercase text-[#171717]/60 block">Location</span>
          <span className="text-sm text-[#171717]">{enquiry.project_location}</span>
        </div>
        <div>
          <span className="uppercase text-[#171717]/60 block">Dimensions / Scale</span>
          <span className="text-sm text-[#171717]">{enquiry.approximate_dimensions || '—'}</span>
        </div>
        <div>
          <span className="uppercase text-[#171717]/60 block">Budget Range</span>
          <span className="text-sm text-[#171717]">{enquiry.budget_range || '—'}</span>
        </div>
        <div>
          <span className="uppercase text-[#171717]/60 block">Materials / Environment</span>
          <span className="text-sm text-[#171717]">
            {[enquiry.preferred_materials, enquiry.installation_environment].filter(Boolean).join(' · ') || '—'}
          </span>
        </div>
      </div>

      <p className="text-sm text-[#171717]/85 leading-relaxed">{enquiry.project_description}</p>

      {enquiry.files.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.1em] text-[#171717]/65">
            Uploaded Supporting Documents
          </p>
          <div className="flex flex-wrap gap-2">
            {enquiry.files.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => onDownloadFile(f.id, f.original_name)}
                className="inline-flex items-center gap-2 px-3 py-2 text-xs bg-[#F5F3EF] border border-[#B8B6B0] hover:border-[#1B4D38]"
              >
                <FileText className="w-3.5 h-3.5 text-[#1B4D38]" />
                <span>{f.original_name}</span>
                <Download className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>
      )}

      {enquiry.ai_brief_summary && (
        <div className="p-4 bg-[#D8D0C4]/35 border border-[#B8B6B0]/60 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1B4D38]">
            Internal Technical Scope Assessment
          </p>
          <pre className="whitespace-pre-wrap font-sans text-xs text-[#171717]/85 leading-relaxed">
            {enquiry.ai_brief_summary}
          </pre>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Internal consultancy review notes..."
          className="flex-1 border border-[#B8B6B0] px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={() => onSave(enquiry.id, status, notes)}
          className="px-5 py-2 text-xs font-semibold uppercase tracking-[0.1em] bg-[#171717] text-[#F5F3EF] hover:bg-[#1B4D38]"
        >
          Save Status
        </button>
        <button
          type="button"
          disabled={analysing}
          onClick={() => onAnalyse(enquiry.id)}
          className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold uppercase tracking-[0.1em] border border-[#1B4D38] text-[#1B4D38] hover:bg-[#1B4D38] hover:text-[#F5F3EF] disabled:opacity-50"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {analysing ? 'Analysing...' : 'Analyse Technical Scope'}
        </button>
      </div>
    </div>
  );
}

function ServiceEditorCard({
  service,
  onSave,
  onUploadBanner,
}: {
  service: ServiceItem;
  onSave: (service: ServiceItem) => Promise<void>;
  onUploadBanner: (files: FileList | null) => Promise<string[]>;
}) {
  const [draft, setDraft] = useState(service);

  return (
    <div className="bg-white border border-[#B8B6B0]/50 p-6 space-y-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-[#1B4D38]">Discipline {draft.number_index}</span>
        <button
          type="button"
          onClick={() => onSave(draft)}
          className="px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] bg-[#171717] text-[#F5F3EF] hover:bg-[#1B4D38]"
        >
          Save Service
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          className="border border-[#B8B6B0] px-3 py-2 text-sm font-medium"
        />
        <input
          value={draft.subtitle}
          onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
          className="border border-[#B8B6B0] px-3 py-2 text-sm"
        />
        <textarea
          rows={2}
          value={draft.summary}
          onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
          className="border border-[#B8B6B0] px-3 py-2 text-sm"
        />
        <textarea
          rows={2}
          value={draft.full_description}
          onChange={(e) => setDraft({ ...draft, full_description: e.target.value })}
          className="border border-[#B8B6B0] px-3 py-2 text-sm"
        />
      </div>
      <div className="flex items-center gap-4">
        <input
          value={draft.banner_image}
          onChange={(e) => setDraft({ ...draft, banner_image: e.target.value })}
          className="flex-1 border border-[#B8B6B0] px-3 py-2 text-xs"
        />
        <label className="inline-flex items-center gap-2 px-3 py-2 border border-[#B8B6B0] text-xs cursor-pointer">
          <Upload className="w-3.5 h-3.5 text-[#1B4D38]" />
          <span>Upload Banner</span>
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={async (e) => {
              const urls = await onUploadBanner(e.target.files);
              if (urls[0]) setDraft({ ...draft, banner_image: urls[0] });
            }}
          />
        </label>
      </div>
    </div>
  );
}
