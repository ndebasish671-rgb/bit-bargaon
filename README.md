# Bargaon Institute of Technology (BIT) Website

Official website of **Bargaon Institute of Technology (BIT)**, Bargaon, Sundargarh, Odisha.
A unit of Sebati Devi Foundation under Badagan Institutional Group (BIG).

Live at **https://bitbargaon.in**, served by GitHub Pages from the `main` branch (custom domain set in `CNAME`).

## Files

```
├── index.html            Homepage
├── about.html            About the institute and leadership
├── academics.html        Diploma programmes and departments
├── facilities.html       Campus facilities
├── placement.html        Training and placement cell
├── student-corner.html   Student notices, scholarships, SAMS
├── committee.html        Statutory committees and disclosures
├── contact.html          Contact details and map
├── 404.html              "Page not found" page (shown by GitHub Pages for wrong links)
├── coming-soon.html      Standalone coming-soon page (not linked from the site)
├── notices.json          Notices shown in the homepage notice bar (edit by hand)
├── sitemap.xml           Sitemap for search engines
├── robots.txt
├── BITLogo.png, favicon.*
└── *.jpg                 Campus, department and leadership photos
```

## Updating the site

- **Notices:** edit `notices.json`. Each notice has a `tag`, `text`, optional `url` and `date`. The homepage reads this file when it loads.
- **Photos:** add the image to the repository root and reference it by file name, for example `src="5.jpg"`. Use `%20` for spaces in file names.
- **Publishing:** commit to `main`. GitHub Pages republishes the site within a minute or two.

## Homepage enquiry form

The admission enquiry form on the homepage opens WhatsApp with the student's name, mobile number and branch filled in, addressed to the admissions number +91-7327078543. The student presses send in WhatsApp to deliver it. To change the number, edit `handleQuickInquiry` in `index.html`.
