# Google verification for Money Plan

Money Plan asks for `gmail.readonly`, a **restricted** scope. Published without verification, users see "Google hasn't verified this app" and the app is capped at 100 users. Verification removes both. It has two parts: Google's review of the app, then a yearly security assessment (CASA) by a Google-approved lab.

## Before submitting (checklist)

- [ ] **Domain ownership.** In [Google Search Console](https://search.google.com/search-console), add a **Domain** property for `moneyplan.tech`. Google gives a TXT record; add it in Cloudflare → moneyplan.tech → DNS → Add record (type TXT, name `@`), then click Verify. Use the same Google account that owns the Cloud project.
- [ ] **Branding** (Google Auth Platform → Branding):
  - App name `Money Plan`, a 120×120 logo (`public/icons/icon-192.png` scaled down works)
  - App home page `https://moneyplan.tech`
  - Privacy policy `https://moneyplan.tech/en/privacy`
  - Terms of service (optional) `https://moneyplan.tech/en/about`
  - Authorised domains: `moneyplan.tech` only (remove `taka-plan.pages.dev`)
  - Developer contact email
- [ ] **Data access** lists exactly `openid`, `.../auth/userinfo.email`, `.../auth/userinfo.profile`, `.../auth/gmail.readonly`, and nothing else.
- [ ] **Client** has `https://moneyplan.tech` in Authorised JavaScript origins.
- [ ] **Demo video** uploaded to YouTube as *Unlisted* (script below).

The home page already says what the app does and links About and the privacy policy. The privacy policy already includes the Limited Use statement Google checks for.

## Publish

Google Auth Platform → **Audience** → Publishing status **Testing** → **Publish app** → Confirm. Then **Verification Center** (left menu) → **Prepare for verification** / **Submit for verification**, and fill in the text below.

## Scope justification (paste into the form)

**gmail.readonly**

> Money Plan is a free personal-finance planner. Its "Your money" page keeps the user's bank balance and a transaction log up to date from the credit and debit alert emails their bank sends to their Gmail. The app searches only for messages from known bank alert senders (and senders the user adds), reads each alert's text in the user's browser to find the amount, direction (credit or debit), date and available balance, and adds a transaction. Only those extracted figures are saved to the user's Money Plan account; the email content never reaches our server. The app never sends, modifies or deletes email. A narrower scope does not work: gmail.metadata cannot read the message body that contains the amount, and the alerts arrive from banks, so the app cannot create them through a narrower API. The user can disconnect Gmail in the app at any time.

**openid, userinfo.email, userinfo.profile**

> Used to sign in and identify the user's Money Plan account, so their plan is saved and available on their other devices. We store the Google account id, email address, name and profile picture.

**How will the data be used?** (if asked)

> Read-only, in the browser, to update the user's own balance and spending budget. Not used for advertising, not sold, not shared, not read by people, and not used to train AI models. Handled under the Google API Services User Data Policy, including the Limited Use requirements.

## Demo video script (2–3 minutes, English, unlisted YouTube)

Record the screen in a normal browser window so the address bar shows.

1. Open `https://moneyplan.tech`, scroll to show the description and the Privacy policy link, open the privacy policy and scroll to "Gmail access".
2. Go back, pick a country and language, and reach the **Sign in to Money Plan** screen. Click **Sign in with Google**.
3. On Google's consent screen, **pause and zoom into the address bar so the `client_id=…` is readable**, then show the permission list including "Read your email messages and settings". Allow.
4. In the app, open **Your money**. Show Gmail connected with the same address, the alert emails being imported (have one or two real or test alert emails in that inbox), the balance and the transaction log.
5. Open one of the bank emails in Gmail side by side and show that the amount in the app matches.
6. Show **Disconnect Gmail**, and in the footer **Delete account**, to show the user's control.
7. Say in a sentence or two: emails are read in the browser, only amounts and dates are saved, no email content reaches the server.

## After submitting

- Google replies by email (to the developer contact) within a few days to a few weeks, often with questions. Answer in the same thread.
- For restricted scopes Google then asks for a **CASA** security assessment (Tier 2) through the App Defense Alliance. It's done by an authorised lab, is paid, and repeats every 12 months. Google's email links to the list of labs.
- Until verification finishes, the app works for everyone but shows the unverified-app warning, and only 100 users can sign in in total.
