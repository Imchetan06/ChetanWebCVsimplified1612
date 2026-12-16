// Optional local export. No dependencies, network requests or publishing.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const files = new Set([
  'index.html', 'css/style.css', 'js/script.js', 'js/pwa.js', 'manifest.webmanifest',
  'service-worker.js', 'assets/resume.pdf',
  'assets/automobile-interest/Dealership visits and Test Drive Record.pdf',
  ...['app-icon-192.png', 'app-icon-512.png', 'apple-touch-icon.png'].map(name => 'assets/icons/' + name),
  ...['inter', 'plus-jakarta-sans'].flatMap(name => [
    'assets/fonts/' + name + '.woff2', 'assets/fonts/' + name + '-OFL.txt'
  ]),
  ...['portrait-400.webp', 'portrait-800.webp', 'profile.jpg', 'cad.webp', 'branding.webp',
    'nutrition.webp', 'automotive.webp'].map(name => 'assets/web/' + name),
  ...['metso_logo', 'Suzuki-motorcycle'].map(name => 'assets/company-logos/' + name + '.jpg'),
  ...['Adobe', 'University of Michigan', 'Internshala', 'Shoolini university', 'learnkarts_logo',
    'metso_logo', 'outskillcom_logo', 'Starweaver'].map(name => 'assets/certification-logos/' + name + '.jpg'),
  ...[
    'Adobe Graphic Designer 5 courses',
    'Generative AI as a Learning Design Partner',
    'Generative AI Content Creation',
    'Mastering Persuasive Communication',
    'Professional communication and personal development certificate - Shoolini',
    'Entrepreneurship 101 certificate - Shoolini',
    'Image Editing',
    'Design Fundamentals with AI',
    'Effective Collaboration & Teamwork Skills for Professionals',
    'Graphic Design',
    'Effective Communication Skills',
    'Personal Productivity, Time Management and Prioritization',
    'Generative AI Mastermind_Outskill',
    'Time Management Skills',
    'Digital Marketing_Internshala'
  ].map(name => 'assets/Files/Certification pdfs/' + name + '.pdf')
]);

// Check case as well as existence on case-insensitive development machines.
function checkFile(file) {
  if (!files.has(file)) throw new Error('Review the export list for ' + file);
  let directory = root;
  for (const part of file.split('/')) {
    if (!readdirSync(directory).includes(part)) throw new Error('Missing or wrong case in ' + file);
    directory = join(directory, part);
  }
  if (!statSync(directory).isFile()) throw new Error('Expected a file at ' + file);
}

const html = readFileSync(join(root, 'index.html'), 'utf8');
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
if (new Set(ids).size !== ids.length) throw new Error('Duplicate HTML ID');
const linked = new Set();
for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (ref.startsWith('#')) {
    if (!ids.includes(ref.slice(1))) throw new Error('Unknown fragment ' + ref);
  } else if (!/^(?:https:|mailto:)/.test(ref)) {
    linked.add(decodeURIComponent(ref));
  }
}
for (const [, set] of html.matchAll(/srcset="([^"]+)"/g)) {
  for (const candidate of set.split(',')) linked.add(decodeURIComponent(candidate.trim().split(/\s+/)[0]));
}
for (const icon of JSON.parse(readFileSync(join(root, 'manifest.webmanifest'))).icons) linked.add(icon.src);
for (const file of linked) checkFile(file);
for (const file of files) {
  if (file.endsWith('.pdf') && !linked.has(file)) throw new Error('Unlinked PDF in export list: ' + file);
  checkFile(file);
}

const arg = process.argv[2];
if (!arg || arg === '--check') {
  console.log('Checked local references and ' + files.size + ' export files. No files written.');
} else {
  const output = resolve(arg);
  if (existsSync(output) || (output + sep).toLowerCase().startsWith(root.toLowerCase())) {
    throw new Error('Choose a new folder outside the source tree.');
  }
  mkdirSync(output);
  for (const file of files) {
    const destination = join(output, file);
    mkdirSync(dirname(destination), { recursive: true });
    copyFileSync(join(root, file), destination);
  }
  console.log('Copied ' + files.size + ' files into ' + output);
}
