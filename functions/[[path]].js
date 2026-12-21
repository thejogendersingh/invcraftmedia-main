export async function onRequest(context) {
  const url = new URL(context.request.url);
  const rawPathname = url.pathname;
  const pathname = rawPathname.replace(/[\s\u200B-\u200D\uFEFF]+$/g, '') || '/';
  const lowerPath = pathname.toLowerCase();

  // 1. Direct aliases mapping for high-traffic variations
  const aliasRedirects = {
    '/sanchita-weds-dharmendra': '/sanchita-weds-dharmendhra/',
    '/sanchita-weds-dharmendra/': '/sanchita-weds-dharmendhra/',
    '/gayatri-weds-sujal': '/sujal-weds-gayatri/',
    '/gayatri-weds-sujal/': '/sujal-weds-gayatri/',
    '/shruti-weds-tushar': '/tushar-weds-shruti/',
    '/shruti-weds-tushar/': '/tushar-weds-shruti/',
    '/chiranjeevi-weds-anusha': '/chiranjeevi-k-s-weds-anusha-m/',
    '/chiranjeevi-weds-anusha/': '/chiranjeevi-k-s-weds-anusha-m/',
    '/dharmendhra-weds-sanchita': '/dharmendra-weds-sanchita/',
    '/dharmendhra-weds-sanchita/': '/dharmendra-weds-sanchita/',
    '/kirti-weds-arpan': '/arpan-weds-kirti/',
    '/kirti-weds-arpan/': '/arpan-weds-kirti/',
    '/kiran-weds-sameeksha': '/sameeksha-weds-kiran/',
    '/kiran-weds-sameeksha/': '/sameeksha-weds-kiran/',
    '/suman-weds-nitin': '/nitin-weds-suman/',
    '/suman-weds-nitin/': '/nitin-weds-suman/',
    '/priyanka-weds-aniket': '/aniket-weds-priyanka/',
    '/priyanka-weds-aniket/': '/aniket-weds-priyanka/',
    '/ayushi-weds-chirag': '/ayushi-weds-chirag/',
    '/chirag-weds-ayushi': '/chirag-weds-ayushi/',
    '/het-&-khushi': '/het-and-khushi/',
    '/het-&-khushi/': '/het-and-khushi/',
    '/Het-&-khushi': '/het-and-khushi/',
    '/Het-&-khushi/': '/het-and-khushi/',
    '/Het-&-Khushi': '/het-and-khushi/',
    '/Het-&-Khushi/': '/het-and-khushi/',
    '/het-%26-khushi': '/het-and-khushi/',
    '/het-%26-khushi/': '/het-and-khushi/',
    '/Het-%26-Khushi': '/het-and-khushi/',
    '/Het-%26-Khushi/': '/het-and-khushi/',
    '/khushi-and-het': '/het-and-khushi/',
    '/khushi-and-het/': '/het-and-khushi/',
    '/rishabh-weds-nidhi': '/nidhi-weds-rishabh/',
    '/rishabh-weds-nidhi/': '/nidhi-weds-rishabh/',
    '/himanshu-weds-shikha': '/himanshu-and-shikha/',
    '/himanshu-weds-shikha/': '/himanshu-and-shikha/',
    '/shikha-and-himanshu': '/himanshu-and-shikha/',
    '/shikha-and-himanshu/': '/himanshu-and-shikha/',
    '/sajal-weds-aditi': '/aditi-weds-sajal/',
    '/sajal-weds-aditi/': '/aditi-weds-sajal/',
    '/sandesh-weds-priya': '/priya-weds-sandesh/',
    '/sandesh-weds-priya/': '/priya-weds-sandesh/',
    '/umesh-weds-priyanka': '/priyanka-weds-umesh/',
    '/umesh-weds-priyanka/': '/priyanka-weds-umesh/',
    '/uditanshu-weds-shirali-2': '/uditanshu-weds-shirali-2/',
    '/uditanshu-weds-shirali-3': '/uditanshu-weds-shirali-3/',
    '/uditanshu-weds-shirali-4': '/uditanshu-weds-shirali-4/',
    '/uditanshu-weds-shirali-5': '/uditanshu-weds-shirali-5/',
    '/neha-weds-harsh': '/harsh-weds-neha/',
    '/neha-weds-harsh/': '/harsh-weds-neha/',
    '/vijay-weds-pragya': '/pragya-weds-vijay/',
    '/vijay-weds-pragya/': '/pragya-weds-vijay/'
  };

  const aliasTarget = aliasRedirects[pathname] || aliasRedirects[lowerPath];
  if (aliasTarget) {
    return Response.redirect(new URL(aliasTarget + url.search, url.origin).toString(), 302);
  }

  // Handle direct alias pages & assets (keeps alias URL in address bar)
  for (const [aliasPrefix, targetPrefix] of [
    ['/chirag-weds-ayushi/', '/invitations/chirag-weds-ayushi-groom/'],
    ['/ayushi-weds-chirag/', '/invitations/chirag-weds-ayushi/'],
    ['/sanchita-weds-dharmendra/', '/invitations/sanchita-weds-dharmendhra/'],
    ['/dharmendhra-weds-sanchita/', '/invitations/dharmendra-weds-sanchita/'],
    ['/gayatri-weds-sujal/', '/invitations/sujal-weds-gayatri/'],
    ['/shruti-weds-tushar/', '/invitations/tushar-weds-shruti/'],
    ['/chiranjeevi-weds-anusha/', '/invitations/chiranjeevi-k-s-weds-anusha-m/'],
    ['/uditanshu-weds-shirali-2/', '/invitations/uditanshu-weds-shirali/'],
    ['/uditanshu-weds-shirali-3/', '/invitations/uditanshu-weds-shirali/'],
    ['/uditanshu-weds-shirali-4/', '/invitations/uditanshu-weds-shirali/'],
    ['/uditanshu-weds-shirali-5/', '/invitations/uditanshu-weds-shirali/']
  ]) {
    if (pathname.startsWith(aliasPrefix)) {
      const subpath = pathname.slice(aliasPrefix.length) || 'index.html';
      const assetRes = await context.env.ASSETS.fetch(new URL(targetPrefix + subpath, url.origin));
      if (subpath === 'index.html' && assetRes.status === 200) {
        const newHeaders = new Headers(assetRes.headers);
        newHeaders.set('Cache-Control', 'no-cache, no-store, must-revalidate');
        newHeaders.set('X-Content-Type-Options', 'nosniff');
        return new Response(assetRes.body, { status: 200, headers: newHeaders });
      }
      return assetRes;
    }
  }

  // 2. Canonical trailing-slash redirect: /<slug> -> /<slug>/
  // Matches top-level slug with no dot (not a file) and no trailing slash
  const bareSlugMatch = pathname.match(/^\/([a-zA-Z0-9_-]+)$/);
  if (bareSlugMatch) {
    const slug = bareSlugMatch[1].toLowerCase();
    // Check if invitations/<slug> exists
    const checkRes = await context.env.ASSETS.fetch(new URL(`/invitations/${slug}/index.html`, url.origin));
    if (checkRes.status === 200 || checkRes.status === 308) {
      return Response.redirect(new URL(`/${slug}/${url.search}`, url.origin).toString(), 302);
    }
  }

  // 3. Directory rewrite: /<slug>/ -> /invitations/<slug>/index.html
  const dirMatch = pathname.match(/^\/([a-zA-Z0-9_-]+)\/$/);
  if (dirMatch) {
    const slug = dirMatch[1].toLowerCase();
    const assetRes = await context.env.ASSETS.fetch(new URL(`/invitations/${slug}/index.html`, url.origin));
    if (assetRes.status === 200) {
      const newHeaders = new Headers(assetRes.headers);
      newHeaders.set('Cache-Control', 'no-cache, no-store, must-revalidate');
      newHeaders.set('X-Content-Type-Options', 'nosniff');
      return new Response(assetRes.body, {
        status: 200,
        headers: newHeaders
      });
    }
  }

  // 4. Sub-assets rewrite: /<slug>/<subpath> -> /invitations/<slug>/<subpath>
  const assetMatch = pathname.match(/^\/([a-zA-Z0-9_-]+)\/(.+)$/);
  if (assetMatch && !lowerPath.startsWith('/invitations/')) {
    const slug = assetMatch[1].toLowerCase();
    const subpath = assetMatch[2];
    const assetRes = await context.env.ASSETS.fetch(new URL(`/invitations/${slug}/${subpath}`, url.origin));
    if (assetRes.status === 200) {
      return assetRes;
    }
  }

  // Fallback to static asset serving or default 404
  return context.next();
}

