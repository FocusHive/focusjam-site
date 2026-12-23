/**
 * deps.spec.ts: every dependency in package.json is pinned to a version.
 *
 * A floating specifier such as "latest" or "*" lets a fresh install pull a
 * different version than the lock file records, and Renovate (the Dependency
 * Dashboard, FocusHive/focusjam-site#1) cannot raise update MRs for it.
 */
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const pkg = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8'));
const FLOATING = /^(latest|next|\*|x|)$/i;

for (const field of ['dependencies', 'devDependencies'] as const) {
  for (const [name, spec] of Object.entries<string>(pkg[field] ?? {})) {
    test(`${field}: ${name} is pinned`, () => {
      expect(spec.trim(), `${name} uses a floating specifier`).not.toMatch(FLOATING);
    });
  }
}

const lock = JSON.parse(readFileSync(join(__dirname, '..', 'package-lock.json'), 'utf8'));

for (const field of ['dependencies', 'devDependencies'] as const) {
  for (const [name, spec] of Object.entries<string>(pkg[field] ?? {})) {
    test(`${field}: ${name} lock file resolves the pinned version`, () => {
      expect(lock.packages[`node_modules/${name}`]?.version).toBe(spec);
    });
  }
}
