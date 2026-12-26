# Launch guide

Step-by-step instructions to put the Speak Like a Leader website live. No coding is needed.
Plan about two hours in total. Most of that is waiting for domain and email settings to take effect.

> Website menus change from time to time. If a button has a slightly different name from the one here,
> look for the closest match. These steps were written in December 2026.

**What it costs**

| Service | What it does | Cost |
|---|---|---|
| Vercel Pro | Hosts the website | About US$20 a month. The free Hobby plan is for non-commercial sites only, and this is a business site. |
| Domain name | Your web address, e.g. `yourname.com` | About US$10–20 a year, from any registrar (Namecheap, Cloudflare, Porkbun…) |
| Resend | Delivers form messages to your inbox | Free plan is enough for a site this size |
| MailerLite | Newsletter (optional) | Free plan for small lists |
| GitHub | Stores the code; runs the tests automatically | Free |

You can start on Vercel's free trial and test everything before paying.

---

## Before you start

**Send these to your developer**, or add them yourself in `content/site.ts`. Nothing appears on the site until it is real.
- [ ] Public email address (e.g. `hello@yourdomain.com`)
- [ ] WhatsApp number, in international format
- [ ] LinkedIn, Facebook, Instagram, YouTube links (only the ones you use)
- [ ] How quickly you reply to enquiries (e.g. "within two working days")
- [ ] Business name, city and the country whose law applies (for the Privacy Policy and Terms)

**Content to confirm.** The site is safe to launch without these, but it's better with them:
- [ ] Founder bio and any credentials you want shown (only verifiable ones)
- [ ] Professional photographs (founder portrait, workshop photos). Until then, labelled placeholders are shown.
- [ ] Programme details: format, duration, group size. These are hidden until set.
- [ ] Programme descriptions in `content/programmes.ts`: read them and correct anything that doesn't match how you teach.
- [ ] Testimonials: only real ones, with written permission. The page stays hidden from Google until it has one.
- [ ] **Have a lawyer review the Privacy Policy and Terms.** They show a "draft" notice until
      `site.legal.reviewed` is set to `true` in `content/site.ts`.

---

## Step 1: Put the site online with Vercel (about 10 minutes)

1. Go to **vercel.com** and choose **Sign up**, then **Continue with GitHub**. Use the GitHub account that owns
   `speakwithrakib/speak-like-a-leader-website`.
2. Choose the **Pro** plan (or the Pro trial).
3. Click **Add New… → Project**. Find `speak-like-a-leader-website` and click **Import**.
   If it isn't listed, click **Adjust GitHub App Permissions** and allow access to that repository.
4. Leave every setting as it is. Vercel recognises Next.js automatically. Click **Deploy**.
5. After two or three minutes you get an address like `speak-like-a-leader-website.vercel.app`. Open it: that's your
   live site.

From now on, **every change pushed to GitHub's `main` branch goes live automatically** within a few minutes.
Vercel also gives each proposed change its own private preview address. Those previews are hidden from Google.

## Step 2: Connect your domain (about 15 minutes, then up to a day to take effect)

1. Buy your domain from any registrar if you haven't already.
2. In Vercel, open the project → **Settings → Domains**. Type your domain (e.g. `yourdomain.com`) and click **Add**.
   When asked, choose to add both `yourdomain.com` and `www.yourdomain.com`, and pick one as the main address.
   (`www.` is a common choice.) The other will redirect to it.
3. Vercel shows one or two **DNS records** (a type, a name and a value). Log in to your registrar, open the domain's
   **DNS settings**, and add those records exactly as shown.
4. Back in Vercel, the domain turns green ("Valid Configuration") once the records are found. This usually takes
   minutes and occasionally a few hours. Vercel sets up the secure padlock (HTTPS) automatically.

## Step 3: Tell the site its address (2 minutes)

1. In Vercel: **Settings → Environment Variables**.
2. Add `NEXT_PUBLIC_SITE_URL` with your main address, e.g. `https://www.yourdomain.com` (no slash at the end).
   Tick **Production**.
3. Go to **Deployments**, open the menu (⋯) on the newest one and choose **Redeploy**.

This makes Google, the sitemap and social media previews use your real domain.

## Step 4: Make the forms deliver to your inbox (about 20 minutes)

1. Sign up at **resend.com**.
2. **Domains → Add Domain.** Enter your domain. Resend shows several DNS records (usually for "DKIM", "SPF" and
   "MX"). Add them at your registrar in the same way as Step 2, then click **Verify** in Resend.
   This proves the emails really come from you, so they don't land in spam.
3. **API Keys → Create API Key.** Name it "Website", choose **Sending access** and, if offered, limit it to your
   domain. Copy the key. It's shown only once.
   **Never paste this key into a chat, an email or a file in GitHub.**
4. In Vercel → **Settings → Environment Variables**, add these three (tick **Production**, and **Sensitive** for the key):

   | Name | Value |
   |---|---|
   | `RESEND_API_KEY` | the key you copied |
   | `CONTACT_TO_EMAIL` | the inbox that should receive enquiries |
   | `CONTACT_FROM_EMAIL` | e.g. `Speak Like a Leader <website@yourdomain.com>` (must use the domain you verified) |

5. **Redeploy** (as in Step 3).
6. **Test it:** send yourself a message through the Contact page and the Corporate Training form. Check that both
   emails arrive, and that pressing **Reply** addresses the visitor's email. If one doesn't arrive, look in Vercel →
   **Logs** for a line starting with `[email]`. It says what went wrong.

Until this step is done, the live forms politely tell visitors they aren't accepting messages yet. They never pretend
a message was sent.

## Step 5: Newsletter (optional, about 15 minutes)

Without this step, each newsletter sign-up is emailed to you, so nobody is lost.

1. Sign up at **mailerlite.com**. In the account settings, **turn on double opt-in**: subscribers confirm by email,
   which keeps your list clean and is expected under privacy laws.
2. **Subscribers → Groups → Create group**, e.g. "Website sign-ups". Open the group and copy its ID from the page
   address (the long number).
3. **Integrations → API → Generate new token.** Copy it.
4. In Vercel, add `MAILERLITE_API_KEY` (Sensitive) and `MAILERLITE_GROUP_ID`, then **Redeploy**.
5. Test: sign up with your own email on the home page. You should receive MailerLite's confirmation email.

## Step 6: Tell Google about the site (about 15 minutes)

1. Go to **search.google.com/search-console** and sign in with a Google account.
2. **Add property → Domain**, enter `yourdomain.com`. Google gives you a **TXT** record. Add it at your registrar,
   then click **Verify**.
3. Open **Sitemaps**, enter `sitemap.xml`, click **Submit**.
4. Optional checks:
   - **search.google.com/test/rich-results**: paste a programme page address. It should find "Course" and
     "Breadcrumbs".
   - **pagespeed.web.dev**: paste the home page address. This is the live speed score.

Google usually starts showing new sites within a few days to a few weeks.

## Step 7: Final launch checks

- [ ] Home page opens on your domain with the padlock (https).
- [ ] Contact form and corporate form emails arrive; Reply goes to the visitor.
- [ ] Newsletter sign-up works (MailerLite confirmation, or an email to you).
- [ ] WhatsApp button opens a chat with your number (on a phone).
- [ ] Share the home page link in WhatsApp or LinkedIn: the branded preview image appears.
- [ ] Legal pages reviewed, and the "draft" notice removed.
- [ ] Sitemap submitted in Search Console.

---

## After launch

- **Automatic checks:** every push to GitHub runs the full test suite (see the **Actions** tab on GitHub). A red ✗
  means something broke. Vercel still publishes, so check the result before sharing a change widely.
- **Editing text:** see "Common edits" in the README. Most text lives in the `content/` folder.
- **Keys:** if a key is ever exposed, delete it in Resend or MailerLite, create a new one, and update it in Vercel.
