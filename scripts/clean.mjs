import { rmSync } from 'node:fs';

// Eleventy does not delete old output, so a build starts from an empty _site.
rmSync(new URL('../_site', import.meta.url), { recursive: true, force: true });
