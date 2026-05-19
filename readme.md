# The Right Guy Pools — Official Website

A high-converting, mobile-first website for The Right Guy Pools, Las Vegas's most trusted pool service company.

## 🚀 Deploy to Vercel

1. Create a new repo on GitHub and push these files.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Framework Preset: **Other** (it's a static site).
4. Click **Deploy**. Done — live in ~30 seconds.

## 🛠️ Tech

- Pure HTML / CSS / JavaScript — no build step, no dependencies.
- Google Fonts (Poppins + Open Sans).
- Schema.org LocalBusiness + AggregateRating markup.
- Fully responsive, accessible, SEO-optimized.

## ✏️ Before You Go Live — Update These

1. **Phone number**: replace `(702) 000-0000` and `tel:+17020000000` everywhere (index.html, script.js).
2. **Email**: replace `guy@therightguypools.com` with the real address.
3. **Hero & About images**: swap the Unsplash URLs for real photos of Guy and his pools. Upload them to an `/images` folder and reference like `images/hero.jpg`.
4. **Form backend**: the form currently opens an email draft. For real submissions, integrate [Formspree](https://formspree.io), [Web3Forms](https://web3forms.com), or [Resend](https://resend.com). Update the `fetch` in `script.js`.
5. **Social links**: update Google Business / Facebook / Instagram URLs in the footer.
6. **Domain**: in Vercel project settings, add `www.therightguypools.com` as a custom domain.

## 📁 Structure

