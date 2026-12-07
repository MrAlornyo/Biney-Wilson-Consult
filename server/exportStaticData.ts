import fs from 'fs';
import path from 'path';
import {
  getAllArticles,
  getAllPartners,
  getAllProjects,
  getAllServices,
  getAllTeam,
  getAllTestimonials,
  getCompanySettings,
  initDatabase,
} from './db';

initDatabase();

const payload = {
  company: getCompanySettings(),
  projects: getAllProjects(),
  services: getAllServices(),
  team: getAllTeam(),
  partners: getAllPartners(),
  testimonials: getAllTestimonials(),
  articles: getAllArticles(),
};

const outDir = path.resolve(process.cwd(), 'public', 'data');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'bootstrap.json');
fs.writeFileSync(outPath, JSON.stringify(payload, null, 2), 'utf8');
console.log(
  `Exported static bootstrap data to ${outPath} (${payload.projects.length} projects, ${payload.services.length} services, ${payload.partners.length} partners, ${payload.articles.length} articles)`
);
