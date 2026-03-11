import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas';

export default defineConfig({
  name: 'default',
  title: 'Streetshop.at',

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'w2pfqfz5',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },

  basePath: '/studio',

  // Enable CORS and authentication
  cors: {
    allowCredentials: true,
  },
});
