import { fileURLToPath } from 'node:url';

const workspace = fileURLToPath(new URL('../..', import.meta.url));

export default {
  poweredByHeader: false,
  turbopack: { root: workspace },
};
