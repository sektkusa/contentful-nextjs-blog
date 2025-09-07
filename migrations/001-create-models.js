module.exports = function (migration) {
  // Category
  const category = migration.createContentType('category')
    .name('Category')
    .description('Blog category')
    .displayField('title');

  category.createField('title')
    .name('Title')
    .type('Symbol')
    .required(true);

  category.createField('slug')
    .name('Slug')
    .type('Symbol')
    .required(true);

  category.changeFieldControl('title', 'builtin', 'singleLine', {});
  category.changeFieldControl('slug', 'builtin', 'slugEditor', { trackingFieldId: 'title' });

  // Post
  const post = migration.createContentType('post')
    .name('Post')
    .description('Blog post')
    .displayField('title');

  post.createField('title')
    .name('Title')
    .type('Symbol')
    .required(true);

  post.createField('slug')
    .name('Slug')
    .type('Symbol')
    .required(true);

  post.createField('excerpt')
    .name('Excerpt')
    .type('Symbol');

  post.createField('coverImage')
    .name('Cover Image')
    .type('Link')
    .linkType('Asset')
    .validations([{ linkMimetypeGroup: ['image'] }]);

  post.createField('content')
    .name('Content')
    .type('RichText')
    .required(true);

  post.createField('categories')
    .name('Categories')
    .type('Array')
    .items({ type: 'Link', linkType: 'Entry', validations: [{ linkContentType: ['category'] }] });

  post.createField('publishedDate')
    .name('Published Date')
    .type('Date')
    .required(true);

  post.changeFieldControl('title', 'builtin', 'singleLine', {});
  post.changeFieldControl('slug', 'builtin', 'slugEditor', { trackingFieldId: 'title' });
  post.changeFieldControl('excerpt', 'builtin', 'singleLine', {});
  post.changeFieldControl('coverImage', 'builtin', 'assetLinkEditor', {});
  post.changeFieldControl('content', 'builtin', 'richTextEditor', {});
  post.changeFieldControl('categories', 'builtin', 'entryLinksEditor', {});
  post.changeFieldControl('publishedDate', 'builtin', 'datePicker', {});
};
