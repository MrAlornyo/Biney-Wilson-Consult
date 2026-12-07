import crypto from 'crypto';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import multer from 'multer';
import path from 'path';
import {
  claimFirstRunPassword,
  extractBearerToken,
  getAuthStatus,
  issueAdminToken,
  requireAdmin,
  verifyAdminPassword,
  verifyAdminToken,
} from './server/auth';
import {
  db,
  getAllArticles,
  getAllContactMessages,
  getAllEnquiries,
  getAllPartners,
  getAllProjects,
  getAllServices,
  getAllTeam,
  getAllTestimonials,
  getCompanySettings,
  initDatabase,
  mapProjectRow,
  mapServiceRow,
} from './server/db';
import { analyseEnquiryForAdmin, structureCommissionBrief } from './server/gemini';

dotenv.config();

initDatabase();

const PORT = Number(process.env.PORT || 3000);
const UPLOAD_ROOT = path.resolve(process.cwd(), 'uploads');
const ENQUIRY_UPLOAD_DIR = path.join(UPLOAD_ROOT, 'enquiries');
const MEDIA_UPLOAD_DIR = path.join(UPLOAD_ROOT, 'media');

for (const dir of [UPLOAD_ROOT, ENQUIRY_UPLOAD_DIR, MEDIA_UPLOAD_DIR]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

const ENQUIRY_ALLOWED_EXTS = new Set([
  '.pdf',
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.dwg',
  '.dxf',
  '.doc',
  '.docx',
  '.txt',
]);

const MEDIA_ALLOWED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.mp4', '.webm', '.mov']);

function makeStorage(targetDir: string) {
  return multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, targetDir),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const safeExt = ext.replace(/[^a-z0-9.]/g, '');
      cb(null, `${crypto.randomUUID()}${safeExt}`);
    },
  });
}

const enquiryUpload = multer({
  storage: makeStorage(ENQUIRY_UPLOAD_DIR),
  limits: { fileSize: 10 * 1024 * 1024, files: 6 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ENQUIRY_ALLOWED_EXTS.has(ext)) {
      cb(new Error(`Unsupported file type (${ext}). Allowed: PDF, JPG, PNG, WEBP, DWG, DXF, DOC, DOCX, TXT.`));
      return;
    }
    cb(null, true);
  },
});

const mediaUpload = multer({
  storage: makeStorage(MEDIA_UPLOAD_DIR),
  limits: { fileSize: 50 * 1024 * 1024, files: 10 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!MEDIA_ALLOWED_EXTS.has(ext)) {
      cb(new Error(`Unsupported media format (${ext}). Allowed: JPG, PNG, WEBP, MP4, WEBM, MOV.`));
      return;
    }
    cb(null, true);
  },
});

const collectionUpload = multer({
  storage: makeStorage(MEDIA_UPLOAD_DIR),
  limits: { fileSize: 20 * 1024 * 1024, files: 32 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!['.webp', '.png', '.jpg', '.jpeg'].includes(ext)) {
      cb(new Error(`Unsupported artwork image format (${ext}). Allowed: WEBP, PNG, JPG.`));
      return;
    }
    cb(null, true);
  },
});

function sanitizeSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `item-${Date.now()}`;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '2mb' }));

  // Serve uploaded public studio media safely (never enquiry documents)
  app.use('/uploads/media', express.static(MEDIA_UPLOAD_DIR));

  // Serve sculpture image collection directories (webp/ and webp-560/) when present
  app.use('/webp', express.static(path.resolve(process.cwd(), 'webp')));
  app.use('/webp', (_req: Request, res: Response) => {
    res.status(404).end();
  });
  app.use('/webp-560', express.static(path.resolve(process.cwd(), 'webp-560')));
  app.use('/webp-560', (_req: Request, res: Response) => {
    res.status(404).end();
  });

  // SEO: robots.txt & dynamic sitemap.xml
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const staticPaths = [
      '/',
      '/about',
      '/services',
      '/work',
      '/approach',
      '/commission',
      '/insights',
      '/contact',
    ];
    const servicePaths = getAllServices().map((s) => `/services/${s.slug}`);
    const projectPaths = getAllProjects().map((p) => `/work/${p.slug}`);
    const articlePaths = getAllArticles().map((a) => `/insights/${a.slug}`);
    const allPaths = [...staticPaths, ...servicePaths, ...projectPaths, ...articlePaths];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths
  .map(
    (p) => `  <url>
    <loc>${escapeXml(`${baseUrl}${p}`)}</loc>
    <changefreq>weekly</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>`;

    res.type('application/xml').send(xml);
  });

  // Public bootstrap & read endpoints
  app.get('/api/bootstrap', (_req: Request, res: Response) => {
    res.json({
      company: getCompanySettings(),
      services: getAllServices(),
      projects: getAllProjects(),
      team: getAllTeam(),
      partners: getAllPartners(),
      testimonials: getAllTestimonials(),
      articles: getAllArticles(),
    });
  });

  app.get('/api/projects', (_req: Request, res: Response) => {
    res.json(getAllProjects());
  });

  app.get('/api/projects/:slug', (req: Request, res: Response) => {
    const row = db.prepare('SELECT * FROM projects WHERE slug = ?').get(req.params.slug) as
      | Record<string, unknown>
      | undefined;
    if (!row) {
      res.status(404).json({ error: 'Project case study not found.' });
      return;
    }
    res.json(mapProjectRow(row));
  });

  app.get('/api/services', (_req: Request, res: Response) => {
    res.json(getAllServices());
  });

  app.get('/api/services/:slug', (req: Request, res: Response) => {
    const row = db.prepare('SELECT * FROM services WHERE slug = ?').get(req.params.slug) as
      | Record<string, unknown>
      | undefined;
    if (!row) {
      res.status(404).json({ error: 'Service not found.' });
      return;
    }
    res.json(mapServiceRow(row));
  });

  app.get('/api/articles', (_req: Request, res: Response) => {
    res.json(getAllArticles());
  });

  app.get('/api/articles/:slug', (req: Request, res: Response) => {
    const article = db.prepare('SELECT * FROM articles WHERE slug = ?').get(req.params.slug);
    if (!article) {
      res.status(404).json({ error: 'Article not found.' });
      return;
    }
    res.json(article);
  });

  // Gemini AI: Structure prospective commission brief
  app.post('/api/gemini/brief-architect', async (req: Request, res: Response) => {
    try {
      const notes = String(req.body?.notes || '').trim();
      const environment = String(req.body?.environment || '').trim();
      const location = String(req.body?.location || '').trim();

      if (notes.length < 15) {
        res.status(400).json({ error: 'Please enter at least 15 characters describing your vision or site context.' });
        return;
      }
      const structured = await structureCommissionBrief({ notes, environment, location });
      res.json(structured);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to structure brief at this time.';
      res.status(502).json({ error: message });
    }
  });

  // Project Commission Enquiry Submission (multipart with validation + transaction)
  app.post('/api/enquiries', (req: Request, res: Response) => {
    enquiryUpload.array('documents', 6)(req, res, (uploadErr: unknown) => {
      if (uploadErr) {
        const msg = uploadErr instanceof Error ? uploadErr.message : 'File upload failed.';
        res.status(400).json({ error: msg });
        return;
      }

      const files = (req.files as Express.Multer.File[] | undefined) || [];
      const cleanupUploadedFiles = () => {
        for (const f of files) {
          if (fs.existsSync(f.path)) {
            fs.unlinkSync(f.path);
          }
        }
      };

      try {
        const b = req.body as Record<string, string>;
        const full_name = (b.full_name || '').trim();
        const company = (b.company || '').trim();
        const job_title = (b.job_title || '').trim();
        const email = (b.email || '').trim();
        const telephone = (b.telephone || '').trim();
        const project_title = (b.project_title || '').trim();
        const project_category = (b.project_category || '').trim();
        const project_location = (b.project_location || '').trim();
        const project_description = (b.project_description || '').trim();
        const intended_purpose = (b.intended_purpose || '').trim();
        const approximate_dimensions = (b.approximate_dimensions || '').trim();
        const installation_environment = (b.installation_environment || '').trim();
        const preferred_materials = (b.preferred_materials || '').trim();
        const budget_range = (b.budget_range || '').trim();
        const commencement_date = (b.commencement_date || '').trim();
        const completion_date = (b.completion_date || '').trim();
        const consent_given = b.consent_given === 'true' || b.consent_given === '1';

        if (!full_name || !company || !email || !telephone || !project_title || !project_category || !project_location || !project_description) {
          cleanupUploadedFiles();
          res.status(400).json({ error: 'Please complete all required client and project fields.' });
          return;
        }
        if (!isValidEmail(email)) {
          cleanupUploadedFiles();
          res.status(400).json({ error: 'Please provide a valid corporate or institutional email address.' });
          return;
        }
        if (!consent_given) {
          cleanupUploadedFiles();
          res.status(400).json({ error: 'Consent to be contacted regarding this commission enquiry is required.' });
          return;
        }

        const reference_code = `BWC-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

        const insertTx = db.transaction(() => {
          const info = db
            .prepare(
              `INSERT INTO enquiries (
                reference_code, full_name, company, job_title, email, telephone,
                project_title, project_category, project_location, project_description,
                intended_purpose, approximate_dimensions, installation_environment,
                preferred_materials, budget_range, commencement_date, completion_date,
                consent_given
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
            )
            .run(
              reference_code,
              full_name,
              company,
              job_title,
              email,
              telephone,
              project_title,
              project_category,
              project_location,
              project_description,
              intended_purpose,
              approximate_dimensions,
              installation_environment,
              preferred_materials,
              budget_range,
              commencement_date,
              completion_date,
              1
            );

          const enquiryId = Number(info.lastInsertRowid);
          const fileStmt = db.prepare(
            `INSERT INTO enquiry_files (enquiry_id, original_name, stored_name, mime_type, file_size)
             VALUES (?, ?, ?, ?, ?)`
          );
          for (const f of files) {
            fileStmt.run(enquiryId, f.originalname, f.filename, f.mimetype, f.size);
          }
          return enquiryId;
        });

        const enquiryId = insertTx();
        res.status(201).json({
          success: true,
          id: enquiryId,
          reference_code,
          uploaded_count: files.length,
        });
      } catch (err) {
        cleanupUploadedFiles();
        const message = err instanceof Error ? err.message : 'Unable to save project enquiry.';
        res.status(500).json({ error: message });
      }
    });
  });

  // Contact Message Submission
  app.post('/api/contact', (req: Request, res: Response) => {
    const b = req.body as Record<string, string>;
    const name = (b.name || '').trim();
    const email = (b.email || '').trim();
    const organization = (b.organization || '').trim();
    const subject = (b.subject || '').trim();
    const message = (b.message || '').trim();

    if (!name || !email || !subject || !message) {
      res.status(400).json({ error: 'Please complete your name, email, subject, and message.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    const result = db
      .prepare('INSERT INTO contact_messages (name, email, organization, subject, message) VALUES (?, ?, ?, ?, ?)')
      .run(name, email, organization, subject, message);

    res.status(201).json({ success: true, id: Number(result.lastInsertRowid) });
  });

  // =========================================================================
  // ADMIN AUTHENTICATION ROUTES
  // =========================================================================

  app.get('/api/admin/auth/status', (req: Request, res: Response) => {
    const status = getAuthStatus();
    const token = extractBearerToken(req);
    res.json({
      ...status,
      authenticated: verifyAdminToken(token),
    });
  });

  app.post('/api/admin/auth/claim', (req: Request, res: Response) => {
    const password = String(req.body?.password || '');
    const result = claimFirstRunPassword(password);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    const token = issueAdminToken();
    res.status(201).json({ token });
  });

  app.post('/api/admin/auth/login', (req: Request, res: Response) => {
    const password = String(req.body?.password || '');
    const status = getAuthStatus();
    if (!status.envPasscodeConfigured && !status.claimed) {
      res.status(400).json({ error: 'Administrator access has not been claimed yet.' });
      return;
    }
    if (!verifyAdminPassword(password)) {
      res.status(401).json({ error: 'Invalid administrator credentials.' });
      return;
    }
    const token = issueAdminToken();
    res.json({ token });
  });

  // =========================================================================
  // PROTECTED ADMIN CMS ROUTES
  // =========================================================================

  app.get('/api/admin/overview', requireAdmin, (_req: Request, res: Response) => {
    res.json({
      enquiries: getAllEnquiries(),
      contactMessages: getAllContactMessages(),
      projects: getAllProjects(),
      services: getAllServices(),
      company: getCompanySettings(),
      team: getAllTeam(),
      partners: getAllPartners(),
      testimonials: getAllTestimonials(),
      articles: getAllArticles(),
    });
  });

  // Media upload for Admin (images/videos)
  app.post('/api/admin/upload', requireAdmin, (req: Request, res: Response) => {
    mediaUpload.array('files', 10)(req, res, (err: unknown) => {
      if (err) {
        res.status(400).json({ error: err instanceof Error ? err.message : 'Media upload error.' });
        return;
      }
      const files = (req.files as Express.Multer.File[] | undefined) || [];
      res.status(201).json({
        urls: files.map((f) => `/uploads/media/${f.filename}`),
      });
    });
  });

  // Bulk studio WebP collection upload (auto-matches file_stem like 01-seated-figure to catalog slug)
  app.post('/api/admin/upload-collection', requireAdmin, (req: Request, res: Response) => {
    collectionUpload.array('files', 32)(req, res, (err: unknown) => {
      if (err) {
        res.status(400).json({ error: err instanceof Error ? err.message : 'Collection upload error.' });
        return;
      }
      const variant = String(req.body?.variant || 'full'); // 'full' | 'thumb'
      const files = (req.files as Express.Multer.File[] | undefined) || [];
      const matched: { filename: string; slug: string; url: string }[] = [];
      const unmatched: string[] = [];

      const findStmt = db.prepare('SELECT id, slug, hero_image, thumbnail_image, gallery_images_json FROM projects WHERE slug = ?');
      const updateFullStmt = db.prepare(
        'UPDATE projects SET hero_image = ?, thumbnail_image = COALESCE(NULLIF(thumbnail_image, ?), ?), gallery_images_json = ? WHERE id = ?'
      );
      const updateThumbStmt = db.prepare('UPDATE projects SET thumbnail_image = ? WHERE id = ?');

      for (const f of files) {
        const stem = path.basename(f.originalname, path.extname(f.originalname)).toLowerCase().trim();
        const projectRow = findStmt.get(stem) as
          | { id: number; slug: string; hero_image: string; thumbnail_image: string | null; gallery_images_json: string }
          | undefined;

        const url = `/uploads/media/${f.filename}`;
        if (!projectRow) {
          unmatched.push(f.originalname);
          continue;
        }

        if (variant === 'thumb') {
          updateThumbStmt.run(url, projectRow.id);
        } else {
          const defaultThumb = `/webp-560/${projectRow.slug}.webp`;
          const diskThumbExists = fs.existsSync(path.resolve(process.cwd(), 'webp-560', `${projectRow.slug}.webp`));
          const existingGallery = JSON.parse(projectRow.gallery_images_json || '[]') as string[];
          const nextGallery = existingGallery.filter((g) => !g.startsWith('/webp/'));
          if (!nextGallery.includes(url)) nextGallery.unshift(url);
          if (diskThumbExists) {
            db.prepare('UPDATE projects SET hero_image = ?, gallery_images_json = ? WHERE id = ?').run(
              url,
              JSON.stringify(nextGallery),
              projectRow.id
            );
          } else {
            updateFullStmt.run(url, defaultThumb, url, JSON.stringify(nextGallery), projectRow.id);
          }
        }
        matched.push({ filename: f.originalname, slug: projectRow.slug, url });
      }

      res.status(201).json({ matched, unmatched });
    });
  });

  // Download supporting enquiry document safely
  app.get('/api/admin/enquiries/files/:fileId', requireAdmin, (req: Request, res: Response) => {
    const fileRow = db.prepare('SELECT * FROM enquiry_files WHERE id = ?').get(Number(req.params.fileId)) as
      | { original_name: string; stored_name: string; mime_type: string }
      | undefined;

    if (!fileRow) {
      res.status(404).json({ error: 'Supporting document not found.' });
      return;
    }

    const resolvedPath = path.resolve(ENQUIRY_UPLOAD_DIR, fileRow.stored_name);
    if (!resolvedPath.startsWith(ENQUIRY_UPLOAD_DIR + path.sep)) {
      res.status(403).json({ error: 'Forbidden path.' });
      return;
    }
    if (!fs.existsSync(resolvedPath)) {
      res.status(404).json({ error: 'File no longer exists on disk.' });
      return;
    }

    res.download(resolvedPath, fileRow.original_name);
  });

  // Enquiry status, notes & Gemini technical scope analysis
  app.patch('/api/admin/enquiries/:id', requireAdmin, (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const status = String(req.body?.status || 'New');
    const admin_notes = String(req.body?.admin_notes || '');
    const allowed = new Set(['New', 'In Review', 'Proposal Issued', 'Archived']);
    if (!allowed.has(status)) {
      res.status(400).json({ error: 'Invalid status.' });
      return;
    }
    db.prepare('UPDATE enquiries SET status = ?, admin_notes = ? WHERE id = ?').run(status, admin_notes, id);
    res.json({ success: true });
  });

  app.post('/api/admin/gemini/analyse-enquiry/:id', requireAdmin, async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const row = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id) as Record<string, string> | undefined;
      if (!row) {
        res.status(404).json({ error: 'Enquiry not found.' });
        return;
      }
      const memo = await analyseEnquiryForAdmin({
        project_title: row.project_title,
        project_category: row.project_category,
        project_location: row.project_location,
        project_description: row.project_description,
        approximate_dimensions: row.approximate_dimensions,
        installation_environment: row.installation_environment,
        preferred_materials: row.preferred_materials,
        budget_range: row.budget_range,
        company: row.company,
      });
      db.prepare('UPDATE enquiries SET ai_brief_summary = ? WHERE id = ?').run(memo, id);
      res.json({ ai_brief_summary: memo });
    } catch (error) {
      res.status(502).json({ error: error instanceof Error ? error.message : 'Gemini analysis failed.' });
    }
  });

  // Projects CRUD
  app.post('/api/admin/projects', requireAdmin, (req: Request, res: Response) => {
    const b = req.body;
    const title = String(b.title || '').trim();
    if (!title) {
      res.status(400).json({ error: 'Project title is required.' });
      return;
    }
    const baseSlug = sanitizeSlug(b.slug || title);
    const exists = db.prepare('SELECT id FROM projects WHERE slug = ?').get(baseSlug);
    const slug = exists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const info = db
      .prepare(
        `INSERT INTO projects (
          slug, title, category, client_institution, location, year, brief_summary,
          background, creative_brief, artistic_concept, design_development,
          materials_techniques, fabrication_execution, installation_process, final_work,
          hero_image, thumbnail_image, before_image, after_image, gallery_images_json,
          behind_the_scenes_json, video_url, alt_text, source_photo, review_note,
          priority_review, is_studio_cutout, is_public_work, aspect_ratio, project_stage, featured, is_placeholder, display_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
        title,
        String(b.category || 'Sculptures'),
        String(b.client_institution || ''),
        String(b.location || ''),
        String(b.year || ''),
        String(b.brief_summary || ''),
        String(b.background || ''),
        String(b.creative_brief || ''),
        String(b.artistic_concept || ''),
        String(b.design_development || ''),
        String(b.materials_techniques || ''),
        String(b.fabrication_execution || ''),
        String(b.installation_process || ''),
        String(b.final_work || ''),
        String(b.hero_image || '/assets/aistudio/c07-gold-monument-night_f3653ae8.webp'),
        b.thumbnail_image ? String(b.thumbnail_image) : null,
        b.before_image ? String(b.before_image) : null,
        b.after_image ? String(b.after_image) : null,
        JSON.stringify(Array.isArray(b.gallery_images) ? b.gallery_images : []),
        JSON.stringify(Array.isArray(b.behind_the_scenes_images) ? b.behind_the_scenes_images : []),
        b.video_url ? String(b.video_url) : null,
        b.alt_text ? String(b.alt_text) : null,
        b.source_photo ? String(b.source_photo) : null,
        b.review_note ? String(b.review_note) : null,
        b.priority_review ? 1 : 0,
        b.is_studio_cutout ? 1 : 0,
        b.is_public_work ? 1 : 0,
        String(b.aspect_ratio || '4/3'),
        String(b.project_stage || 'Finished Piece'),
        b.featured ? 1 : 0,
        b.is_placeholder ? 1 : 0,
        Number(b.display_order || 0)
      );
    res.status(201).json({ id: Number(info.lastInsertRowid), slug });
  });

  app.put('/api/admin/projects/:id', requireAdmin, (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const b = req.body;
    db.prepare(
      `UPDATE projects SET
        title = ?, category = ?, client_institution = ?, location = ?, year = ?,
        brief_summary = ?, background = ?, creative_brief = ?, artistic_concept = ?,
        design_development = ?, materials_techniques = ?, fabrication_execution = ?,
        installation_process = ?, final_work = ?, hero_image = ?, thumbnail_image = ?,
        before_image = ?, after_image = ?, gallery_images_json = ?, behind_the_scenes_json = ?,
        video_url = ?, alt_text = ?, source_photo = ?, review_note = ?,
        priority_review = ?, is_studio_cutout = ?, is_public_work = ?, aspect_ratio = ?, project_stage = ?,
        featured = ?, is_placeholder = ?, display_order = ?
      WHERE id = ?`
    ).run(
      String(b.title || ''),
      String(b.category || 'Sculptures'),
      String(b.client_institution || ''),
      String(b.location || ''),
      String(b.year || ''),
      String(b.brief_summary || ''),
      String(b.background || ''),
      String(b.creative_brief || ''),
      String(b.artistic_concept || ''),
      String(b.design_development || ''),
      String(b.materials_techniques || ''),
      String(b.fabrication_execution || ''),
      String(b.installation_process || ''),
      String(b.final_work || ''),
      String(b.hero_image || ''),
      b.thumbnail_image ? String(b.thumbnail_image) : null,
      b.before_image ? String(b.before_image) : null,
      b.after_image ? String(b.after_image) : null,
      JSON.stringify(Array.isArray(b.gallery_images) ? b.gallery_images : []),
      JSON.stringify(Array.isArray(b.behind_the_scenes_images) ? b.behind_the_scenes_images : []),
      b.video_url ? String(b.video_url) : null,
      b.alt_text ? String(b.alt_text) : null,
      b.source_photo ? String(b.source_photo) : null,
      b.review_note ? String(b.review_note) : null,
      b.priority_review ? 1 : 0,
      b.is_studio_cutout ? 1 : 0,
      b.is_public_work ? 1 : 0,
      String(b.aspect_ratio || '4/3'),
      String(b.project_stage || 'Finished Piece'),
      b.featured ? 1 : 0,
      b.is_placeholder ? 1 : 0,
      Number(b.display_order || 0),
      id
    );
    res.json({ success: true });
  });

  app.delete('/api/admin/projects/:id', requireAdmin, (req: Request, res: Response) => {
    db.prepare('DELETE FROM projects WHERE id = ?').run(Number(req.params.id));
    res.json({ success: true });
  });

  // Services update & create
  app.post('/api/admin/services', requireAdmin, (req: Request, res: Response) => {
    const b = req.body;
    const title = String(b.title || '').trim();
    if (!title) {
      res.status(400).json({ error: 'Service title is required.' });
      return;
    }
    const slug = sanitizeSlug(b.slug || title);
    const info = db
      .prepare(
        `INSERT INTO services (
          slug, number_index, title, subtitle, summary, full_description, banner_image,
          applications_json, capabilities_json, materials_json, related_category, display_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
        String(b.number_index || '07'),
        title,
        String(b.subtitle || ''),
        String(b.summary || ''),
        String(b.full_description || ''),
        String(b.banner_image || '/assets/aistudio/Split_cocoa-pod_moulds_in_the_workshop-7_0bd1c40a.webp'),
        JSON.stringify(Array.isArray(b.applications) ? b.applications : []),
        JSON.stringify(Array.isArray(b.capabilities) ? b.capabilities : []),
        JSON.stringify(Array.isArray(b.materials) ? b.materials : []),
        String(b.related_category || 'Sculpture'),
        Number(b.display_order || 10)
      );
    res.status(201).json({ id: Number(info.lastInsertRowid), slug });
  });

  app.put('/api/admin/services/:id', requireAdmin, (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const b = req.body;
    db.prepare(
      `UPDATE services SET
        title = ?, subtitle = ?, summary = ?, full_description = ?, banner_image = ?,
        applications_json = ?, capabilities_json = ?, materials_json = ?, related_category = ?,
        display_order = ?
      WHERE id = ?`
    ).run(
      String(b.title || ''),
      String(b.subtitle || ''),
      String(b.summary || ''),
      String(b.full_description || ''),
      String(b.banner_image || ''),
      JSON.stringify(Array.isArray(b.applications) ? b.applications : []),
      JSON.stringify(Array.isArray(b.capabilities) ? b.capabilities : []),
      JSON.stringify(Array.isArray(b.materials) ? b.materials : []),
      String(b.related_category || 'Sculpture'),
      Number(b.display_order || 0),
      id
    );
    res.json({ success: true });
  });

  // Company & Contact settings
  app.put('/api/admin/company', requireAdmin, (req: Request, res: Response) => {
    const b = req.body;
    db.prepare(
      `UPDATE company_settings SET
        company_name = ?, brand_statement = ?, our_story = ?, philosophy = ?, vision = ?,
        mission = ?, values_json = ?, capabilities_summary = ?, email = ?, telephone = ?,
        office_address = ?, business_location = ?, map_embed_query = ?, office_hours = ?,
        linkedin_url = ?, instagram_url = ?, facebook_url = ?, other_social_json = ?
      WHERE id = 1`
    ).run(
      String(b.company_name || 'BINEY WILSON CONSULT'),
      String(b.brand_statement || ''),
      String(b.our_story || ''),
      String(b.philosophy || ''),
      String(b.vision || ''),
      String(b.mission || ''),
      JSON.stringify(Array.isArray(b.values_list) ? b.values_list : []),
      String(b.capabilities_summary || ''),
      String(b.email || ''),
      String(b.telephone || ''),
      String(b.office_address || ''),
      String(b.business_location || ''),
      String(b.map_embed_query || ''),
      String(b.office_hours || ''),
      String(b.linkedin_url || ''),
      String(b.instagram_url || ''),
      String(b.facebook_url || ''),
      JSON.stringify(Array.isArray(b.other_social) ? b.other_social : [])
    );
    res.json({ success: true });
  });

  // Team CRUD
  app.post('/api/admin/team', requireAdmin, (req: Request, res: Response) => {
    const b = req.body;
    const info = db
      .prepare(
        'INSERT INTO team_members (name, role, department, bio, image_url, is_placeholder, display_order) VALUES (?, ?, ?, ?, ?, ?, ?)'
      )
      .run(
        String(b.name || ''),
        String(b.role || ''),
        String(b.department || 'Creative Team'),
        String(b.bio || ''),
        b.image_url ? String(b.image_url) : null,
        b.is_placeholder ? 1 : 0,
        Number(b.display_order || 0)
      );
    res.status(201).json({ id: Number(info.lastInsertRowid) });
  });

  app.put('/api/admin/team/:id', requireAdmin, (req: Request, res: Response) => {
    const b = req.body;
    db.prepare(
      'UPDATE team_members SET name = ?, role = ?, department = ?, bio = ?, image_url = ?, is_placeholder = ?, display_order = ? WHERE id = ?'
    ).run(
      String(b.name || ''),
      String(b.role || ''),
      String(b.department || 'Creative Team'),
      String(b.bio || ''),
      b.image_url ? String(b.image_url) : null,
      b.is_placeholder ? 1 : 0,
      Number(b.display_order || 0),
      Number(req.params.id)
    );
    res.json({ success: true });
  });

  app.delete('/api/admin/team/:id', requireAdmin, (req: Request, res: Response) => {
    db.prepare('DELETE FROM team_members WHERE id = ?').run(Number(req.params.id));
    res.json({ success: true });
  });

  // Partners CRUD
  app.post('/api/admin/partners', requireAdmin, (req: Request, res: Response) => {
    const b = req.body;
    const info = db
      .prepare('INSERT INTO partners (name, sector, logo_url, is_placeholder, display_order) VALUES (?, ?, ?, ?, ?)')
      .run(
        String(b.name || ''),
        String(b.sector || ''),
        b.logo_url ? String(b.logo_url) : null,
        b.is_placeholder ? 1 : 0,
        Number(b.display_order || 0)
      );
    res.status(201).json({ id: Number(info.lastInsertRowid) });
  });

  app.put('/api/admin/partners/:id', requireAdmin, (req: Request, res: Response) => {
    const b = req.body;
    db.prepare('UPDATE partners SET name = ?, sector = ?, logo_url = ?, is_placeholder = ? WHERE id = ?').run(
      String(b.name || ''),
      String(b.sector || ''),
      b.logo_url ? String(b.logo_url) : null,
      b.is_placeholder ? 1 : 0,
      Number(req.params.id)
    );
    res.json({ success: true });
  });

  app.delete('/api/admin/partners/:id', requireAdmin, (req: Request, res: Response) => {
    db.prepare('DELETE FROM partners WHERE id = ?').run(Number(req.params.id));
    res.json({ success: true });
  });

  // Testimonials CRUD
  app.post('/api/admin/testimonials', requireAdmin, (req: Request, res: Response) => {
    const b = req.body;
    const info = db
      .prepare(
        'INSERT INTO testimonials (quote, author_name, author_role, organization, is_placeholder, display_order) VALUES (?, ?, ?, ?, ?, ?)'
      )
      .run(
        String(b.quote || ''),
        String(b.author_name || ''),
        String(b.author_role || ''),
        String(b.organization || ''),
        b.is_placeholder ? 1 : 0,
        Number(b.display_order || 0)
      );
    res.status(201).json({ id: Number(info.lastInsertRowid) });
  });

  app.delete('/api/admin/testimonials/:id', requireAdmin, (req: Request, res: Response) => {
    db.prepare('DELETE FROM testimonials WHERE id = ?').run(Number(req.params.id));
    res.json({ success: true });
  });

  // Insights / Journal Articles CRUD
  app.post('/api/admin/articles', requireAdmin, (req: Request, res: Response) => {
    const b = req.body;
    const title = String(b.title || '').trim();
    if (!title) {
      res.status(400).json({ error: 'Article title is required.' });
      return;
    }
    const baseSlug = sanitizeSlug(b.slug || title);
    const exists = db.prepare('SELECT id FROM articles WHERE slug = ?').get(baseSlug);
    const slug = exists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const info = db
      .prepare(
        `INSERT INTO articles (slug, title, category, published_at, read_time, excerpt, content, cover_image, author)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
        title,
        String(b.category || 'Contemporary Sculpture'),
        String(b.published_at || new Date().toISOString().slice(0, 10)),
        String(b.read_time || '5 min read'),
        String(b.excerpt || ''),
        String(b.content || ''),
        String(b.cover_image || '/assets/aistudio/c07-gold-monument-night_f3653ae8.webp'),
        String(b.author || 'BINEY WILSON CONSULT Editorial')
      );
    res.status(201).json({ id: Number(info.lastInsertRowid), slug });
  });

  app.put('/api/admin/articles/:id', requireAdmin, (req: Request, res: Response) => {
    const b = req.body;
    db.prepare(
      `UPDATE articles SET title = ?, category = ?, published_at = ?, read_time = ?, excerpt = ?, content = ?, cover_image = ?, author = ? WHERE id = ?`
    ).run(
      String(b.title || ''),
      String(b.category || ''),
      String(b.published_at || ''),
      String(b.read_time || ''),
      String(b.excerpt || ''),
      String(b.content || ''),
      String(b.cover_image || ''),
      String(b.author || ''),
      Number(req.params.id)
    );
    res.json({ success: true });
  });

  app.delete('/api/admin/articles/:id', requireAdmin, (req: Request, res: Response) => {
    db.prepare('DELETE FROM articles WHERE id = ?').run(Number(req.params.id));
    res.json({ success: true });
  });

  // Vite dev middleware or static production serving
  const serveStaticDist = () => {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  };

  if (process.env.NODE_ENV === 'production') {
    serveStaticDist();
  } else {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch {
      serveStaticDist();
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BINEY WILSON CONSULT server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
