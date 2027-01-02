# Candellar Education

English and Burmese static pages for families in Myanmar and Singapore. Node 22 builds the site without a CMS, browser framework, database, or third-party runtime scripts. The only npm package is TypeScript for development checks.

## Preview and test

Run `npm ci`, `npm run lint`, `npx tsc --noEmit` and `npm test`. Run `npm start` to serve the result at http://127.0.0.1:4173. After editing, run `npm test` again and refresh the page. The output is in `dist/`. The preview server is for local use only.

## Updating the website

1. Check the newest confirmed course brief, class times, parent-facing campaign and staff availability. Check that a planned intake has actually been approved. Keep private records and unapproved testimonials out of the site. Publish only the consented selection in `media.mjs`.
2. Edit `content.mjs` for programmes, class times, contact numbers and offices. Keep both languages in each pair. Keep campaign codes and working URLs stable. Check Singapore and Myanmar time conversions, especially before promoting weekend classes. Remove a closed class from the classes array and redirect its old URL to an appropriate active page.
3. Edit `build.mjs` for shared navigation, FAQ, parent guidance or template copy. Use `public/site.js` for the finder and copy controls, `public/site.css` for layout and `legal/` for the existing privacy and deletion texts. Keep English and Burmese alternates reciprocal. Route changes also need a redirect in `vercel.json`.
4. Check the generated site on desktop and a narrow phone. Follow the class finder through to the relevant class, switch languages, open a lesson example and verify the contact destinations. Review the changes in a branch before release.
5. Use the preview to confirm public phone ownership and have a Burmese-speaking teammate check wording. Before retiring the old system, keep an authorised backup of any historical enquiries and media that still need to be retained. Retire unused credentials in the hosting provider only after confirming no other services depend on them.

## Release

Vercel should build with `npm run build`, framework Other, output directory `dist` and clean URLs. Remove any dashboard overrides for the previous Next.js site. All canonical URLs use https://www.candellarsg.com. The release check tests this domain directly. Optional `GOOGLE_SITE_VERIFICATION` enables the verification meta tag. Vercel previews are marked noindex. There is no staff studio, form submission endpoint, tracking pixel or automatic publishing from messages.

After release, check both language homepages, legacy redirects, robots.txt and sitemap.xml on the production domain. Submit the production sitemap to Google Search Console. Confirm a test enquiry arrives in the correct business inbox before spending on ads.

## Campaign links

| Audience | English path | Burmese path | Message code |
| --- | --- | --- | --- |
| AEIS and S-AEIS | /aeis-s-aeis | /my/aeis-s-aeis | AEIS |
| Singapore Math | /singapore-math | /my/singapore-math | MATH |
| Reading, writing, KET and PET | /english-academy | /my/english-academy | ENGLISH |
| Singapore tuition | /singapore-tuition | /my/singapore-tuition | TUITION |
| Sec 4 Chemistry | /sec-4-chemistry | /my/sec-4-chemistry | CHEM |
| Sec 4 Biology | /sec-4-biology | /my/sec-4-biology | BIO |
| AI workshops | /ai-academy | /my/ai-academy | AI |
| Admissions guidance | /school-admissions | /my/school-admissions | GUIDANCE |

Use the direct class URL in each campaign. WhatsApp and email open a draft, which a parent must send. Messenger uses a ref parameter and a copyable message. The ref is not a prefilled message and may not be displayed to staff. Count actual replies and paid enrolments separately from outbound clicks. No messages or personal information are stored by this site.

## Assets

The bulb comes from the original Candellar logo. The hero illustration depicts fictional learners. SVG icons are from Lucide and are distributed with the notices in LICENSE-icons.txt. The original interview and a still from it appear on both homepages, the about pages and `/student-stories`. Update the media selection and bilingual summaries in `media.mjs`. The build copies only listed assets into the public output. Never publish the full archive of exam documents.
