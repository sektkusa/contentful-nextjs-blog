/**
 * One-shot setup for Contentful:
 * - Ensures content types 'category' and 'post' exist (creates + publishes if missing)
 * - Seeds 5 categories + 8 posts (creates or updates), then publishes
 *
 * Env vars required:
 *   - CONTENTFUL_MANAGEMENT_TOKEN   (CMA token, NOT delivery token)
 *   - CONTENTFUL_SPACE_ID
 *   - CONTENTFUL_ENVIRONMENT        (default: master)
 *   - LOCALE                        (default: en-US)
 *   - UPDATE_EXISTING=1             (optional) update & republish if entry exists
 *
 * Run:
 *   macOS/Linux:
 *     export CONTENTFUL_MANAGEMENT_TOKEN=...
 *     export CONTENTFUL_SPACE_ID=...
 *     node setup-contentful.js
 *
 *   Windows PowerShell:
 *     $env:CONTENTFUL_MANAGEMENT_TOKEN="..."
 *     $env:CONTENTFUL_SPACE_ID="..."
 *     node .\setup-contentful.js
 */

const contentful = require('contentful-management');

const {
  CONTENTFUL_MANAGEMENT_TOKEN,
  CONTENTFUL_SPACE_ID,
  CONTENTFUL_ENVIRONMENT = 'master',
  LOCALE = 'en-US',
  UPDATE_EXISTING,
} = process.env;

if (!CONTENTFUL_MANAGEMENT_TOKEN || !CONTENTFUL_SPACE_ID) {
  console.error('❌ Missing env: set CONTENTFUL_MANAGEMENT_TOKEN and CONTENTFUL_SPACE_ID');
  process.exit(1);
}

const client = contentful.createClient({ accessToken: CONTENTFUL_MANAGEMENT_TOKEN });

/** ---------- Content Type Definitions ---------- */
const categoryCT = {
  id: 'category',
  name: 'Category',
  displayField: 'title',
  fields: [
    { id: 'title', name: 'Title', type: 'Symbol', required: true },
    { id: 'slug',  name: 'Slug',  type: 'Symbol', required: true },
  ],
};

const postCT = {
  id: 'post',
  name: 'Post',
  displayField: 'title',
  fields: [
    { id: 'title',         name: 'Title',         type: 'Symbol', required: true },
    { id: 'slug',          name: 'Slug',          type: 'Symbol', required: true },
    { id: 'excerpt',       name: 'Excerpt',       type: 'Symbol', required: false },
    {
      id: 'coverImage',    name: 'Cover Image',   type: 'Link',
      linkType: 'Asset',
      validations: [{ linkMimetypeGroup: ['image'] }]
    },
    { id: 'content',       name: 'Content',       type: 'RichText', required: true },
    {
      id: 'categories',    name: 'Categories',    type: 'Array',
      items: {
        type: 'Link',
        linkType: 'Entry',
        validations: [{ linkContentType: ['category'] }]
      }
    },
    { id: 'publishedDate', name: 'Published Date', type: 'Date', required: true },
  ],
};

/** ---------- Seed Data ---------- */
const CATEGORIES = [
  { id: 'cat-nextjs-basics',    title: 'Next.js Basics',      slug: 'nextjs-basics' },
  { id: 'cat-contentful-tips',  title: 'Contentful Tips',     slug: 'contentful-tips' },
  { id: 'cat-content-modeling', title: 'Content Modeling',    slug: 'content-modeling' },
  { id: 'cat-performance-isr',  title: 'Performance & ISR',   slug: 'performance-isr' },
  { id: 'cat-seo-analytics',    title: 'SEO & Analytics',     slug: 'seo-analytics' },
];

function rtParagraph(text) {
  return { nodeType: 'paragraph', data: {}, content: [{ nodeType: 'text', value: text, marks: [], data: {} }] };
}
function rtDoc(paragraphs) {
  return { nodeType: 'document', data: {}, content: paragraphs.map(rtParagraph) };
}

const POSTS = [
  {
    id: 'post-getting-started',
    title: 'Getting Started with Contentful + Next.js',
    slug: 'getting-started-contentful-nextjs',
    excerpt: 'A quick, end-to-end setup for fetching Contentful content in a Next.js app.',
    categories: ['cat-nextjs-basics', 'cat-contentful-tips'],
    publishedDate: '2025-08-21T10:00:00Z',
    paras: [
      'Overview — Create a Next.js app, add Contentful SDK, fetch entries.',
      'Steps: 1) Create a Space and Content Model 2) Get CDA keys 3) Use getStaticProps to fetch posts.',
      'Result — A working blog list rendering published entries.',
    ],
  },
  {
    id: 'post-modeling-blog',
    title: 'Modeling a Blog: Posts, Authors, and Categories',
    slug: 'modeling-a-blog-posts-authors-categories',
    excerpt: 'A pragmatic content model for a simple blog that scales.',
    categories: ['cat-content-modeling'],
    publishedDate: '2025-08-20T14:00:00Z',
    paras: [
      'Why model matters — flexibility, reuse, governance.',
      'Core types — Post, Category, Author.',
      'Pitfalls — over-nesting and unversioned enums.',
    ],
  },
  {
    id: 'post-rich-text',
    title: 'Rendering Rich Text in Next.js',
    slug: 'rendering-rich-text-nextjs',
    excerpt: 'Use Contentful’s Rich Text renderer to output headings, lists, and links.',
    categories: ['cat-contentful-tips', 'cat-nextjs-basics'],
    publishedDate: '2025-08-19T09:30:00Z',
    paras: [
      'Renderer — @contentful/rich-text-react-renderer.',
      'Customize nodes like HEADING_2, HYPERLINK, and code blocks.',
      'Embed assets/entries for richer content.',
    ],
  },
  {
    id: 'post-images-next-image',
    title: 'Images from Contentful with next/image',
    slug: 'images-contentful-next-image',
    excerpt: 'Optimize Contentful assets using Next.js Image component.',
    categories: ['cat-nextjs-basics'],
    publishedDate: '2025-08-18T16:10:00Z',
    paras: [
      'Add images.ctfassets.net to next.config.js.',
      'Provide width/height for layout stability.',
      'Prioritize hero images for LCP.',
    ],
  },
  {
    id: 'post-isr-practice',
    title: 'Incremental Static Regeneration (ISR) in Practice',
    slug: 'incremental-static-regeneration-in-practice',
    excerpt: 'Make static pages refresh automatically using revalidate and webhooks.',
    categories: ['cat-performance-isr'],
    publishedDate: '2025-08-18T08:00:00Z',
    paras: [
      'Time-based ISR — set revalidate to refresh in the background.',
      'On-demand ISR — webhook hits /api/revalidate to update immediately.',
    ],
  },
  {
    id: 'post-seo-metadata',
    title: 'SEO Metadata from Contentful',
    slug: 'seo-metadata-from-contentful',
    excerpt: 'Store and render page titles, descriptions, and OG images from the CMS.',
    categories: ['cat-seo-analytics'],
    publishedDate: '2025-08-17T12:00:00Z',
    paras: [
      'Model fields: seoTitle, seoDescription, ogImage.',
      'Wire up <Head> or the App Router metadata API.',
      'Validate character limits and mark required fields.',
    ],
  },
  {
    id: 'post-preview-api',
    title: 'Preview Draft Content with the Preview API',
    slug: 'preview-draft-content-contentful-preview-api',
    excerpt: 'Enable editorial review with draft previews in Next.js.',
    categories: ['cat-contentful-tips'],
    publishedDate: '2025-08-16T18:20:00Z',
    paras: [
      'Use preview.contentful.com with the Preview token.',
      'Toggle a preview client when Next.js preview mode is active.',
      'Protect preview routes with a secret.',
    ],
  },
  {
    id: 'post-multilanguage',
    title: 'Multi-language Content in Contentful + Next.js',
    slug: 'multi-language-content-contentful-nextjs',
    excerpt: 'Configure locales and render language toggles with fallback.',
    categories: ['cat-content-modeling', 'cat-contentful-tips'],
    publishedDate: '2025-08-15T11:45:00Z',
    paras: [
      'Enable locales like en-US and es-ES in the space.',
      'Query a specific locale or use fallbacks.',
      'Add a language switcher and persist preference.',
    ],
  },
];

/** ---------- Helpers ---------- */

async function ensureContentType(env, ctDef) {
  const { id, name, displayField, fields } = ctDef;
  try {
    const ct = await env.getContentType(id);
    console.log(`ℹ️  Content type "${id}" already exists (name="${ct.name}") — leaving as-is.`);
    // Optionally ensure published:
    try {
      await ct.publish();
    } catch (_) { /* ignore if already published */ }
    return ct;
  } catch (e) {
    console.log(`➕ Creating content type "${id}"...`);
    const ct = await env.createContentTypeWithId(id, { name, displayField, fields });
    await ct.publish();
    console.log(`✅ Created & published content type "${id}".`);
    return ct;
  }
}

function fieldsForCategory(cat) {
  return {
    title: { [LOCALE]: cat.title },
    slug:  { [LOCALE]: cat.slug  },
  };
}

function fieldsForPost(p) {
  return {
    title: { [LOCALE]: p.title },
    slug:  { [LOCALE]: p.slug },
    excerpt: { [LOCALE]: p.excerpt || '' },
    content: { [LOCALE]: rtDoc(p.paras) },
    categories: {
      [LOCALE]: p.categories.map(id => ({ sys: { type: 'Link', linkType: 'Entry', id } }))
    },
    publishedDate: { [LOCALE]: p.publishedDate },
    // coverImage can be linked later if you upload assets
  };
}

async function upsertEntry(env, id, contentTypeId, fields) {
  try {
    const entry = await env.getEntry(id);
    if (UPDATE_EXISTING === '1') {
      entry.fields = fields;
      const updated = await entry.update();
      const pub = await updated.publish().catch(async () => updated.publish());
      console.log(`🔁 Updated & published entry "${id}" (ct=${contentTypeId}) v${pub.sys.version}`);
      return pub;
    }
    console.log(`↷ Skipped existing entry "${id}" (set UPDATE_EXISTING=1 to overwrite)`);
    return entry;
  } catch (e) {
    const created = await env.createEntryWithId(contentTypeId, id, { fields });
    const pub = await created.publish();
    console.log(`✅ Created & published entry "${id}" (ct=${contentTypeId}) v${pub.sys.version}`);
    return pub;
  }
}

/** ---------- Main ---------- */
(async () => {
  const space = await client.getSpace(CONTENTFUL_SPACE_ID);
  const env = await space.getEnvironment(CONTENTFUL_ENVIRONMENT);
  console.log(`🛰️  Connected to space=${CONTENTFUL_SPACE_ID}, env=${CONTENTFUL_ENVIRONMENT}, locale=${LOCALE}`);

  // 1) Ensure content types exist
  await ensureContentType(env, categoryCT);
  await ensureContentType(env, postCT);

  // 2) Create categories first
  for (const cat of CATEGORIES) {
    await upsertEntry(env, cat.id, 'category', fieldsForCategory(cat));
  }

  // 3) Create posts referencing categories
  for (const p of POSTS) {
    await upsertEntry(env, p.id, 'post', fieldsForPost(p));
  }

  console.log('🎉 Done. Types ensured, entries seeded, all published.');
})().catch(err => {
  console.error('❌ FATAL:', err.message || err);
  process.exit(1);
});
