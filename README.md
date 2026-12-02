# CA Monika Mishra — Website (CAMonikaMishra.com)

Static, dependency-free website built to comply with ICAI advertising rules
(Section 32 of the Chartered Accountants Act, 1949; Clauses (6) and (7) of Part I of the
First Schedule; Website Guidelines in the Code of Ethics / Council Guidelines for
Advertisement, including the ICAI Advisory of 14 Oct 2020 and the amendments approved
by the 447th Council in December 2025).

## Pages

- `index.html` — Home
- `profile.html` — Profile / bio (photograph embedded)
- `practice-areas.html` — Areas of practice
- `contact.html` — Contact (offices, maps, mailto enquiry form)
- `assets/` — styles.css, main.js, favicon.svg, monika-mishra.jpg

## ICAI compliance measures applied

**Included (permitted content only):**
- Name, qualifications (FCA, M.Com, DISA, ICAI certificates in Concurrent Audit and GST)
- Membership / FRN fields (placeholders — must be filled before go-live)
- Areas of practice and services, stated factually
- Addresses, phone, email of both offices
- Affiliation with Ajay Sawhney & Co.

**Deliberately avoided (per the 29 prohibited items in the ICAI Advisory of 14.10.2020):**
- Superlatives ("best", "no. 1", "leading", "premier", "expert", "trusted")
- Client names/logos, testimonials, awards, gradings, ISO mentions
- Fee or "free service" mentions, empanelment, CSR, media coverage
- Banner ads, pop-ups, push-mode content, non-professional news
- "Why choose us" sections, government-department logos

## Pending before go-live

1. **FRN of Ajay Sawhney & Co. and her ICAI Membership No.** — replace the
   `[to be confirmed]` placeholders (footer of every page + profile page). Information
   on the site must not be at material variance from ICAI records.
2. **Confirm "Assistance in High Court and Supreme Court proceedings"** — a CA is not a
   pleader; retain only if factually defensible (e.g., authorised representation in
   tax/writ matters).
3. **Confirm "Visiting faculty at ICAI" and DD Gyan Darshan lectures** — the 2020
   Advisory restricts mention of teaching activities and association with the Institute;
   the April 2026 Code of Ethics is more permissive. Final call is hers.
4. **Confirm photograph is passport-style** (only passport-style photographs are
   permitted).
5. **Confirm WhatsApp number** — currently +91 98992 86496.
6. **Office hours** — "Monday to Saturday" is assumed; confirm.
7. **Confirm whether the Lucknow office is registered** as a branch with ICAI.
8. **Domain** — point CAMonikaMishra.com DNS at the host.

## Preview locally

Open `index.html` directly in any browser, or:

```
cd ca-monika-mishra
python3 -m http.server 8099
```

and visit http://localhost:8099

## Hosting

Any static host works (Netlify, Vercel, Hostinger, cPanel public_html). Upload the
folder contents as-is. No build step, no database.
