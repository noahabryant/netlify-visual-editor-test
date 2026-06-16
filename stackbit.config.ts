import { defineStackbitConfig } from '@stackbit/types';
import { GitContentSource } from '@stackbit/cms-git';

/**
 * Netlify Visual Editor (Stackbit) configuration.
 *
 * - Content lives as JSON under /content (Git Content Source).
 * - A single "page" model backs every page; each JSON file is one page.
 * - The site map maps each page document to its URL.
 *
 * Nothing about layout or structure is editable here — only the fields below.
 */
export default defineStackbitConfig({
  stackbitVersion: '~0.6.0',
  ssgName: 'nextjs',
  nodeVersion: '20',
  contentSources: [
    new GitContentSource({
      rootPath: __dirname,
      contentDirs: ['content'],
      models: [
        {
          name: 'page',
          type: 'page',
          label: 'Page',
          // Where files for this model live + how new ones are named.
          filePath: 'content/pages/{slug}.json',
          // Default URL pattern; the home page is remapped to "/" in siteMap below.
          urlPath: '/{slug}',
          fields: [
            { name: 'title', type: 'string', label: 'Page title', required: true },
            { name: 'slug', type: 'string', label: 'Slug', required: true },
            { name: 'heading', type: 'string', label: 'Hero heading' },
            { name: 'subheading', type: 'text', label: 'Hero subheading' },
            { name: 'heroImage', type: 'image', label: 'Hero image' },
            { name: 'primaryCtaLabel', type: 'string', label: 'CTA button text' },
            { name: 'primaryCtaUrl', type: 'string', label: 'CTA button link' },
            { name: 'bodyHeading', type: 'string', label: 'Body heading' },
            { name: 'bodyText', type: 'text', label: 'Body text' },
            {
              name: 'features',
              type: 'list',
              label: 'Features',
              items: {
                type: 'object',
                fields: [
                  { name: 'title', type: 'string', label: 'Title' },
                  { name: 'text', type: 'text', label: 'Text' }
                ]
              }
            }
          ]
        }
      ],
      assetsConfig: {
        referenceType: 'static',
        staticDir: 'public',
        uploadDir: 'images',
        publicPath: '/'
      }
    })
  ],
  // Map each "page" document to a URL. Home becomes "/", everything else "/<slug>".
  siteMap: ({ documents, models }) => {
    const pageModelNames = models.filter((m) => m.type === 'page').map((m) => m.name);
    return documents
      .filter((doc) => pageModelNames.includes(doc.modelName))
      .map((document) => {
        const slug = (document.fields as any)?.slug?.value as string | undefined;
        const urlPath = !slug || slug === 'home' ? '/' : `/${slug}`;
        return {
          stableId: document.id,
          urlPath,
          document,
          isHomePage: urlPath === '/'
        };
      });
  }
});
