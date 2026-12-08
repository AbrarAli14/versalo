# Versalo

A static Shopify-translation landing-page prototype for an imaginary product. It simulates a signup, tells the visitor the result in place, and pushes a single lead event on each accepted submission. It does not send or store personal data. No dependencies, signup server, analytics account, external fonts, or tracking script are needed.

## Preview and tests

```sh
python3 -m http.server 8000
# Open http://localhost:8000/
node --test
```

The Node tests exercise the actual signup script, including invalid input, corrections, in-place success, the exact data-layer payload, and double-submit prevention. They also assert key markup. They do not replace device testing.

## Publish

1. Put the contents of this directory at the root of a public repository.
2. Determine the actual HTTPS deployment URL, then run `node set-site-url.mjs https://your-actual-host.example/path/`. Commit the resulting canonical and absolute social-image URL. The script works for project paths like GitHub Pages and hosting-domain roots.
3. Publish directly as static files. Use the repository root for GitHub Pages, or deploy the directory as-is on another static host. Do not publish unrelated files, environment credentials, or work-sample answers.
4. Verify the page and `versalo-social.png` both return HTTP 200 from a signed-out browser. Audit the live URL using the mobile tab on [PageSpeed Insights](https://pagespeed.web.dev/), and record the observed result. Keep the demo online until review is complete.

## Browser checklist

- At 390px viewport width, verify that `document.documentElement.scrollWidth === window.innerWidth`. Also check keyboard traversal and the primary links.
- Submit a blank form. Each field should show an adjacent error, focus should move to the first error, and no lead event should appear.
- Try a name plus `missing-at-sign`, then change the email to `demo@example.com` and send. Confirm the inline success message appears, the address bar does not change, and `window.dataLayer.filter(x => x.event === "generate_lead")` contains exactly one entry, with `plan` set to `starter`.
- Try submitting twice without changing a field. Check that this leaves the event count at one.
- Check the deployed HTML source for an absolute canonical URL and a public HTTPS Open Graph image, not a preview or localhost URL.

The Open Graph image is not rendered on the landing page, so it is not part of the critical render path. The page uses system fonts and one stylesheet and script (about 11 KB in total before compression).
