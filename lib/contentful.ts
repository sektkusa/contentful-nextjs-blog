import { createClient } from 'contentful';

export const cda = createClient({
  space: process.env.NEXT_PUBLIC_CTFL_SPACE_ID!,
  accessToken: process.env.CTFL_CDA_TOKEN!,
  environment: process.env.CTFL_ENVIRONMENT || 'master', // ✅ here
  host: 'cdn.contentful.com',
});
