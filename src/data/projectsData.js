import projectsJson from './projects.json';
import projectImagesJson from './projectImages.json';

/**
 * Single source of truth for all portfolio projects.
 * Metadata: projects.json | Images: projectImages.json → src/assets/Images/{assetFolder}/
 */

const imageModules = import.meta.glob('../assets/Images/**/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

function naturalSort(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
}

function buildImagesByFolder() {
  const byFolder = {};

  for (const [path, src] of Object.entries(imageModules)) {
    const relative = path.replace('../assets/Images/', '');
    const slashIndex = relative.indexOf('/');
    if (slashIndex === -1) continue;

    const folder = relative.slice(0, slashIndex);
    const file = relative.slice(slashIndex + 1);

    if (!byFolder[folder]) byFolder[folder] = [];
    byFolder[folder].push({ file, src, alt: file.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ') });
  }

  for (const folder of Object.keys(byFolder)) {
    byFolder[folder].sort((a, b) => naturalSort(a.file, b.file));
  }

  return byFolder;
}

const imagesByFolder = buildImagesByFolder();

export function getProjectImageConfig(projectId) {
  return projectImagesJson.projects[projectId] ?? null;
}

export function getProjectImages(projectId) {
  const config = getProjectImageConfig(projectId);
  if (!config?.assetFolder) return [];

  return imagesByFolder[config.assetFolder] ?? [];
}

export const projects = [...projectsJson.projects].sort(
  (a, b) => (a.order ?? 0) - (b.order ?? 0),
);
