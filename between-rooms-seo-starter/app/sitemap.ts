import type { MetadataRoute } from 'next';
function origin(){return process.env.VERCEL_PROJECT_PRODUCTION_URL?`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`:'http://localhost:3000'}
export default function sitemap():MetadataRoute.Sitemap{return ['','/guide','/system-requirements'].map((path)=>({url:`${origin()}${path}`,lastModified:new Date(),changeFrequency:'weekly',priority:path?0.8:1}))}
