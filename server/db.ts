import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import type {
  Article,
  CompanySettings,
  ContactMessage,
  Enquiry,
  EnquiryFile,
  PartnerItem,
  Project,
  ServiceItem,
  TeamMember,
  TestimonialItem,
} from '../src/types';
import { SCULPTURE_CATALOG } from './sculptureCatalog';

const DATA_DIR = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export const db = new Database(path.join(DATA_DIR, 'biney_wilson.db'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

const HERO_IMG = '/assets/aistudio/c07-gold-monument-night_f3653ae8.webp';
const MURAL_IMG = '/assets/aistudio/c05-gold-lattice-building_37a6635d.webp';
const ATRIUM_IMG = '/assets/aistudio/c13-adinkra-lyre-monument_e9fe7d86.webp';
const STUDIO_IMG = '/assets/aistudio/Split_cocoa-pod_moulds_in_the_workshop-7_0bd1c40a.webp';
const PAVILION_IMG = '/assets/aistudio/c09-pool-pavilion-oblique_5634b569.webp';
const SKYBRIDGE_IMG = '/assets/aistudio/c12-road-pavilion-perspective_b8096e5e.webp';
const GLOBE_IMG = '/assets/aistudio/c06-gold-globe-under-bridge_b2a242ba.webp';
const STONE_GROUND_IMG = '/assets/aistudio/c04-stone-monument-ground-view_dead193e.webp';
const STONE_AERIAL_IMG = '/assets/aistudio/c03-stone-monument-aerial_38d4537e.webp';
const SPHERE_IMG = '/assets/aistudio/c02-sphere-monument-solid_7702ebff.webp';
const GOLD_AERIAL_IMG = '/assets/aistudio/c08-gold-monument-aerial_1522e735.webp';
const POOL_PLAN_IMG = '/assets/aistudio/c10-pool-pavilion-plan_9b538806.webp';
const ROAD_PLAN_IMG = '/assets/aistudio/c11-road-pavilion-plan_98059ebe.webp';

const WORKSHOP_HORN_IMG = '/assets/aistudio/Workers_shaping_an_unfinished_plaster_monument-9_5cb3eb4c.webp';
const WORKSHOP_SANDING_IMG = '/assets/aistudio/Worker_sanding_an_unfinished_dome-13_50071a05.webp';
const WORKSHOP_DOME_IMG = '/assets/aistudio/Shaping_a_Raw_Plaster_Dome-10_c283bff6.webp';
const WORKSHOP_BOWL_IMG = '/assets/aistudio/Unfinished_bowl_mould_in_the_workshop-12_0bce0dde.webp';
const WORKSHOP_MOLDS_IMG = '/assets/aistudio/Two_Unfinished_Plaster_Molds_in_Workshop-4_46603b8c.webp';
const WORKSHOP_PLASTER_IMG = '/assets/aistudio/Unfinished_plaster_form_in_the_workshop-8_bf9cba51.webp';
const WORKSHOP_BASINS_IMG = '/assets/aistudio/Unfinished_Basins_in_a_Raw_Workshop-5_bc086f7b.webp';
const WORKSHOP_ARMATURE_IMG = '/assets/aistudio/Unfinished_sculpture_in_the_workshop-11_fb2eb48f.webp';
const WORKSHOP_GRINDING_IMG = '/assets/aistudio/Craftsman_shaping_a_plaster_form-6_acb5391f.webp';

const MURAL_FLOWER_POT_STRING_GAME = '/assets/aistudio/PHOTO-2024-11-20-22-33-52_cc880f84.webp';
const MURAL_FLOWER_POT_APPROACH = '/assets/aistudio/PHOTO-2024-11-20-22-33-51_abe1c0b3.webp';
const MURAL_FLOWER_POT_BLUE_ADINKRA = '/assets/aistudio/PHOTO-2024-11-20-22-33-53_e262aa57.webp';
const MURAL_FLOWER_POT_TIN_CAN_PLAZA = '/assets/aistudio/PHOTO-2024-11-20-22-33-50_ab9ab956.webp';
const MURAL_FLOWER_POT_SCULPTURE_CORRIDOR = '/assets/aistudio/PHOTO-2024-11-24-12-15-34_67049cad.webp';
const MURAL_FLOWER_POT_DONT_LITTER_PALACE = '/assets/aistudio/PHOTO-2024-11-24-12-15-36_530b33a7.webp';
const MURAL_FLOWER_POT_POST_NO_BILL = '/assets/aistudio/PHOTO-2024-11-20-22-33-55_91e847ab.webp';
const MURAL_FLOWER_POT_KPA_PERIMETER = '/assets/aistudio/PHOTO-2024-11-20-22-33-54_c2e1cf01.webp';

export function initDatabase(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_auth (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      password_hash TEXT NOT NULL,
      salt TEXT NOT NULL,
      claimed_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS company_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      company_name TEXT NOT NULL,
      brand_statement TEXT NOT NULL,
      our_story TEXT NOT NULL,
      philosophy TEXT NOT NULL,
      vision TEXT NOT NULL,
      mission TEXT NOT NULL,
      values_json TEXT NOT NULL,
      capabilities_summary TEXT NOT NULL,
      email TEXT NOT NULL,
      telephone TEXT NOT NULL,
      office_address TEXT NOT NULL,
      business_location TEXT NOT NULL,
      map_embed_query TEXT NOT NULL,
      office_hours TEXT NOT NULL,
      linkedin_url TEXT NOT NULL,
      instagram_url TEXT NOT NULL,
      facebook_url TEXT NOT NULL,
      other_social_json TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      number_index TEXT NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      summary TEXT NOT NULL,
      full_description TEXT NOT NULL,
      banner_image TEXT NOT NULL,
      applications_json TEXT NOT NULL,
      capabilities_json TEXT NOT NULL,
      materials_json TEXT NOT NULL,
      related_category TEXT NOT NULL,
      display_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      client_institution TEXT NOT NULL,
      location TEXT NOT NULL,
      year TEXT NOT NULL,
      brief_summary TEXT NOT NULL,
      background TEXT NOT NULL,
      creative_brief TEXT NOT NULL,
      artistic_concept TEXT NOT NULL,
      design_development TEXT NOT NULL,
      materials_techniques TEXT NOT NULL,
      fabrication_execution TEXT NOT NULL,
      installation_process TEXT NOT NULL,
      final_work TEXT NOT NULL,
      hero_image TEXT NOT NULL,
      before_image TEXT,
      after_image TEXT,
      gallery_images_json TEXT NOT NULL,
      behind_the_scenes_json TEXT NOT NULL,
      video_url TEXT,
      featured INTEGER NOT NULL DEFAULT 0,
      is_placeholder INTEGER NOT NULL DEFAULT 1,
      project_stage TEXT NOT NULL DEFAULT 'Finished Piece',
      display_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS team_members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      department TEXT NOT NULL,
      bio TEXT NOT NULL,
      image_url TEXT,
      is_placeholder INTEGER NOT NULL DEFAULT 1,
      display_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS partners (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      sector TEXT NOT NULL,
      logo_url TEXT,
      is_placeholder INTEGER NOT NULL DEFAULT 1,
      display_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quote TEXT NOT NULL,
      author_name TEXT NOT NULL,
      author_role TEXT NOT NULL,
      organization TEXT NOT NULL,
      is_placeholder INTEGER NOT NULL DEFAULT 1,
      display_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      published_at TEXT NOT NULL,
      read_time TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      cover_image TEXT NOT NULL,
      author TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT UNIQUE NOT NULL,
      full_name TEXT NOT NULL,
      company TEXT NOT NULL,
      job_title TEXT NOT NULL,
      email TEXT NOT NULL,
      telephone TEXT NOT NULL,
      project_title TEXT NOT NULL,
      project_category TEXT NOT NULL,
      project_location TEXT NOT NULL,
      project_description TEXT NOT NULL,
      intended_purpose TEXT NOT NULL,
      approximate_dimensions TEXT NOT NULL,
      installation_environment TEXT NOT NULL,
      preferred_materials TEXT NOT NULL,
      budget_range TEXT NOT NULL,
      commencement_date TEXT NOT NULL,
      completion_date TEXT NOT NULL,
      consent_given INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'New',
      admin_notes TEXT NOT NULL DEFAULT '',
      ai_brief_summary TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enquiry_files (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      enquiry_id INTEGER NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
      original_name TEXT NOT NULL,
      stored_name TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      file_size INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      organization TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const projectCols = (db.prepare('PRAGMA table_info(projects)').all() as { name: string }[]).map((c) => c.name);
  const ensureProjectCol = (name: string, definition: string) => {
    if (!projectCols.includes(name)) {
      db.exec(`ALTER TABLE projects ADD COLUMN ${name} ${definition}`);
    }
  };
  ensureProjectCol('thumbnail_image', 'TEXT');
  ensureProjectCol('alt_text', 'TEXT');
  ensureProjectCol('source_photo', 'TEXT');
  ensureProjectCol('review_note', 'TEXT');
  ensureProjectCol('priority_review', 'INTEGER NOT NULL DEFAULT 0');
  ensureProjectCol('is_studio_cutout', 'INTEGER NOT NULL DEFAULT 0');
  ensureProjectCol('is_public_work', 'INTEGER NOT NULL DEFAULT 0');
  ensureProjectCol('aspect_ratio', "TEXT NOT NULL DEFAULT '4/3'");
  ensureProjectCol('project_stage', "TEXT NOT NULL DEFAULT 'Finished Piece'");

  seedInitialData();
  syncCompanyProfile();
  syncCoreServices();
  syncArchitecturalShowcase();
  syncSculptureCatalog();
}

function syncSculptureCatalog(): void {
  const existsStmt = db.prepare('SELECT id, hero_image FROM projects WHERE slug = ?');
  const insertStmt = db.prepare(`
    INSERT INTO projects (
      slug, title, category, client_institution, location, year, brief_summary,
      background, creative_brief, artistic_concept, design_development,
      materials_techniques, fabrication_execution, installation_process, final_work,
      hero_image, thumbnail_image, before_image, after_image, gallery_images_json,
      behind_the_scenes_json, video_url, alt_text, source_photo, review_note,
      priority_review, is_studio_cutout, is_public_work, aspect_ratio, featured, is_placeholder, project_stage, display_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const updateMediaStmt = db.prepare(`
    UPDATE projects
    SET title = ?, category = ?, brief_summary = ?, artistic_concept = ?, final_work = ?, materials_techniques = ?,
        hero_image = ?, thumbnail_image = ?, gallery_images_json = ?, behind_the_scenes_json = ?,
        alt_text = ?, source_photo = ?, review_note = ?, priority_review = ?,
        is_studio_cutout = ?, is_public_work = ?, aspect_ratio = ?, project_stage = 'Finished Piece',
        year = CASE WHEN year = 'Date Pending Confirmation' THEN 'Finished Piece' ELSE year END,
        display_order = ?
    WHERE id = ?
  `);

  for (const item of SCULPTURE_CATALOG) {
    const existing = existsStmt.get(item.slug) as { id: number; hero_image: string } | undefined;
    const bts = item.behind_the_scenes_images || [];
    const isCutout = item.is_studio_cutout !== false;
    const isPublic = item.is_public_work ? 1 : 0;
    const aspect = item.aspect_ratio || (isCutout ? '4/5' : '4/3');

    if (!existing) {
      insertStmt.run(
        item.slug,
        item.working_label,
        item.category,
        'BINEY WILSON CONSULT — Studio Sculpture Collection',
        'Studio Archive · Ghana (Official Site/Provenance Pending)',
        'Finished Piece',
        item.brief_summary,
        `Catalogued under item ${item.item_number} of the Studio Sculpture Collection as a completed sculptural work. Working label and description are retained from the studio asset index until official title, date, media, and dimensions are confirmed by the sculptor.`,
        'Studio portfolio documentation presenting the finished physical sculpture in a consistent warm-white gallery environment.',
        item.artistic_concept,
        'Studio presentation photographed and retouched cleanly against warm gallery plaster to preserve full sculptural silhouette.',
        item.materials_techniques,
        'Finished physical fabrication by the sculptor; digital isolation preserves visible silhouette, proportions, surface texture, and patina.',
        item.installation_process,
        item.alt_text,
        item.image_url,
        item.image_url,
        null,
        null,
        JSON.stringify([item.image_url]),
        JSON.stringify(bts),
        null,
        item.alt_text,
        item.source_photo,
        item.review_note,
        item.priority_review ? 1 : 0,
        isCutout ? 1 : 0,
        isPublic,
        aspect,
        0,
        0,
        'Finished Piece',
        item.display_order
      );
    } else if (!existing.hero_image.startsWith('/uploads/')) {
      updateMediaStmt.run(
        item.working_label,
        item.category,
        item.brief_summary,
        item.artistic_concept,
        item.alt_text,
        item.materials_techniques,
        item.image_url,
        item.image_url,
        JSON.stringify([item.image_url]),
        JSON.stringify(bts),
        item.alt_text,
        item.source_photo,
        item.review_note,
        item.priority_review ? 1 : 0,
        isCutout ? 1 : 0,
        isPublic,
        aspect,
        item.display_order,
        existing.id
      );
    }
  }
}

function syncArchitecturalShowcase(): void {
  const oldPlaceholderSlugs = [
    'meridian-civic-monolith',
    'terracotta-relief-facade',
    'solstice-atrium-suspension',
    'travertine-courtyard-pavilion',
    'armature-maquette-research',
  ];
  const deleteOldPlaceholder = db.prepare('DELETE FROM projects WHERE slug = ? AND is_placeholder = 1');
  for (const slug of oldPlaceholderSlugs) {
    deleteOldPlaceholder.run(slug);
  }

  const architecturalShowcase = [
    {
      slug: 'nkunim-golden-horn-monument',
      title: 'Nkunim Golden Horn Civic Monument',
      category: 'Monumental Art',
      client_institution: 'Civic Infrastructure & Municipal Roundabout Authority',
      location: 'Nkunim Precinct · Ghana',
      year: 'Commission Proposal',
      brief_summary: 'An illuminated brushed-gold monumental crescent horn cradling Adinkra reliefs atop a three-part split granite cradle within a landscaped civic roundabout.',
      background: 'Conceived as a signature twilight beacon at a major vehicular intersection, uniting traditional Akan heraldic form with contemporary architectural metalwork.',
      creative_brief: 'Establish an unmistakable 360-degree civic landmark legible from approaching arterial avenues by day and softly uplighted by night.',
      artistic_concept: 'A sweeping gilded horn pierces through two dark granite cradle piers adorned with geometric ladder reliefs and pierced Adinkra calligraphy.',
      design_development: 'Evaluated through ground-level twilight perspective studies, aerial traffic-circle sightline renders, and full-scale studio plaster prototyping.',
      materials_techniques: 'Brushed metallic gold-patinated cladding over steel spaceframe armature, hand-dressed speckled granite masonry piers, and IP67 architectural landscape uplighting.',
      fabrication_execution: 'Full-scale surface textures and crescent arcs sculpted in workshop plaster molds prior to structural steel fabrication and metallic finishing.',
      installation_process: 'Precision craned placement onto engineered roundabout ring footings with perimeter gravel drainage and low-glare LED spot focusing.',
      final_work: 'A warm golden monument hovering above dark granite masonry, flanked by coordinated boulevard banner stanchions.',
      hero_image: HERO_IMG,
      before_image: WORKSHOP_HORN_IMG,
      after_image: HERO_IMG,
      gallery_images: [HERO_IMG, GOLD_AERIAL_IMG, WORKSHOP_HORN_IMG],
      behind_the_scenes: [WORKSHOP_HORN_IMG, WORKSHOP_ARMATURE_IMG],
      featured: 1,
      display_order: 1,
    },
    {
      slug: 'nkunim-celestial-globe-gateway',
      title: 'Nkunim Celestial Armillary Gateway',
      category: 'Public Art',
      client_institution: 'Metropolitan Transit & Viaduct Beautification Programme',
      location: 'Nkunim Elevated Viaduct Corridor · Ghana',
      year: 'Commission Proposal',
      brief_summary: 'Polished mirror-gold interlocking armillary sphere elevated above an Adinkra-pierced four-pillar white pedestal beside a polychrome elevated highway viaduct.',
      background: 'Designed to humanise the scale beneath elevated road infrastructure and turn an arterial median into a proud cultural gateway.',
      creative_brief: 'Command visual clarity beneath massive concrete bridge piers while harmonising with national tri-colour masonry pillars along the corridor.',
      artistic_concept: 'Four tapered white architectural piers frame gilded Adinkra openwork lattices supporting intersecting equatorial brass-gold rings that catch the afternoon sun.',
      design_development: 'Coordinated directly with viaduct clearance envelopes, fountain basin waterproofing, and red granite signage plinths reading NKUNIM.',
      materials_techniques: 'Mirror-polished architectural brass/gold rings, painted steel filigree panels, stucco-clad reinforced pedestal, and polished red granite base walls.',
      fabrication_execution: 'Precast pedestal segments and welded structural steel frames prepared in our fabrication yard with modular crane-lift lugs.',
      installation_process: 'Installed inside an elliptical reflecting water basin bordered by tropical ornamental planting.',
      final_work: 'An elevated urban beacon translating sunlight across passing traffic and pedestrian vistas.',
      hero_image: GLOBE_IMG,
      before_image: WORKSHOP_ARMATURE_IMG,
      after_image: GLOBE_IMG,
      gallery_images: [GLOBE_IMG, WORKSHOP_ARMATURE_IMG],
      behind_the_scenes: [WORKSHOP_ARMATURE_IMG],
      featured: 1,
      display_order: 2,
    },
    {
      slug: 'sovereign-gold-lattice-facade',
      title: 'Sovereign Gold Lattice Architectural Envelope',
      category: 'Architectural Art',
      client_institution: 'Institutional & Commercial Headquarters',
      location: 'Commercial Business District · Ghana',
      year: 'Architectural Proposal',
      brief_summary: 'A multi-storey white institutional building wrapped in an expressive cantilevered diagonal golden exoskeleton, crowned by sculptural domes and a crimson guardian relief.',
      background: 'Demonstrates full-building sculptural integration where structural ornament, solar shading, and corporate cultural prestige merge.',
      creative_brief: 'Transform a rectilinear three-storey commercial structure into an iconic civic headquarters without obstructing interior daylighting across fenestration.',
      artistic_concept: 'An interlocking weaver-like golden structural lattice envelopes the facade like a ceremonial crown, centered around a high-relief crimson emblem above the main steps.',
      design_development: '3D BIM facade modelling aligned diagonal steel-gold members around window bays and rooftop clustered golden organic domes.',
      materials_techniques: 'Structural aluminium-clad steel exoskeleton fins in satin gold finish, sculpted cast roof domes, and high-relief cast resin-bronze facade emblem.',
      fabrication_execution: 'Segmented diagrid members fabricated off-site with precision gusset plates for rapid bolted facade erection.',
      installation_process: 'Anchored independently to cantilevered slab edge brackets and landscaped arrival steps.',
      final_work: 'An unforgettable architectural landmark commanding street-level presence and corporate distinction.',
      hero_image: MURAL_IMG,
      before_image: null,
      after_image: null,
      gallery_images: [MURAL_IMG, WORKSHOP_ARMATURE_IMG],
      behind_the_scenes: [WORKSHOP_ARMATURE_IMG],
      featured: 1,
      display_order: 3,
    },
    {
      slug: 'adinkra-anchor-civic-roundabout',
      title: 'Adinkra Anchor & Heritage Plinth Ensemble',
      category: 'Corporate Commissions',
      client_institution: 'Port Authority & Maritime Precinct (Concept)',
      location: 'Coastal Boulevards & Maritime Hub · Ghana',
      year: 'Commission Proposal',
      brief_summary: 'A soaring blackened steel-and-gold anchor monument paired with a veined marble cube showcasing monumental gold Adinkra reliefs inside a reflecting roundabout moat.',
      background: 'Developed for coastal corporate and maritime precincts seeking bold symbolic storytelling anchored in traditional Ghanaian iconography.',
      creative_brief: 'Create an enduring maritime-heritage centrepiece visible from all boulevard approaches, uniting industrial steel silhouettes with carved stone prestige.',
      artistic_concept: 'Juxtaposes the vertical poise of a monumental black-and-gold anchor against a crisp white veined marble cube projecting high-relief Adinkra forms.',
      design_development: 'Proportion studies ensured unobstructed sightlines around the stepped marble terrace and surrounding perimeter water channel.',
      materials_techniques: 'Painted structural steel plates with gilded accent trim, veined marble veneer cladding, cast gilded relief emblems, and granite paver perimeter.',
      fabrication_execution: 'Heavy plate cutting, full-penetration shop welding, and precision relief casting onto black-patinated recessed cube panels.',
      installation_process: 'Crane-rigged onto deep concrete pile foundations centered inside a continuous circular water feature.',
      final_work: 'A poised, authoritative gateway landmark celebrating maritime commerce and indigenous heritage.',
      hero_image: ATRIUM_IMG,
      before_image: null,
      after_image: null,
      gallery_images: [ATRIUM_IMG],
      behind_the_scenes: [],
      featured: 1,
      display_order: 4,
    },
    {
      slug: 'basalt-spiral-plinth-monolith',
      title: 'Carved Speckled Granite Spiral Monolith',
      category: 'Sculpture',
      client_institution: 'University Campus & Parkland Precinct (Concept)',
      location: 'Academic Quadrangle & Boulevard Lawns',
      year: 'Commission Proposal',
      brief_summary: 'A faceted speckled-granite coiled sculpture resting upon an inclined elliptical white marble plinth within a crisp white-gravel parkland square.',
      background: 'Designed for botanical gardens, university quadrangles, and quiet institutional plazas requiring refined stone permanence.',
      creative_brief: 'Deliver a self-contained carved stone focal work legible both from pedestrian walkways and overhead upper-floor galleries.',
      artistic_concept: 'Segmented stone ribs curve upwards into a coiled volute form with a central oculus aperture, contrasting dark crystalline stone against bright marble.',
      design_development: 'Analysed in both low ground-level daylight and aerial plan studies to verify proportion balance across the gravel square and turf ring.',
      materials_techniques: 'Carved speckled dark granite blocks, honed white veined marble drum plinth, crisp corten edging, and crushed white quartz aggregate.',
      fabrication_execution: 'Sectional stone carving, invisible stainless steel internal pin-dowelling, and hand-honed seam alignment.',
      installation_process: 'Sited on a compact reinforced concrete pad framed by manicured turf walkways and architectural bollard lighting.',
      final_work: 'A timeless stone intervention bringing contemplative weight to open green parkland.',
      hero_image: STONE_GROUND_IMG,
      before_image: null,
      after_image: null,
      gallery_images: [STONE_GROUND_IMG, STONE_AERIAL_IMG],
      behind_the_scenes: [],
      featured: 0,
      display_order: 5,
    },
    {
      slug: 'monolithic-travertine-sphere-roundabout',
      title: 'Monolithic Civic Sphere & Granite Cradles',
      category: 'Monumental Art',
      client_institution: 'Parkway & Municipal Gateway Trust (Concept)',
      location: 'Civic Parkland Avenue',
      year: 'Commission Proposal',
      brief_summary: 'A human-dwarfing matte white cast travertine sphere stabilised by three wedge-shaped speckled black granite buttresses inside a compact landscaped island.',
      background: 'Demonstrates pure geometric monumentality crafted through traditional dome ribbing, hand-sanding, and precision stonework.',
      creative_brief: 'Achieve maximum monumental scale and silhouette clarity within a constrained roundabout footprint using low-maintenance archival finishes.',
      artistic_concept: 'A monumental pale sphere settles firmly into angular dark-granite braces—turning sheer mass into quiet, approachable stillness.',
      design_development: 'Evaluated human-scale relationship at pedestrian height alongside live studio fabrication trials on full-scale plaster hemisphere molds.',
      materials_techniques: 'Fiber-reinforced architectural cast stone sphere over internal steel ribs, honed dark speckled granite buttresses, and concrete planter curb.',
      fabrication_execution: 'Segmented dome formwork hand-trued and sanded in the open-air studio yard prior to multi-part assembly.',
      installation_process: 'Sequential lifting of the cradle buttresses and monolithic sphere sections onto concealed central anchor sockets.',
      final_work: 'An iconic pure-form roundabout monument whose surface captures grazing sky light across every hour.',
      hero_image: SPHERE_IMG,
      before_image: WORKSHOP_SANDING_IMG,
      after_image: SPHERE_IMG,
      gallery_images: [SPHERE_IMG, WORKSHOP_SANDING_IMG, WORKSHOP_DOME_IMG],
      behind_the_scenes: [WORKSHOP_SANDING_IMG, WORKSHOP_DOME_IMG],
      featured: 0,
      display_order: 6,
    },
    {
      slug: 'circular-fountain-promenade-pavilion',
      title: 'Sweeping Stone Promenade & Reflection Court',
      category: 'Public Art',
      client_institution: 'Botanical Parkland & Civic Square Development',
      location: 'Urban Parkland Precinct',
      year: 'Masterplan Study',
      brief_summary: 'An elevated spiral limestone promenade sweeping gracefully around a circular emerald fountain basin and sculptural colonnade threshold.',
      background: 'Illustrates large-scale creative placemaking where sculpture expands into habitable civic landscape architecture.',
      creative_brief: 'Create an elevated viewing promenade and cooling water court inviting public gathering, ceremonial strolls, and shaded relaxation.',
      artistic_concept: 'A continuous curved stone ramp rises gently above manicured parkland before cantilevering across the fountain edge above vertical colonnade fins.',
      design_development: 'Audited through oblique bird’s-eye renders and orthogonal architectural plan studies alongside basin mold fabrication in the studio.',
      materials_techniques: 'Paved reconstituted sandstone walkway decks, precast concrete retaining arcs, colonnade louver fins, and central tiered water jet fountain.',
      fabrication_execution: 'Modular precast basin pedestals and fountain rings turned and cast inside our workshop facility.',
      installation_process: 'Integrated structural ramp piers, perimeter planting terraces, and recirculating hydraulic filtration vault.',
      final_work: 'A serene kinetic landscape sanctuary uniting elevated vantage points with sunlit emerald water.',
      hero_image: PAVILION_IMG,
      before_image: WORKSHOP_BASINS_IMG,
      after_image: PAVILION_IMG,
      gallery_images: [PAVILION_IMG, POOL_PLAN_IMG, WORKSHOP_BASINS_IMG],
      behind_the_scenes: [WORKSHOP_BASINS_IMG, WORKSHOP_BOWL_IMG],
      featured: 0,
      display_order: 7,
    },
    {
      slug: 'helical-boulevard-skybridge-portal',
      title: 'Helical Stone Pedestrian Skybridge & Fountain Portal',
      category: 'Installations',
      client_institution: 'Urban Corridor & Civic Transit Directorate',
      location: 'Divided Ceremonial Boulevard',
      year: 'Infrastructure Study',
      brief_summary: 'A sculptural sweeping circular pedestrian overpass crossing a divided highway boulevard above fluted stone gateway towers and a central median fountain.',
      background: 'Showcases BINEY WILSON CONSULT’s capability to partner with civil engineers and urban planners on monumental artistic infrastructure.',
      creative_brief: 'Bridge a dual-carriageway arterial highway safely while establishing an unmistakable sculptural processional gate for motorists and pedestrians.',
      artistic_concept: 'One sweeping crescent of travertine stone arcs overhead without heavy truss clutter, anchored by stepped monolithic piers framing the median fountain.',
      design_development: 'Perspective highway views and overhead plan geometry aligned vehicular clearance envelopes with continuous wheelchair-accessible ramp slopes.',
      materials_techniques: 'Post-tensioned architectural concrete span clad in honed bush-hammered travertine panels, monolithic stepped stone abutments, and stainless handrails.',
      fabrication_execution: 'Precision precast parapet segments and stepped buttress modules coordinated with civil structural engineers.',
      installation_process: 'Overnight span crane placement over highway lanes with integrated median irrigation and ornamental lighting.',
      final_work: 'A poetic civic crossing where functional pedestrian mobility becomes monumental urban sculpture.',
      hero_image: SKYBRIDGE_IMG,
      before_image: null,
      after_image: null,
      gallery_images: [SKYBRIDGE_IMG, ROAD_PLAN_IMG],
      behind_the_scenes: [],
      featured: 0,
      display_order: 8,
    },
    {
      slug: 'monumental-mouldmaking-atelier-study',
      title: 'Atelier Fabrication, Mouldmaking & Armature Dossier',
      category: 'Experimental Works',
      client_institution: 'BINEY WILSON CONSULT — Production Workshop Archive',
      location: 'Accra Fabrication Yard & Studio',
      year: 'Live Workshop Documentation',
      brief_summary: 'Authentic behind-the-scenes documentation capturing cocoa-pod split molds, turned plaster basin pedestals, dome sanding, and welded steel armatures inside the workshop.',
      background: 'True monumental permanence is forged on the workshop floor—through hand-built rebar armatures, multi-piece fiberglass and plaster piece-molds, and tireless surface finishing.',
      creative_brief: 'Maintain full vertical control over complex double-curved monumental geometries prior to casting in durable architectural composites, concrete, and metal.',
      artistic_concept: 'Documents the tactile transition from raw earth-tone clay/plaster shells and welded square steel cages into civic permanence.',
      design_development: 'Every split piece-mold is engineered with bolted flange seams, internal steel bracing, and lift points tailored for repeatable accuracy.',
      materials_techniques: 'Steel rebar armatures, woven burlap-reinforced plaster piece molds, spun pedestal forms, and heavy-gauge structural box-section steel.',
      fabrication_execution: 'Executed directly by BINEY WILSON CONSULT’s studio artisans using angle grinders, turning templates, arc welders, and hand floats.',
      installation_process: 'Dry-fitted and load-tested on site in the outdoor fabrication yard before site crating and crane rigging.',
      final_work: 'An authentic visual record of the technical craft, labour, and engineering discipline underpinning every consultancy commission.',
      hero_image: STUDIO_IMG,
      before_image: null,
      after_image: null,
      gallery_images: [
        STUDIO_IMG,
        WORKSHOP_HORN_IMG,
        WORKSHOP_SANDING_IMG,
        WORKSHOP_DOME_IMG,
        WORKSHOP_MOLDS_IMG,
        WORKSHOP_BOWL_IMG,
        WORKSHOP_PLASTER_IMG,
        WORKSHOP_BASINS_IMG,
        WORKSHOP_ARMATURE_IMG,
        WORKSHOP_GRINDING_IMG,
      ],
      behind_the_scenes: [
        WORKSHOP_HORN_IMG,
        WORKSHOP_SANDING_IMG,
        WORKSHOP_DOME_IMG,
        WORKSHOP_MOLDS_IMG,
        WORKSHOP_BOWL_IMG,
        WORKSHOP_PLASTER_IMG,
        WORKSHOP_BASINS_IMG,
        WORKSHOP_ARMATURE_IMG,
        WORKSHOP_GRINDING_IMG,
      ],
      featured: 0,
      display_order: 9,
    },
    {
      slug: 'flower-pot-interchange-viaduct-murals',
      title: 'Flower Pot Interchange Viaduct Column Murals',
      category: 'Murals',
      client_institution: 'Public Infrastructure & Civic Beautification Commission',
      location: 'Flower Pot Complex · Accra, Ghana',
      year: 'Completed Commission · Flower Pot Complex',
      project_stage: 'Finished Piece',
      brief_summary: 'Large-scale narrative murals painted across massive cylindrical flyover piers and capitals beneath the Flower Pot Interchange, celebrating Ghanaian childhood games, Adinkra geometry, and civic warmth.',
      background: 'As part of the landmark Flower Pot Complex intervention in Accra, BINEY WILSON CONSULT transformed rows of imposing structural concrete viaduct columns into vibrant neighbourhood storytelling.',
      creative_brief: 'Humanise the monumental under-bridge highway corridor for motorists and pedestrians while unifying architectural concrete piers with indigenous pattern language.',
      artistic_concept: 'Expressive realist figurative scenes—children playing string games, rolling hoops and tyres, and portraits across golden ochre, sky blue, and violet backgrounds—anchored by stylized Adinkra relief bands along the column capitals.',
      design_development: 'Scaled full-height wrap-around figurative compositions to cylindrical pier curvature and mapped clear sightlines from both approaching roadway lanes and the underpass pedestrian court.',
      materials_techniques: 'High-durability exterior acrylic and mineral masonry coatings, UV-resistant exterior protective sealers, and hand-painted structural concrete surface preparation.',
      fabrication_execution: 'Scaffolded on site by BINEY WILSON CONSULT’s mural and fine art studio team alongside civic corridor sculptural installations.',
      installation_process: 'Executed continuously beneath active highway spans with surface priming, gridded projection layout, polychrome detailing, and weatherproof clear sealing.',
      final_work: 'A celebrated Accra civic landmark turning concrete infrastructure into joyful everyday cultural expression.',
      hero_image: MURAL_FLOWER_POT_STRING_GAME,
      before_image: null,
      after_image: null,
      gallery_images: [
        MURAL_FLOWER_POT_STRING_GAME,
        MURAL_FLOWER_POT_APPROACH,
        MURAL_FLOWER_POT_BLUE_ADINKRA,
        MURAL_FLOWER_POT_TIN_CAN_PLAZA,
        MURAL_FLOWER_POT_SCULPTURE_CORRIDOR,
      ],
      behind_the_scenes: [],
      featured: 1,
      display_order: 2,
    },
    {
      slug: 'flower-pot-plaza-column-and-sculpture-ensemble',
      title: 'Flower Pot Underpass Cultural Murals & Civic Plinths',
      category: 'Murals',
      client_institution: 'Civic Corridor & Public Realm Directorate',
      location: 'Flower Pot Interchange Plaza · Accra, Ghana',
      year: 'Completed Commission · Flower Pot Complex',
      project_stage: 'Finished Piece',
      brief_summary: 'Coordinated under-overpass column murals—depicting Ghanaian youth communicating with tin-can telephones and geometric folklore collars—paired in situ with monumental civic sculptures.',
      background: 'Demonstrates BINEY WILSON CONSULT’s integrated spatial direction where painted architectural murals frame focal three-dimensional public monuments within a single gravel-and-stone civic roundabout.',
      creative_brief: 'Create an unmistakable sense of connection across the divided dual-deck flyover plaza using coordinated colour fields, acoustic childhood motifs, and marble-clad sculptural plinths.',
      artistic_concept: 'Opposing mint-green pier murals connect a boy and girl speaking across a tensioned string-and-tin-can line right across the central gilded monolith courtyard.',
      design_development: 'Sightline coordination ensured painted figures, decorative collar patterns, veined marble plinths, and peripheral stone reliefs read as one unified public art environment.',
      materials_techniques: 'Exterior weatherproof masonry mural paints paired with gilded composite monuments, veined marble drum cladding, and stepped concrete civic pedestals.',
      fabrication_execution: 'Mural execution harmonised directly on site with civic sculptural installations across the central roundabout plaza.',
      installation_process: 'Delivered as a cohesive public-realm package ready for official commissioning beneath the dual flyover decks.',
      final_work: 'An enduring dialogue between two-dimensional narrative murals and monumental civic sculpture at one of Accra’s busiest interchanges.',
      hero_image: MURAL_FLOWER_POT_TIN_CAN_PLAZA,
      before_image: null,
      after_image: null,
      gallery_images: [
        MURAL_FLOWER_POT_TIN_CAN_PLAZA,
        MURAL_FLOWER_POT_BLUE_ADINKRA,
        MURAL_FLOWER_POT_SCULPTURE_CORRIDOR,
        MURAL_FLOWER_POT_STRING_GAME,
      ],
      behind_the_scenes: [],
      featured: 1,
      display_order: 3,
    },
    {
      slug: 'flower-pot-civic-retaining-wall-murals',
      title: 'Flower Pot Civic Perimeter & Retaining Wall Murals',
      category: 'Murals',
      client_institution: 'Municipal Roadway & Civic Messaging Initiative',
      location: 'Flower Pot Complex / Spintex Approach · Accra, Ghana',
      year: 'Completed Commission · Flower Pot Complex',
      project_stage: 'Finished Piece',
      brief_summary: 'Sweeping roadside graphic murals along concrete retaining walls flanking the Flower Pot Interchange, uniting bold urban typography (“DON’T LITTER”, “POST NO BILL”, “KPA!”) with vibrant botanical and market motifs.',
      background: 'Extending the visual identity of the Flower Pot Complex beyond the flyover piers, long concrete roadside retaining walls were commissioned to deter fly-posting and promote environmental pride.',
      creative_brief: 'Transform low bare retaining walls along busy commercial frontages opposite Palace Mall and The Palms Square into high-impact, graphic civic communication.',
      artistic_concept: 'Hard-edged organic shapes, terracotta-peach ribbons, turquoise blues, illustrated local produce, and unmistakable hand-lettered public stewardship messages.',
      design_development: 'Continuous elevation sequences designed to read rhythmically at both pedestrian walking pace and moving traffic speeds.',
      materials_techniques: 'Alkali-resistant exterior masonry primers, high-opacity outdoor acrylics, sharp graphic outline brushwork, and protective anti-graffiti clear coat.',
      fabrication_execution: 'Executed across multi-metre roadside frontage zones ahead of the official Flower Pot Interchange commissioning ceremony.',
      installation_process: 'Direct wall preparation, surface crack sealing, sectional layout, and multi-pass pigment application.',
      final_work: 'Crisp, lively public murals that beautify Accra’s commercial arterial frontage while championing clean civic stewardship.',
      hero_image: MURAL_FLOWER_POT_KPA_PERIMETER,
      before_image: null,
      after_image: null,
      gallery_images: [
        MURAL_FLOWER_POT_KPA_PERIMETER,
        MURAL_FLOWER_POT_DONT_LITTER_PALACE,
        MURAL_FLOWER_POT_POST_NO_BILL,
        MURAL_FLOWER_POT_APPROACH,
      ],
      behind_the_scenes: [],
      featured: 1,
      display_order: 4,
    },
  ];

  const existsStmt = db.prepare('SELECT id, hero_image FROM projects WHERE slug = ?');
  const insertStmt = db.prepare(`
    INSERT INTO projects (
      slug, title, category, client_institution, location, year, brief_summary,
      background, creative_brief, artistic_concept, design_development,
      materials_techniques, fabrication_execution, installation_process, final_work,
      hero_image, before_image, after_image, gallery_images_json, behind_the_scenes_json,
      video_url, featured, is_placeholder, project_stage, is_public_work, display_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const updateStmt = db.prepare(`
    UPDATE projects
    SET category = ?, brief_summary = ?, materials_techniques = ?, fabrication_execution = ?,
        hero_image = ?, before_image = ?, after_image = ?, gallery_images_json = ?,
        behind_the_scenes_json = ?, featured = ?, project_stage = ?, is_public_work = ?, year = ?, display_order = ?
    WHERE id = ?
  `);

  for (const p of architecturalShowcase) {
    const isWorkshopWip = p.slug === 'monumental-mouldmaking-atelier-study';
    const explicitStage = (p as { project_stage?: string }).project_stage;
    const stage = explicitStage || (isWorkshopWip ? 'Work in Progress' : 'Concept Development (CGI)');
    const normalizedCategory =
      stage === 'Concept Development (CGI)'
        ? 'Concept Developments'
        : p.category === 'Murals'
          ? 'Murals'
          : 'Sculptures';
    const isPublicWork =
      normalizedCategory === 'Murals' || isWorkshopWip ? 1 : 0;
    const stageYear =
      explicitStage === 'Finished Piece'
        ? p.year
        : isWorkshopWip
          ? 'Work in Progress · Studio Yard'
          : 'Concept Development · CGI';
    const existing = existsStmt.get(p.slug) as { id: number; hero_image: string } | undefined;
    if (!existing) {
      insertStmt.run(
        p.slug,
        p.title,
        normalizedCategory,
        p.client_institution,
        p.location,
        stageYear,
        p.brief_summary,
        p.background,
        p.creative_brief,
        p.artistic_concept,
        p.design_development,
        p.materials_techniques,
        p.fabrication_execution,
        p.installation_process,
        p.final_work,
        p.hero_image,
        p.before_image,
        p.after_image,
        JSON.stringify(p.gallery_images),
        JSON.stringify(p.behind_the_scenes),
        null,
        p.featured,
        0,
        stage,
        isPublicWork,
        p.display_order
      );
    } else if (!existing.hero_image.startsWith('/uploads/')) {
      updateStmt.run(
        normalizedCategory,
        p.brief_summary,
        p.materials_techniques,
        p.fabrication_execution,
        p.hero_image,
        p.before_image,
        p.after_image,
        JSON.stringify(p.gallery_images),
        JSON.stringify(p.behind_the_scenes),
        p.featured,
        stage,
        isPublicWork,
        stageYear,
        p.display_order,
        existing.id
      );
    }
  }

  // Upgrade default service banners & article covers (never overwrite custom /uploads/ images)
  const serviceBannerMap: Record<string, string> = {
    'large-scale-sculptural-works': '/assets/aistudio/image_66497123.webp',
    'architectural-and-large-scale-murals': MURAL_FLOWER_POT_STRING_GAME,
    'concept-development-and-ideation': PAVILION_IMG,
    'art-direction-and-creative-consultancy': STUDIO_IMG,
  };
  const updateServiceBanner = db.prepare(
    "UPDATE services SET banner_image = ? WHERE slug = ? AND banner_image NOT LIKE '/uploads/%'"
  );
  for (const [slug, banner] of Object.entries(serviceBannerMap)) {
    updateServiceBanner.run(banner, slug);
  }

  const articleCoverMap: Record<string, string> = {
    'monumental-sculpture-as-civic-infrastructure': GOLD_AERIAL_IMG,
    'engineering-permanence-materials-for-tropical-climates': STONE_GROUND_IMG,
    'dialogue-between-architecture-and-bespoke-installations': ATRIUM_IMG,
  };
  const updateArticleCover = db.prepare(
    "UPDATE articles SET cover_image = ? WHERE slug = ? AND cover_image NOT LIKE '/uploads/%'"
  );
  for (const [slug, cover] of Object.entries(articleCoverMap)) {
    updateArticleCover.run(cover, slug);
  }
}

function syncCompanyProfile(): void {
  const authenticStory =
    'Founded in 2001, Biney Wilson Consult is a Ghanaian sculptural and fine art practice dedicated to transforming public environments and private spaces through enduring works of art.\n\n' +
    'What began with private commissions shortly after formal art training quickly evolved into a broader mission. Recognizing a glaring absence of expressive, monumental art across Ghana’s public spaces, the practice shifted its focus toward large-scale public works—gradually becoming a signature name in public art, landmark monuments, large-scale murals, and bespoke sculptural commissions.\n\n' +
    'Over 25 years of continuous practice, Biney Wilson Consult has built its reputation not through aggressive advertising, but through consistent craftsmanship, trusted networks, and landmark commissions across Ghana and beyond. Behind every project is a dedicated, multi-disciplinary team of skilled artists and fabricators whose diverse strengths come together to bring complex, large-scale visions to life.';

  const authenticPhilosophy =
    'Rooted in permanence, cultural resonance, and elevating the spaces people inhabit every day—whether towering public monuments, large-scale architectural murals, diplomatic and hospitality commissions, or precision-crafted BWC Prisms.';

  const authenticCapabilities =
    'Combining academic rigor with 25 years of hands-on studio mastery, Yaw Nkunim leads a team of experienced and established artists in their own right—executing works from initial concept and 3D visualisation through fabrication yard production, site rigging, and final installation across monumental sculptural pieces, large-scale murals, concept development, and creative consultancy.';

  db.prepare(`
    UPDATE company_settings
    SET our_story = ?,
        philosophy = ?,
        capabilities_summary = ?,
        email = ?,
        telephone = ?,
        office_address = ?,
        business_location = ?,
        map_embed_query = CASE WHEN map_embed_query = '' THEN 'Accra, Ghana' ELSE map_embed_query END
    WHERE id = 1
  `).run(
    authenticStory,
    authenticPhilosophy,
    authenticCapabilities,
    'yawnkunim@ymail.com | alornyobright28@gmail.com',
    '+233 (0) 24 894 4657 | +233 (0) 59 207 6889',
    'Accra, Ghana',
    'Accra, Ghana — 25 Years Shaping Public & Private Spaces'
  );

  // Remove old placeholder Creative Team & Collaborators slots
  db.prepare(
    "DELETE FROM team_members WHERE is_placeholder = 1 OR name IN ('Head of Sculpture & Fabrication (Profile Editable)', 'Structural & Spatial Collaborators (Network Editable)')"
  ).run();

  // Ensure Leadership profile uses official Founder name, portrait, and collaborative team narrative
  db.prepare(`
    UPDATE team_members
    SET name = ?,
        role = ?,
        bio = ?,
        image_url = CASE
          WHEN image_url IS NULL OR image_url NOT LIKE '/uploads/%'
          THEN ?
          ELSE image_url
        END,
        is_placeholder = 0
    WHERE department = 'Leadership'
  `).run(
    'Yaw Nkunim',
    'Founder & Principal Sculptor',
    'Yaw Nkunim is a Ghanaian sculptor and visual artist with 25 years of experience shaping public and private spaces. Having established Biney Wilson Consult in 2001, he leads a team of experienced and established artists in their own right—delivering monumental sculptural pieces, large-scale murals, concept development, and art and creative consultancy.',
    '/assets/aistudio/WhatsApp_Image_2026-12-06_at_12.57.07_9f0befe6.jpeg'
  );

  // Remove old placeholder partner slots and sync verified institutional commissions
  db.prepare('DELETE FROM partners WHERE is_placeholder = 1').run();
  const officialPartners = [
    {
      name: 'The Presidency, Republic of Ghana',
      sector: 'Flagstaff House Monument',
      logo_url: '/assets/aistudio/image_1a9ba716.webp',
      display_order: 1,
    },
    {
      name: 'Accra Metropolitan Assembly (AMA)',
      sector: 'Municipal & Civic Commissions',
      logo_url: '/assets/aistudio/image_6217db12.webp',
      display_order: 2,
    },
    {
      name: 'Kwame Nkrumah Memorial Park (KNMP)',
      sector: 'National Heritage & Park Works',
      logo_url: '/assets/aistudio/image_4d88f815.webp',
      display_order: 3,
    },
    {
      name: 'African Union (AU)',
      sector: 'AU Summit Presidential Suite Commissions',
      logo_url: '/assets/aistudio/image_6323f650.webp',
      display_order: 4,
    },
  ];
  const findPartner = db.prepare('SELECT id FROM partners WHERE name = ?');
  const insertPartner = db.prepare(
    'INSERT INTO partners (name, sector, logo_url, is_placeholder, display_order) VALUES (?, ?, ?, 0, ?)'
  );
  const updatePartner = db.prepare(
    'UPDATE partners SET sector = ?, logo_url = ?, is_placeholder = 0, display_order = ? WHERE id = ?'
  );
  for (const pt of officialPartners) {
    const existingPt = findPartner.get(pt.name) as { id: number } | undefined;
    if (!existingPt) {
      insertPartner.run(pt.name, pt.sector, pt.logo_url, pt.display_order);
    } else {
      updatePartner.run(pt.sector, pt.logo_url, pt.display_order, existingPt.id);
    }
  }
}

function syncCoreServices(): void {
  const coreServices = [
    {
      slug: 'large-scale-sculptural-works',
      number_index: '01',
      title: 'Monumental Sculptural Pieces',
      subtitle: 'Civic landmarks, architectural focal sculptures, and bespoke monumental works',
      summary: 'Design, structural engineering coordination, workshop fabrication, and site installation of monumental sculptural pieces for civic precincts, plazas, and private estates.',
      full_description: 'BINEY WILSON CONSULT conceives, fabricates, and installs monumental sculptural works at civic and architectural scale. From bronze castings and carved hardwood thresholds to stone and reinforced composite public landmarks, every commission integrates sculptural presence with structural wind-load, plinth engineering, and long-term material permanence.',
      banner_image: '/assets/aistudio/image_66497123.webp',
      applications: ['Civic roundabouts & public squares', 'State & presidential precincts', 'Corporate headquarters & atriums', 'Hospitality & diplomatic suites', 'Cultural & memorial landmarks', 'Private collections & residences'],
      capabilities: ['Sculptural form & scale prototyping', 'Structural armature & rigging engineering', 'Foundry, wood & stone fabrication', 'Surface patination & weather sealing', 'Heavy transport & site installation'],
      materials: ['Cast & Patinated Bronze', 'Carved Hardwood', 'Natural Stone & Granite', 'Architectural Concrete & Composite', 'Brushed Steel & Brass'],
      related_category: 'Monumental Art',
      display_order: 1,
    },
    {
      slug: 'architectural-and-large-scale-murals',
      number_index: '02',
      title: 'Large Scale Murals',
      subtitle: 'Monumental exterior viaduct, facade, and interior architectural murals',
      summary: 'Site-specific architectural murals, exterior concrete infrastructure paintings, institutional wall compositions, and sculptural wall reliefs engineered for durability.',
      full_description: 'Our mural practice transforms massive concrete flyover columns, civic retaining walls, commercial elevations, and interior architectural spans into enduring cultural narratives. Every commission pairs compositional scale and indigenous motif storytelling with substrate preparation, high-opacity mineral pigments, and UV-resistant protective sealants.',
      banner_image: MURAL_FLOWER_POT_STRING_GAME,
      applications: ['Highway viaduct & civic corridor piers', 'Exterior building facades', 'Perimeter retaining walls', 'Corporate & institutional interiors', 'Cultural & educational precincts'],
      capabilities: ['Substrate assessment & structural priming', 'Elevation mapping & projection layout', 'On-site aerial & scaffolded execution', 'Mineral & exterior acrylic pigment application', 'Anti-graffiti & UV weatherproof sealing'],
      materials: ['Mineral Silicate Pigments', 'High-Durability Exterior Acrylics', 'UV Protective Clear Sealers', 'Cast Architectural Wall Reliefs'],
      related_category: 'Murals',
      display_order: 2,
    },
    {
      slug: 'concept-development-and-ideation',
      number_index: '03',
      title: 'Concept Development and Ideation',
      subtitle: 'Creative ideation, 3D architectural visualisation, and material exploration',
      summary: 'Original artistic ideation, cultural research, preliminary sketches, 3D CGI architectural visualisations, and material prototyping ahead of fabrication.',
      full_description: 'Every landmark begins with rigorous spatial ideation. We work alongside urban planners, architects, and developers during schematic stages to craft compelling conceptual narratives, daylight and twilight 3D visualisations, dimensioned elevation studies, and physical material swatches before committing to full-scale production.',
      banner_image: PAVILION_IMG,
      applications: ['Civic & infrastructure masterplans', 'Architectural competition proposals', 'District creative placemaking concepts', 'Institutional landmark studies', 'Spatial threshold ideation'],
      capabilities: ['Curatorial & cultural research', 'Hand sketches & mood framing', '3D CGI architectural visualisation', 'Site sightline & scale studies', 'Material & finish research swatches'],
      materials: ['3D Spatial & Architectural Visualisations', 'Scale Physical Maquettes', 'Material Finish Sample Boards'],
      related_category: 'Public Art',
      display_order: 3,
    },
    {
      slug: 'art-direction-and-creative-consultancy',
      number_index: '04',
      title: 'Art and Creative Consultancy and Project Management',
      subtitle: 'End-to-end curatorial leadership, procurement advisory, and turnkey commission delivery',
      summary: 'Comprehensive creative consultancy and four-stage project management guiding briefs, engineering, workshop fabrication, and site handover.',
      full_description: 'For ministries, diplomatic missions, institutional boards, and property developers, BINEY WILSON CONSULT provides structured art direction and full project management. We oversee feasibility budgeting, structural and engineering alignment, artisan workshop quality control, heavy logistics, site rigging, and formal archival handover.',
      banner_image: STUDIO_IMG,
      applications: ['Public & municipal art programmes', 'Diplomatic summits & state commissions', 'Corporate & commercial developments', 'Museum & memorial precincts', 'Multi-contractor installation coordination'],
      capabilities: ['Commission brief & scope authoring', 'Budget & milestone scheduling', 'Architect & civil engineer coordination', 'Workshop quality assurance & crating', 'Turnkey site supervision & handover'],
      materials: ['Commission Dossiers & Shop Drawings', 'Structural & Rigging Schedules', 'Archival Care & Maintenance Plans'],
      related_category: 'Corporate Commissions',
      display_order: 4,
    },
  ];

  // Remove old consolidated or removed slugs
  const obsoleteSlugs = ['public-art-and-installations', 'creative-placemaking', 'bespoke-artistic-fabrication', 'bwc-prisms'];
  const delStmt = db.prepare('DELETE FROM services WHERE slug = ?');
  for (const slug of obsoleteSlugs) {
    delStmt.run(slug);
  }

  const findStmt = db.prepare('SELECT id, banner_image FROM services WHERE slug = ?');
  const insertStmt = db.prepare(`
    INSERT INTO services (
      slug, number_index, title, subtitle, summary, full_description, banner_image,
      applications_json, capabilities_json, materials_json, related_category, display_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const updateStmt = db.prepare(`
    UPDATE services
    SET number_index = ?, title = ?, subtitle = ?, summary = ?, full_description = ?,
        banner_image = ?, applications_json = ?, capabilities_json = ?, materials_json = ?,
        related_category = ?, display_order = ?
    WHERE id = ?
  `);

  for (const s of coreServices) {
    const existing = findStmt.get(s.slug) as { id: number; banner_image: string } | undefined;
    if (!existing) {
      insertStmt.run(
        s.slug,
        s.number_index,
        s.title,
        s.subtitle,
        s.summary,
        s.full_description,
        s.banner_image,
        JSON.stringify(s.applications),
        JSON.stringify(s.capabilities),
        JSON.stringify(s.materials),
        s.related_category,
        s.display_order
      );
    } else {
      const nextBanner = existing.banner_image.startsWith('/uploads/')
        ? existing.banner_image
        : s.banner_image;
      updateStmt.run(
        s.number_index,
        s.title,
        s.subtitle,
        s.summary,
        s.full_description,
        nextBanner,
        JSON.stringify(s.applications),
        JSON.stringify(s.capabilities),
        JSON.stringify(s.materials),
        s.related_category,
        s.display_order,
        existing.id
      );
    }
  }
}

function seedInitialData(): void {
  const companyCount = (db.prepare('SELECT COUNT(*) as c FROM company_settings').get() as { c: number }).c;
  if (companyCount === 0) {
    db.prepare(`
      INSERT INTO company_settings (
        id, company_name, brand_statement, our_story, philosophy, vision, mission,
        values_json, capabilities_summary, email, telephone, office_address,
        business_location, map_embed_query, office_hours, linkedin_url, instagram_url,
        facebook_url, other_social_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      1,
      'BINEY WILSON CONSULT',
      'TRANSFORMING SPACES. SHAPING EXPERIENCES. CREATING LANDMARKS.',
      'BINEY WILSON CONSULT is a multidisciplinary creative and visual arts consultancy operating at the intersection of art, architecture, culture, design, and innovation. We partner with governments, corporations, property developers, architects, and cultural institutions to conceptualise, engineer, fabricate, and install ambitious visual art interventions.',
      'We believe art should transcend conventional boundaries and operate as an integral architectural and spatial force—shaping how people inhabit, remember, and connect with civic, commercial, and cultural environments.',
      'To become a recognised creative consultancy delivering exceptional artistic projects that transform environments and contribute to the visual and cultural identity of places.',
      'To develop and execute innovative artistic concepts through creativity, technical collaboration, quality craftsmanship, and professional project delivery.',
      JSON.stringify([
        'Creativity',
        'Excellence',
        'Innovation',
        'Integrity',
        'Collaboration',
        'Professionalism',
        'Cultural appreciation',
      ]),
      'Founder & Principal Artist: Yaw Nkunim, KNUST Fine Arts graduate. Est. 2001.',
      'yawnkunim@ymail.com | alornyobright28@gmail.com',
      '+233 (0) 24 894 4657 | +233 (0) 59 207 6889',
      'Accra, Ghana',
      'Accra, Ghana — 25 Years Shaping Public & Private Spaces',
      'Accra, Ghana',
      'Monday – Friday · 08:30 – 17:30 GMT (By Appointment)',
      '',
      '',
      '',
      JSON.stringify([])
    );
  }

  // Services are populated and kept synchronized via syncCoreServices()

  const teamCount = (db.prepare('SELECT COUNT(*) as c FROM team_members').get() as { c: number }).c;
  if (teamCount === 0) {
    const insertTeam = db.prepare(`
      INSERT INTO team_members (name, role, department, bio, image_url, is_placeholder, display_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    insertTeam.run(
      'Yaw Nkunim',
      'Founder & Principal Sculptor',
      'Leadership',
      'Yaw Nkunim is a Ghanaian sculptor and visual artist with 25 years of experience shaping public and private spaces. Having established Biney Wilson Consult in 2001, he leads a team of experienced and established artists in their own right—delivering monumental sculptural pieces, large-scale murals, concept development, and art and creative consultancy.',
      '/assets/aistudio/WhatsApp_Image_2026-12-06_at_12.57.07_9f0befe6.jpeg',
      0,
      1
    );
  }

  const partnersCount = (db.prepare('SELECT COUNT(*) as c FROM partners').get() as { c: number }).c;
  if (partnersCount === 0) {
    const insertPartner = db.prepare(`
      INSERT INTO partners (name, sector, logo_url, is_placeholder, display_order)
      VALUES (?, ?, ?, ?, ?)
    `);
    const initialPartners = [
      ['The Presidency, Republic of Ghana', 'Flagstaff House Monument', '/assets/aistudio/image_1a9ba716.webp'],
      ['Accra Metropolitan Assembly (AMA)', 'Municipal & Civic Commissions', '/assets/aistudio/image_6217db12.webp'],
      ['Kwame Nkrumah Memorial Park (KNMP)', 'National Heritage & Park Works', '/assets/aistudio/image_4d88f815.webp'],
      ['African Union (AU)', 'AU Summit Presidential Suite Commissions', '/assets/aistudio/image_6323f650.webp'],
    ];
    initialPartners.forEach(([name, sector, logoUrl], idx) => {
      insertPartner.run(name, sector, logoUrl, 0, idx + 1);
    });
  }

  const articlesCount = (db.prepare('SELECT COUNT(*) as c FROM articles').get() as { c: number }).c;
  if (articlesCount === 0) {
    const insertArticle = db.prepare(`
      INSERT INTO articles (slug, title, category, published_at, read_time, excerpt, content, cover_image, author)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertArticle.run(
      'monumental-sculpture-as-civic-infrastructure',
      'Monumental Sculpture as Civic Infrastructure in Rapidly Growing Cities',
      'Public Art & Urban Development',
      '2026-10-14',
      '6 min read',
      'Why permanent sculptural landmarks are moving from late-stage plaza ornamentation to foundational elements of architectural and urban placemaking.',
      `Across West Africa and international urban centres, civic plazas, corporate campuses, and transit precincts are increasingly defined not solely by their building envelopes, but by the cultural landmarks that anchor human gathering between them.\n\nWhen sculptural commissions are integrated during the schematic architectural phase rather than treated as post-construction ornamentation, they perform as spatial infrastructure. A well-sited monumental form calibrates scale across broad stone forecourts, creates natural orientation thresholds, and embeds local visual heritage directly into the permanent fabric of the city.\n\nAt BINEY WILSON CONSULT, our four-stage commissioning methodology aligns concept and feasibility with structural engineering, workshop fabrication, and turnkey site handover from day one.`,
      GOLD_AERIAL_IMG,
      'BINEY WILSON CONSULT Editorial'
    );
    insertArticle.run(
      'engineering-permanence-materials-for-tropical-climates',
      'Engineering Permanence: Selecting Metals, Stone & Mineral Pigments for Coastal Climates',
      'Materials & Artistic Techniques',
      '2026-09-28',
      '5 min read',
      'Technical considerations behind patinated bronze, weathered corten steel, and potassium silicate facade murals in high-humidity, high-UV environments.',
      `Commissioning large-scale public artwork in coastal and tropical environments demands rigorous material intelligence. High solar UV indices, salt-laden coastal air, and seasonal heavy rainfall rapidly test poorly specified finishes.\n\nFor exterior sculptural installations, silicon bronze with controlled sulphide patination and marine-grade stainless steel internal armatures provide multi-decade structural resilience without galvanic corrosion. For monumental exterior murals, breathable potassium silicate mineral pigments bond chemically with concrete and masonry substrates—resisting peeling, blistering, and chalking far longer than conventional film-forming coatings.\n\nEvery commission delivered through our consultancy includes a formal material specification and maintenance schedule tailored to the exact microclimate of the installation site.`,
      STONE_GROUND_IMG,
      'BINEY WILSON CONSULT Editorial'
    );
    insertArticle.run(
      'dialogue-between-architecture-and-bespoke-installations',
      'Spatial Dialogue: Integrating Suspended Installations into Corporate Atriums',
      'Architectural Art & Interiors',
      '2026-08-19',
      '4 min read',
      'How scale, natural daylighting, and structural rigging shape memorable suspended centrepieces for institutional and hospitality interiors.',
      `Triple-height corporate atriums and hotel lobbies present a unique spatial paradox: visually impressive in architectural section, yet often acoustically stark and humanly overwhelming at ground level.\n\nSuspended sculptural installations bridge this vertical void. By working closely with structural engineers and daylight consultants, artistic forms crafted from brushed brass, tensioned cable, and sculpted hardwood can capture shifting zenithal light while preserving clear sightlines across mezzanine galleries.\n\nSuccessful interior commissions begin with BIM/CAD spatial coordination, load-point verification, and night-shift installation choreography that respects live building operations.`,
      ATRIUM_IMG,
      'BINEY WILSON CONSULT Editorial'
    );
  }
}

export function getCompanySettings(): CompanySettings {
  const row = db.prepare('SELECT * FROM company_settings WHERE id = 1').get() as Record<string, string>;
  return {
    company_name: row.company_name,
    brand_statement: row.brand_statement,
    our_story: row.our_story,
    philosophy: row.philosophy,
    vision: row.vision,
    mission: row.mission,
    values_list: JSON.parse(row.values_json || '[]'),
    capabilities_summary: row.capabilities_summary,
    email: row.email,
    telephone: row.telephone,
    office_address: row.office_address,
    business_location: row.business_location,
    map_embed_query: row.map_embed_query,
    office_hours: row.office_hours,
    linkedin_url: row.linkedin_url,
    instagram_url: row.instagram_url,
    facebook_url: row.facebook_url,
    other_social: JSON.parse(row.other_social_json || '[]'),
  };
}

export function mapServiceRow(row: Record<string, unknown>): ServiceItem {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    number_index: String(row.number_index),
    title: String(row.title),
    subtitle: String(row.subtitle),
    summary: String(row.summary),
    full_description: String(row.full_description),
    banner_image: String(row.banner_image),
    applications: JSON.parse(String(row.applications_json || '[]')),
    capabilities: JSON.parse(String(row.capabilities_json || '[]')),
    materials: JSON.parse(String(row.materials_json || '[]')),
    related_category: String(row.related_category) as ServiceItem['related_category'],
    display_order: Number(row.display_order),
  };
}

export function mapProjectRow(row: Record<string, unknown>): Project {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    category: String(row.category) as Project['category'],
    client_institution: String(row.client_institution),
    location: String(row.location),
    year: String(row.year),
    brief_summary: String(row.brief_summary),
    background: String(row.background),
    creative_brief: String(row.creative_brief),
    artistic_concept: String(row.artistic_concept),
    design_development: String(row.design_development),
    materials_techniques: String(row.materials_techniques),
    fabrication_execution: String(row.fabrication_execution),
    installation_process: String(row.installation_process),
    final_work: String(row.final_work),
    hero_image: String(row.hero_image),
    thumbnail_image: row.thumbnail_image ? String(row.thumbnail_image) : null,
    before_image: row.before_image ? String(row.before_image) : null,
    after_image: row.after_image ? String(row.after_image) : null,
    gallery_images: JSON.parse(String(row.gallery_images_json || '[]')),
    behind_the_scenes_images: JSON.parse(String(row.behind_the_scenes_json || '[]')),
    video_url: row.video_url ? String(row.video_url) : null,
    alt_text: row.alt_text ? String(row.alt_text) : null,
    source_photo: row.source_photo ? String(row.source_photo) : null,
    review_note: row.review_note ? String(row.review_note) : null,
    priority_review: Boolean(row.priority_review),
    is_studio_cutout: Boolean(row.is_studio_cutout),
    is_public_work: Boolean(row.is_public_work),
    aspect_ratio: row.aspect_ratio ? String(row.aspect_ratio) : '4/3',
    project_stage: (row.project_stage ? String(row.project_stage) : 'Finished Piece') as Project['project_stage'],
    featured: Boolean(row.featured),
    is_placeholder: Boolean(row.is_placeholder),
    display_order: Number(row.display_order),
    created_at: String(row.created_at),
  };
}

export function getAllServices(): ServiceItem[] {
  const rows = db.prepare('SELECT * FROM services ORDER BY display_order ASC, id ASC').all() as Record<string, unknown>[];
  return rows.map(mapServiceRow);
}

export function getAllProjects(): Project[] {
  const rows = db.prepare('SELECT * FROM projects ORDER BY display_order ASC, id DESC').all() as Record<string, unknown>[];
  return rows.map(mapProjectRow);
}

export function getAllTeam(): TeamMember[] {
  const rows = db.prepare('SELECT * FROM team_members ORDER BY display_order ASC, id ASC').all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    role: String(r.role),
    department: String(r.department) as TeamMember['department'],
    bio: String(r.bio),
    image_url: r.image_url ? String(r.image_url) : null,
    is_placeholder: Boolean(r.is_placeholder),
    display_order: Number(r.display_order),
  }));
}

export function getAllPartners(): PartnerItem[] {
  const rows = db.prepare('SELECT * FROM partners ORDER BY display_order ASC, id ASC').all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    sector: String(r.sector),
    logo_url: r.logo_url ? String(r.logo_url) : null,
    is_placeholder: Boolean(r.is_placeholder),
    display_order: Number(r.display_order),
  }));
}

export function getAllTestimonials(): TestimonialItem[] {
  const rows = db.prepare('SELECT * FROM testimonials ORDER BY display_order ASC, id ASC').all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: Number(r.id),
    quote: String(r.quote),
    author_name: String(r.author_name),
    author_role: String(r.author_role),
    organization: String(r.organization),
    is_placeholder: Boolean(r.is_placeholder),
    display_order: Number(r.display_order),
  }));
}

export function getAllArticles(): Article[] {
  return db.prepare('SELECT * FROM articles ORDER BY published_at DESC, id DESC').all() as Article[];
}

export function getAllEnquiries(): Enquiry[] {
  const enquiries = db.prepare('SELECT * FROM enquiries ORDER BY created_at DESC, id DESC').all() as Record<string, unknown>[];
  const filesStmt = db.prepare('SELECT * FROM enquiry_files WHERE enquiry_id = ? ORDER BY id ASC');
  return enquiries.map((e) => ({
    id: Number(e.id),
    reference_code: String(e.reference_code),
    full_name: String(e.full_name),
    company: String(e.company),
    job_title: String(e.job_title),
    email: String(e.email),
    telephone: String(e.telephone),
    project_title: String(e.project_title),
    project_category: String(e.project_category),
    project_location: String(e.project_location),
    project_description: String(e.project_description),
    intended_purpose: String(e.intended_purpose),
    approximate_dimensions: String(e.approximate_dimensions),
    installation_environment: String(e.installation_environment),
    preferred_materials: String(e.preferred_materials),
    budget_range: String(e.budget_range),
    commencement_date: String(e.commencement_date),
    completion_date: String(e.completion_date),
    consent_given: Boolean(e.consent_given),
    status: String(e.status) as Enquiry['status'],
    admin_notes: String(e.admin_notes || ''),
    ai_brief_summary: e.ai_brief_summary ? String(e.ai_brief_summary) : null,
    created_at: String(e.created_at),
    files: filesStmt.all(Number(e.id)) as EnquiryFile[],
  }));
}

export function getAllContactMessages(): ContactMessage[] {
  return db.prepare('SELECT * FROM contact_messages ORDER BY created_at DESC, id DESC').all() as ContactMessage[];
}
