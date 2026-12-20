import { translateFields } from '../components/admin/AdminInputs';
import type { Language, LocalizedText, PortfolioData } from '../types/portfolio';

interface FieldRef {
  key: string;
  get: (data: PortfolioData) => LocalizedText;
}

function getAllLocalizedRefs(data: PortfolioData): FieldRef[] {
  const refs: FieldRef[] = [
    { key: 'profile.name', get: (d) => d.profile.name },
    { key: 'profile.title', get: (d) => d.profile.title },
    { key: 'profile.kicker', get: (d) => d.profile.kicker },
    { key: 'profile.headline', get: (d) => d.profile.headline },
    { key: 'profile.bio', get: (d) => d.profile.bio },
    { key: 'profile.about', get: (d) => d.profile.about },
    { key: 'profile.aboutSecondary', get: (d) => d.profile.aboutSecondary },
    { key: 'profile.location', get: (d) => d.profile.location },
    { key: 'profile.availability', get: (d) => d.profile.availability },
    { key: 'resume.title', get: (d) => d.resume.title },
    { key: 'resume.summary', get: (d) => d.resume.summary },
    { key: 'siteCopy.footerTagline', get: (d) => d.siteCopy.footerTagline },
    { key: 'siteCopy.copyrightText', get: (d) => d.siteCopy.copyrightText },
    { key: 'siteCopy.contactHeading', get: (d) => d.siteCopy.contactHeading },
    { key: 'siteCopy.contactLead', get: (d) => d.siteCopy.contactLead },
    { key: 'siteCopy.heroPrimaryCta', get: (d) => d.siteCopy.heroPrimaryCta },
    { key: 'siteCopy.heroSecondaryCta', get: (d) => d.siteCopy.heroSecondaryCta },
  ];

  data.stats.forEach((_, idx) => {
    refs.push({ key: `stats.${idx}.label`, get: (d) => d.stats[idx].label });
  });
  data.projects.forEach((_, idx) => {
    refs.push({ key: `projects.${idx}.title`, get: (d) => d.projects[idx].title });
    refs.push({ key: `projects.${idx}.summary`, get: (d) => d.projects[idx].summary });
    refs.push({ key: `projects.${idx}.description`, get: (d) => d.projects[idx].description });
  });
  data.timeline.forEach((_, idx) => {
    refs.push({ key: `timeline.${idx}.title`, get: (d) => d.timeline[idx].title });
    refs.push({ key: `timeline.${idx}.organization`, get: (d) => d.timeline[idx].organization });
    refs.push({ key: `timeline.${idx}.location`, get: (d) => d.timeline[idx].location });
    refs.push({ key: `timeline.${idx}.description`, get: (d) => d.timeline[idx].description });
  });
  data.certificates.forEach((_, idx) => {
    refs.push({ key: `certificates.${idx}.title`, get: (d) => d.certificates[idx].title });
    refs.push({ key: `certificates.${idx}.organization`, get: (d) => d.certificates[idx].organization });
  });
  data.services.forEach((_, idx) => {
    refs.push({ key: `services.${idx}.title`, get: (d) => d.services[idx].title });
    refs.push({ key: `services.${idx}.description`, get: (d) => d.services[idx].description });
    refs.push({ key: `services.${idx}.deliverable`, get: (d) => d.services[idx].deliverable });
  });
  data.blog.forEach((_, idx) => {
    refs.push({ key: `blog.${idx}.category`, get: (d) => d.blog[idx].category });
    refs.push({ key: `blog.${idx}.title`, get: (d) => d.blog[idx].title });
    refs.push({ key: `blog.${idx}.summary`, get: (d) => d.blog[idx].summary });
    refs.push({ key: `blog.${idx}.content`, get: (d) => d.blog[idx].content });
  });
  data.testimonials.forEach((_, idx) => {
    refs.push({ key: `testimonials.${idx}.role`, get: (d) => d.testimonials[idx].role });
    refs.push({ key: `testimonials.${idx}.organization`, get: (d) => d.testimonials[idx].organization });
    refs.push({ key: `testimonials.${idx}.quote`, get: (d) => d.testimonials[idx].quote });
  });

  return refs;
}

export function countMissingTranslations(data: PortfolioData, target: Language): number {
  const source: Language = target === 'am' ? 'en' : 'am';
  return getAllLocalizedRefs(data).filter((ref) => {
    const field = ref.get(data);
    return !field[target]?.trim() && Boolean(field[source]?.trim());
  }).length;
}

export async function translateMissingPortfolioFields(
  data: PortfolioData,
  target: Language,
): Promise<{ updated: PortfolioData; translatedCount: number; error?: string }> {
  const source: Language = target === 'am' ? 'en' : 'am';
  const refs = getAllLocalizedRefs(data);
  const missingEntries: Array<[string, string]> = [];

  for (const ref of refs) {
    const field = ref.get(data);
    if (!field[target]?.trim() && field[source]?.trim()) {
      missingEntries.push([ref.key, field[source].trim()]);
    }
  }

  if (missingEntries.length === 0) {
    return { updated: data, translatedCount: 0 };
  }

  const next: PortfolioData = structuredClone(data);
  const refMap = new Map(refs.map((r) => [r.key, r]));
  let translatedCount = 0;

  // Send in safe batches of 20 keys (within server limit of 30)
  const chunkSize = 20;
  for (let i = 0; i < missingEntries.length; i += chunkSize) {
    const chunk = Object.fromEntries(missingEntries.slice(i, i + chunkSize));
    const result = await translateFields(chunk, target);
    if (result.error) {
      return {
        updated: next,
        translatedCount,
        error: result.error,
      };
    }
    const tx = result.translations ?? {};
    for (const [key, value] of Object.entries(tx)) {
      const ref = refMap.get(key);
      if (ref && value.trim()) {
        ref.get(next)[target] = value.trim();
        translatedCount += 1;
      }
    }
  }

  return { updated: next, translatedCount };
}
