import type { Config } from 'tailwindcss';
import { divyanshTailwindPreset } from '@divyansh/shared/tailwind-preset';

const config: Config = {
  presets: [divyanshTailwindPreset],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
};

export default config;
