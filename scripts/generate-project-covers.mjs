import { mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outputDirectory = path.join(root, 'public/assets/project-covers');
const covers = [
  { source: 'public/assets/portfolio/projects/internal-email-system-leadmaster-desktop.svg', output: 'Project Cover - Internal Email System - LeadMASTER.png' },
  { source: 'public/assets/multi_ai_agent_laptop_view.png', output: 'Project Cover - Master AI - Multi-Agent Workspace.png' },
  { source: 'public/assets/portfolio/projects/desktopview-proctorava.png', output: 'Project Cover - Proctorava Learning Management System.png' },
  { source: 'public/assets/portfolio/projects/02-knowledge-center-dashboard.svg', output: 'Project Cover - Knowledge Center System.png' },
  { source: 'public/assets/portfolio/projects/04-hris-dashboard.svg', output: 'Project Cover - HR Information System.png' },
  { source: 'public/assets/portfolio/projects/05-bolekpad-dashboard.svg', output: 'Project Cover - BOLEKpad Personal Workspace.png' },
  { source: 'public/assets/portfolio/projects/06-printing-store-dashboard.svg', output: 'Project Cover - Online Printing Store.png' },
  { source: 'public/assets/portfolio/projects/07-devai-dashboard.svg', output: 'Project Cover - Developers Playground DevAI.png' },
];

await mkdir(outputDirectory, { recursive: true });

for (const cover of covers) {
  const source = path.join(root, cover.source);
  const destination = path.join(outputDirectory, cover.output);
  await access(source);
  await sharp(source, { density: 144 })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(destination);

  const metadata = await sharp(destination).metadata();
  if (metadata.format !== 'png' || !metadata.width || !metadata.height) {
    throw new Error(`Generated project cover failed validation: ${destination}`);
  }
  console.log(`Generated ${path.relative(root, destination)} (${metadata.width}x${metadata.height})`);
}
