# raunaqkapoor website redesign: design

Date: 2026-12-28
Status: draft, open questions answered, awaiting Raunaq's approval

## Why

The current site (React + Vite, layout generated in Google Stitch) reads as a template. It has filler sections ("My Stack", "Coming soon") and dead links, and nothing on it makes the case for Raunaq: a product manager in e-commerce (eBay, Amazon, Mu Sigma) moving toward **product and business leadership**. The site should make that case quickly, and also show the things Raunaq builds outside work.

## Audience and success

> **Update 2026-12-29:** Raunaq corrected the framing below. This is a personal homepage, not a recruiter page (LinkedIn covers that). As a result: About comes first, each job shows one highlight, the Résumé is a plain link, and Raunaq lives in Toronto (eight cities: Kanpur, Gurgaon, Manipal, Bengaluru, South Bend, Austin, New York, Toronto).

- **Primary: recruiters and hiring managers.** They often arrive from LinkedIn, often on a phone. In about 30 seconds they should know who Raunaq is, the scale of the work, and where the résumé is.
- **Secondary: people curious about the side projects.** They should see what each project does and be able to open it.
- Success: a stranger can recall what Raunaq does and two results after one skim. The résumé and LinkedIn are visible without scrolling on desktop, and one scroll away on a phone.

## Goals, non-goals, anti-goals

- **Goals:** one page in the structure of karpathy.ai (photo and headline, then a work timeline, then side-project cards), with more craft than the original. Results are framed as business outcomes. It's fast and works well on a phone.
- **Non-goals (for now):** a blog or CMS, separate pages per project, dark mode, a contact form, a "stack" or skills section, analytics beyond what Vercel gives for free.
- **Anti-goals:** looking templated; copy that sounds AI-written; heavy animation that slows a skim; a résumé or LinkedIn link a recruiter has to hunt for; the headline boxing Raunaq in as "just a PM".

## Approaches considered

How to choose the design:
1. **Mockups as real pages, reviewed in a browser (chosen).** No new tool, and the approved look is already code.
2. An AI design generator (Stitch, v0, Figma Make). This is what produced the generic look last time.
3. A Framer or Carrd template. Fast and needs no code, but hosted on someone else's platform, paid for a custom domain, and limited to one page with less room to grow (Carrd).

How to build it:
1. **Plain HTML + CSS, static (chosen; hosted on GitHub Pages).** A single page doesn't need a framework; there's nothing to maintain and it loads fast.
2. Astro. Useful if projects later get their own pages from Markdown files; it's overkill for one page today. This is the upgrade path.
3. Keep React + Vite. Heavier than a mostly-text page needs.

Visual direction: three directions were mocked up with the same structure (A Editorial, B Builder's notebook, C Quiet dark). **Raunaq picked A, Editorial.**

## Decided

### Look (direction A, Editorial)
- Background: warm paper `#f6f1e9`. Headings near-black `#1a1714`, body text `#2a2622`.
- One accent colour, terracotta `#b4441f`. It's used for outcomes, the Résumé link, timeline dots and link underlines.
- Fonts: **Fraunces** (serif) for the name, headline and section headings; **Instrument Sans** for body text.
- Header: a round photo (`profile.jpg`) on the left. On the right: the name, an italic headline, then text links (LinkedIn · GitHub · Instagram · Newsletter) and the Résumé link in the accent colour.
- Timeline: a date column, then a thin vertical line with a terracotta dot, then the entry. Each entry has a small dark square with the company's initial, the company and role in bold serif, one first-person sentence, and 2–3 outcome lines starting with `→` in the accent colour.
- Side projects, kept light for now: a simple list with no screenshots. Each row has the name in serif, a one-line pitch and a `↗` link, separated by thin rules. Richer cards come later.
- Motion: a subtle fade-and-rise as sections scroll into view, and nothing else. It's switched off for people whose system asks for reduced motion.
- Mobile: the header stacks and centres (photo, then name, then links). The timeline's date column narrows.
- The reference mockup is `.superpowers/brainstorm/.../content/directions.html`, tab A (a throwaway, kept in the scratchpad).

### Headline (chosen by Raunaq)
> I grow e-commerce businesses people trust, and build small AI tools on weekends.

### Content (draft copy, from the May 2026 résumé; Raunaq to check wording)

**eBay** · 2023 – now · Senior Product Manager, Authenticity Guarantee
I lead product strategy for eBay's $2B+ luxury, fashion and collectibles business, across Authenticity Guarantee and the fulfilment platforms behind it.
- → $300M in GMV growth from expanding Authenticity Guarantee into new categories and into the UK and Germany
- → 60% faster delivery for buyers with a new pre-authentication and consignment model
- → $500K+ lower operating costs from an LLM-first approach to authentication

**University of Notre Dame** · 2021 – 2023 · MBA, Marketing and Finance
Including a summer as a technical product manager at eBay in Austin.

**Amazon** · 2018 – 2021 · Program Manager, Customer Experience, Bengaluru
I ran customer-experience programs for Amazon India, working on what happens after someone places an order.
- → $2.2M saved, and 24% fewer refund contacts, by launching instant refunds for cancellations before shipping
- → 4% higher Prime retention from re-engagement campaigns for lapsed members

**Mu Sigma** · 2015 – 2018 · Analytics Consultant, Bengaluru
I started in analytics and got my first taste of e-commerce working with Walmart.com.
- → A go-to-market strategy that helped a pharma launch grow from $8M to $50M in sales in two years
- → Designed the order defect rate Walmart.com used to flag non-compliant sellers

**Manipal Institute of Technology** · 2011 – 2015 · B.Tech, Electrical and Electronics Engineering

**Things I've built**
- **Nail the Ale**: photograph a beer and find out whether you'll like it before you buy. Link: https://raunaq-kapoor.github.io/nail-the-ale/
- **FPL Brief**: a weekly Fantasy Premier League brief where every claim is quoted, linked and dated. Link: https://raunaq-kapoor.github.io/fpl-brief/
- **Equity AI**: an AI-assisted tool to help me make better equity investment decisions. Shown as "In progress", with no link.

**Footer:** © year · Newsletter · Résumé. The dead "Privacy" and "Built with intention" links go.

### Build and deploy
- In the existing repo `raunaq-kapoor/raunaqkapoor-website`, on a new branch. The React/Vite/Tailwind setup is replaced by `index.html`, `style.css`, a few lines of JS for the scroll fade, and `public/` assets (photo, résumé, favicon).
- Hosting: **GitHub Pages** (Raunaq's choice, 2026-12-28, replacing Vercel). A GitHub Actions workflow runs the tests and publishes `public/` on every push to `main`. Domain: **raunaqkapoor.dev**, bought at Porkbun and pointed at GitHub Pages. Links inside the page are relative, so it also works at `raunaq-kapoor.github.io/raunaqkapoor-website/` before the domain is connected.
- The uncommitted May 2026 work (Instagram link, Projects section, new résumé, CSS changes) is committed to its own branch first, so nothing is lost.

## Calls made by Claude (check these while reading)
- Notre Dame and Manipal sit in their own **Education** timeline after **Work** (Raunaq's request, 2026-12-28). The 2022 internship folds into the Notre Dame entry.
- The 2–3 outcomes per role were picked for business impact (GMV, cost, retention) over feature counts.
- Project rows link to the live apps, not the GitHub repos.
- GSAP, 21st.dev and Phosphor aren't used. The editorial style uses text links and needs none of them. The fade is a few lines of plain JS.
- Fonts come from Google Fonts for now. Self-hosting is a later speed tweak.
- The muted grey from the mockup (`#8a8077`) is too faint against the paper background for small text. The builder darkens it until it passes accessibility contrast (4.5:1).
- The page gets a proper title, description, an "RK" favicon in Fraunces, and a social preview image, so a LinkedIn share shows a card.

## Left to the builder
- Exact spacing, sizes and breakpoints, matching mockup A.
- How the social preview image is made.

## Answered by Raunaq
1. **Résumé PDF:** keep the current one, phone number and all.
2. **Instagram:** keep it in the header links.
3. **Side projects:** keep the section light for now (Nail the Ale, FPL Brief, Equity AI as "In progress"); it gets built out later.
