/**
 * Package version.
 *
 * Read from package.json at runtime (from src/ and from dist/) so the CLI
 * output and the MCP server metadata never drift from the published package.
 */

import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pkg = require('../package.json') as { version: string };

export const VERSION = pkg.version;
