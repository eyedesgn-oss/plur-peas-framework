// Portable metadata and routing helpers.
export function normalizeText(input) {
  return input.replace(/\s+/g, ' ').trim();
}

export function stripMarkdown(input) {
  return input
    .replace(/\r\n?/g, '\n')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s{0,3}([-*+]|\d+[.)])\s+/gm, '')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/~~(.*?)~~/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\\([\\`*_{}()[\]#+.!-])/g, '$1');
}

export function sanitizeMaybeMarkdown(input) {
  if (typeof input !== 'string') return undefined;
  const trimmed = input.trim();
  if (!trimmed) return undefined;
  return /^(https?:)?\/\//i.test(trimmed)
    ? trimmed : normalizeText(stripMarkdown(trimmed)) || undefined;
}

export function mergeSeo(primary, fallback) {
  return {
    ...fallback,
    ...primary,
    metaImage: primary?.metaImage ?? fallback?.metaImage,
    openGraph: primary?.openGraph ?? fallback?.openGraph,
  };
}

export function createBuildCanonicalUrl({routes, routeKinds, buildUrl}) {
  return async function buildCanonicalUrl(routeId) {
    const route = routes[routeId];
    return route?.kind === routeKinds.STATIC ? buildUrl(routeId) : null;
  };
}
