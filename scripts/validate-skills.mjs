#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const skillsDir = path.join(rootDir, 'skills');

const NAME_REGEX = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MAX_NAME_LEN = 64;
const MAX_DESC_LEN = 1024;
const RECOMMENDED_MAX_LINES = 200;

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return null;

  const rawYaml = match[1];
  const body = match[2];
  const fields = {};

  for (const line of rawYaml.split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (kv) {
      fields[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim();
    }
  }
  return { fields, body };
}

function validate() {
  if (!fs.existsSync(skillsDir)) {
    console.error('ERROR: skills/ directory not found.');
    process.exit(1);
  }

  const entries = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name));

  if (entries.length === 0) {
    console.error('ERROR: No skill directories found in skills/.');
    process.exit(1);
  }

  let errorCount = 0;
  let warningCount = 0;

  for (const dir of entries) {
    const skillPath = path.join(skillsDir, dir.name);
    const skillFile = path.join(skillPath, 'SKILL.md');
    const errors = [];
    const warnings = [];

    if (!fs.existsSync(skillFile)) {
      errors.push('Missing SKILL.md');
    } else {
      const content = fs.readFileSync(skillFile, 'utf8');
      const lines = content.split(/\r?\n/).length;
      const parsed = parseFrontmatter(content);

      if (!parsed) {
        errors.push('Missing or malformed YAML frontmatter');
      } else {
        const { name, description } = parsed.fields;

        if (!name) {
          errors.push('Missing required frontmatter field: name');
        } else {
          if (name !== dir.name) {
            errors.push(`Frontmatter name "${name}" does not match folder name "${dir.name}"`);
          }
          if (!NAME_REGEX.test(name)) {
            errors.push(`Invalid name "${name}" (must be lowercase alphanumeric with single hyphens)`);
          }
          if (name.length > MAX_NAME_LEN) {
            errors.push(`Name exceeds ${MAX_NAME_LEN} chars (${name.length})`);
          }
        }

        if (!description) {
          errors.push('Missing required frontmatter field: description');
        } else if (description.length > MAX_DESC_LEN) {
          errors.push(`Description exceeds ${MAX_DESC_LEN} chars (${description.length})`);
        }

        if (lines > RECOMMENDED_MAX_LINES) {
          warnings.push(`SKILL.md is ${lines} lines (recommended <= ${RECOMMENDED_MAX_LINES} for progressive disclosure)`);
        }

        // Verify all referenced files under references/ exist
        const refMatches = [...parsed.body.matchAll(/references\/([a-zA-Z0-9._/-]+)/g)];
        for (const m of refMatches) {
          const refFile = path.join(skillPath, 'references', m[1]);
          if (!fs.existsSync(refFile)) {
            errors.push(`Broken reference link: references/${m[1]}`);
          }
        }
      }
    }

    if (errors.length > 0) {
      errorCount += errors.length;
      console.error(`FAIL  ${dir.name}`);
      for (const e of errors) console.error(`      - ${e}`);
    } else {
      console.log(`PASS  ${dir.name}`);
    }
    for (const w of warnings) {
      warningCount += 1;
      console.warn(`      WARN: ${w}`);
    }
  }

  console.log(`\nValidated ${entries.length} skills: ${errorCount} error(s), ${warningCount} warning(s).`);
  if (errorCount > 0) process.exit(1);
}

validate();
