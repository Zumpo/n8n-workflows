import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const WORKFLOWS_DIR = join(ROOT, 'workflows');
const SECRET_RE = /(?:sk_[a-z]+_[a-zA-Z0-9]{8,}|Bearer\s+[a-zA-Z0-9._-]{16,}|ghp_[a-zA-Z0-9]{20,}|xox[baprs]-[a-zA-Z0-9-]{10,})/i;
const NON_ASCII_RE = /[^\x09\x0A\x0D\x20-\x7E]/;

function walkJsonFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir).sort()) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...walkJsonFiles(full));
    } else if (entry.endsWith('.json')) {
      results.push(full);
    }
  }
  return results;
}

const errors = [];
const files = walkJsonFiles(WORKFLOWS_DIR);

if (files.length === 0) {
  errors.push('No workflow JSON files found under workflows/.');
}

for (const absPath of files) {
  const rel = relative(ROOT, absPath);
  const raw = readFileSync(absPath, 'utf8');

  if (SECRET_RE.test(raw)) {
    errors.push(`${rel}: potential secret or API token detected`);
  }
  if (NON_ASCII_RE.test(raw)) {
    errors.push(`${rel}: contains non-ASCII characters`);
  }

  let wf;
  try {
    wf = JSON.parse(raw);
  } catch (err) {
    errors.push(`${rel}: invalid JSON (${err.message})`);
    continue;
  }

  if (typeof wf.name !== 'string' || wf.name.trim().length === 0) {
    errors.push(`${rel}: missing workflow name`);
  }
  if (!Array.isArray(wf.nodes) || wf.nodes.length < 3) {
    errors.push(`${rel}: expected at least 3 nodes (including Sticky Note)`);
    continue;
  }
  if (typeof wf.connections !== 'object' || wf.connections === null) {
    errors.push(`${rel}: missing connections object`);
    continue;
  }
  if (wf.active !== false) {
    errors.push(`${rel}: active must be false`);
  }

  const nodeNames = new Set();
  const nodeIds = new Set();
  let stickyCount = 0;
  let zumpoCount = 0;

  for (const node of wf.nodes) {
    if (typeof node.id !== 'string' || !node.id) errors.push(`${rel}: node missing id`);
    if (nodeIds.has(node.id)) errors.push(`${rel}: duplicate node id "${node.id}"`);
    nodeIds.add(node.id);

    if (typeof node.name !== 'string' || !node.name) errors.push(`${rel}: node missing name`);
    if (nodeNames.has(node.name)) errors.push(`${rel}: duplicate node name "${node.name}"`);
    nodeNames.add(node.name);

    if (!Array.isArray(node.position) || node.position.length !== 2) {
      errors.push(`${rel}: node "${node.name}" has invalid position`);
    }
    if (node.type === 'n8n-nodes-base.stickyNote') {
      stickyCount += 1;
      if (String(node.parameters?.content ?? '').trim().length < 40) {
        errors.push(`${rel}: Sticky Note content is too short`);
      }
    }
    if (node.type === 'n8n-nodes-zumpo.zumpo' || node.type === 'n8n-nodes-zumpo.zumpoTrigger') {
      zumpoCount += 1;
    }
  }

  if (stickyCount < 1) errors.push(`${rel}: missing Setup Guide Sticky Note`);
  if (zumpoCount < 1) errors.push(`${rel}: missing Zumpo node`);

  const connected = new Set();
  for (const [src, outputs] of Object.entries(wf.connections)) {
    if (!nodeNames.has(src)) errors.push(`${rel}: connection source "${src}" not found in nodes`);
    connected.add(src);
    for (const groups of Object.values(outputs)) {
      for (const targets of groups) {
        for (const target of targets) {
          if (!nodeNames.has(target.node)) {
            errors.push(`${rel}: connection target "${target.node}" from "${src}" not found in nodes`);
          }
          connected.add(target.node);
        }
      }
    }
  }

  for (const node of wf.nodes) {
    if (node.type === 'n8n-nodes-base.stickyNote') continue;
    if (!connected.has(node.name)) {
      errors.push(`${rel}: disconnected node "${node.name}"`);
    }
  }
}

// Check CATALOG.json parity
const catalogPath = join(ROOT, 'CATALOG.json');
if (!existsSync(catalogPath)) {
  errors.push('Missing CATALOG.json');
} else {
  const catalogRaw = readFileSync(catalogPath, 'utf8');
  if (NON_ASCII_RE.test(catalogRaw)) errors.push('CATALOG.json contains non-ASCII characters');
  const catalog = JSON.parse(catalogRaw);
  const diskPaths = new Set(files.map((f) => relative(ROOT, f)));
  const catalogPaths = new Set(catalog.workflows.map((w) => w.path));
  if (catalog.totalWorkflows !== catalog.workflows.length) {
    errors.push(`CATALOG.json totalWorkflows (${catalog.totalWorkflows}) != workflows.length (${catalog.workflows.length})`);
  }
  for (const p of diskPaths) {
    if (!catalogPaths.has(p)) errors.push(`Workflow on disk missing from CATALOG.json: ${p}`);
  }
  for (const p of catalogPaths) {
    if (!diskPaths.has(p)) errors.push(`Workflow in CATALOG.json missing on disk: ${p}`);
  }
}

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  for (const err of errors) console.error('  -', err);
  process.exit(1);
}

console.log(`OK: validated ${files.length} n8n workflows and CATALOG.json with 0 errors.`);
