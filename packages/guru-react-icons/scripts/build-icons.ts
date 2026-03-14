import { transform } from '@svgr/core';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ICONS_DIR = path.resolve(__dirname, '../src/icons');
const COMPONENTS_DIR = path.resolve(__dirname, '../src/components/icons');
const INDEX_FILE = path.resolve(__dirname, '../src/index.ts');

const toPascalCase = (str: string) =>
  str
    .replace(/.svg$/, '')
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');

async function buildIcons() {
  try {
    // Ensure directories exist
    await fs.mkdir(COMPONENTS_DIR, { recursive: true });

    const files = await fs.readdir(ICONS_DIR);
    const svgFiles = files.filter((f) => f.endsWith('.svg'));

    console.log(`Found ${svgFiles.length} SVG files.`);

    const exports: string[] = [];

    for (const file of svgFiles) {
      const componentName = toPascalCase(file);
      const filePath = path.join(ICONS_DIR, file);
      const svgCode = (await fs.readFile(filePath, 'utf-8')).replace(/<!--[\s\S]*?-->/g, '');
      // We'll wrap it in IconBase
      const pathMatch = svgCode.match(/<svg[^>]*>([\s\S]*?)<\/svg>/);
      const viewBoxMatch = svgCode.match(/viewBox="([^"]+)"/);
      if (!pathMatch) continue;
      let paths = pathMatch[1].trim();
      paths = paths.replace(/#000000/g, 'currentColor');
      const viewBox = viewBoxMatch ? viewBoxMatch[1] : '0 0 24 24';

      const componentCode = `
import { forwardRef } from 'react';
import { IconBase } from '../IconBase';
import { IconProps } from '../../types';

export const ${componentName} = forwardRef<SVGSVGElement, IconProps>((props, ref) => (
  <IconBase ref={ref} name="${file.replace('.svg', '')}" viewBox="${viewBox}" {...props}>
    ${paths}
  </IconBase>
));

${componentName}.displayName = '${componentName}';
`;

      await fs.writeFile(
        path.join(COMPONENTS_DIR, `${componentName}.tsx`),
        componentCode.trim() + '\n'
      );

      exports.push(`export * from './components/icons/${componentName}';`);
      console.log(`Generated component: ${componentName}`);
    }

    // Generate src/index.ts
    // Add manual exports for types if needed
    const indexContent = [
      `export * from './types';`,
      `export * from './components/IconBase';`,
      ...exports,
    ].join('\n') + '\n';

    await fs.writeFile(INDEX_FILE, indexContent);
    console.log(`Generated ${INDEX_FILE}`);

    console.log('Build icons completed successfully!');
  } catch (error) {
    console.error('Error building icons:', error);
    process.exit(1);
  }
}

buildIcons();
