# Google verification for Money Plan

Money Plan asks for `gmail.readonly`, a **restricted** scope. Published without verification, users see "Google hasn't verified this app" and the app is capped at 100 users. Verification removes both. It has two parts: Google's review of the app, then a yearly security assessment (CASA) by a Google-approved lab.

## Before submitting (checklist)

- [x] **Domain ownership.** In [Google Search Console](https://search.google.com/search-console), add a **Domain** property for `moneyplan.tech`. Google gives a TXT record; add it in Cloudflare → moneyplan.tech → DNS → Add record (type TXT, name `@`), then click Verify. Use the same Google account that owns the Cloud project.
- [x] **Branding** (Google Auth Platform → Branding):
  - App name `Money Plan`, a 120×120 logo (`brand/money-plan-oauth-120.png`)
  - App home page `https://moneyplan.tech`
  - Privacy policy `https://moneyplan.tech/en/privacy`
  - Terms of service (optional) `https://moneyplan.tech/en/about`
  - Authorised domains: `moneyplan.tech` only (remove `taka-plan.pages.dev`)
  - Developer contact email (info@moneyplan.tech)
- [x] **Data access** lists exactly `openid`, `.../auth/userinfo.email`, `.../auth/userinfo.profile`, `.../auth/gmail.readonly`, and nothing else.
- [x] **Client** has `https://moneyplan.tech` in Authorised JavaScript origins.
- [x] **Demo video** uploaded to YouTube as *Unlisted* (script below).

The home page already says what the app does and links About and the privacy policy. The privacy policy already includes the Limited Use statement Google checks for.

## Publish

Google Auth Platform → **Audience** → Publishing status **Testing** → **Publish app** → Confirm. Then **Verification Center** (left menu) → **Prepare for verification** / **Submit for verification**, and fill in the text below.

## Scope justification (paste into the form)

**gmail.readonly**

> Money Plan is a free personal-finance planner. Its "Your money" page keeps the user's bank balance and a transaction log up to date from the credit and debit alert emails their bank sends to their Gmail. The app searches only for messages from known bank alert senders (and senders the user adds), reads each alert's text in the user's browser to find the amount, direction (credit or debit), date and available balance, and adds a transaction. Only the extracted figures (amount, direction, date, balance and a short description) are saved to the user's Money Plan account. If an alert can't be read, its sender, subject and an excerpt of up to 300 characters are kept (at most 50) so the user can add it by hand; no other email content is stored. The app never sends, modifies or deletes email. A narrower scope does not work: gmail.metadata cannot read the message body that contains the amount, and the alerts arrive from banks, so the app cannot create them through a narrower API. The user can disconnect Gmail in the app at any time.

**openid, userinfo.email, userinfo.profile**

> Used to sign in and identify the user's Money Plan account, so their plan is saved and available on their other devices. We store the Google account id, email address, name and profile picture.

**How will the data be used?** (if asked)

> Read-only, in the browser, to update the user's own balance and spending budget. Not used for advertising, not sold, not shared (Cloudflare only hosts it), not read by people, not used to train AI models and not sent to any AI service. Handled under the Google API Services User Data Policy, including the Limited Use requirements.

## Demo video script (2–3 minutes, English, unlisted YouTube)

Record the screen in a normal browser window so the address bar shows.

1. Open `https://moneyplan.tech`, scroll to show the description and the Privacy policy link, open the privacy policy and scroll to "Gmail access".
2. Go back, pick a country and language, and reach the **Sign in to Money Plan** screen. Click **Sign in with Google**.
3. On Google's consent screen, **pause and zoom into the address bar so the `client_id=…` is readable**, then show the permission list including "Read your email messages and settings". Allow.
4. In the app, open **Your money**. Show Gmail connected with the same address, the alert emails being imported (have one or two real or test alert emails in that inbox), the balance and the transaction log.
5. Open one of the bank emails in Gmail side by side and show that the amount in the app matches.
6. Show **Disconnect Gmail**, and in the footer **Delete account**, to show the user's control.
7. Say in a sentence or two: emails are read in the browser, only amounts and dates are saved, no email content reaches the server.

## Reply to Google's checklist email

Google's "[Action Needed] Your Google APIs Verification Request" email is a checklist, and the review stays paused until you reply in that thread. Send this from sajat@smsupports.com, the address it was sent to, **after** the privacy policy update is live on moneyplan.tech.

> Hello Third Party Data Safety Team,
>
> Thank you. We have gone through the checklist for project 402502017642 (Money Plan, https://moneyplan.tech) and confirm the app meets it. Details:
>
> **Scopes.** openid, userinfo.email, userinfo.profile (sign-in) and gmail.readonly. They match the Data Access page exactly. gmail.readonly is the narrowest scope that works: the app reads the body of bank credit/debit alert emails to get the amount, and gmail.metadata cannot read message bodies. The app has no write, send, modify or delete scopes. All scopes are used by the live, production feature "Your money". Money Plan is not an integration platform.
>
> **Demo video (unlisted):** https://youtu.be/hWEVRlPvMUM. It shows the consent screen with all scopes, the Gmail import, the stored result, Disconnect Gmail and sign-out.
>
> **How to test.** No test credentials are needed; any Google account works. There is no phone verification and no payment.
> 1. Open https://moneyplan.tech, choose a country (Bangladesh) and language, and accept the notice.
> 2. Click "Sign in with Google" and allow the Gmail permission.
> 3. Open "Your money" and enter a starting balance, e.g. 10000.
> 4. From any address, send the signed-in Gmail account an email with subject "Account credited" and body "BDT 1,500.00 has been credited to your account. Available balance BDT 11,500.00."
> 5. Back in "Your money", click "Check for new alerts". A +৳1,500 credit is added and the balance updates.
> 6. "Disconnect Gmail" stops access. "Delete account" at the bottom of any page deletes everything.
>
> **Privacy policy:** https://moneyplan.tech/en/privacy. We updated it to state clearly what Google data is accessed and stored, how it is used, that it is shared only with our hosting provider (Cloudflare), how it is protected, and how long it is kept and how it is deleted. It includes the Limited Use statement.
>
> **Limited Use and AI.** Gmail data is used only to show the user their own balance and transactions. It is not used for advertising or lending, not sold or transferred to third parties, not read by people, and not used for, or sent to, any AI/ML model or service.
>
> **CASA.** We understand gmail.readonly is restricted and are ready to complete the CASA assessment when you send the next step.
>
> Regards,
> Sajat, Money Plan
> info@moneyplan.tech

## After submitting

- Google replies by email (to the developer contact) within a few days to a few weeks, often with questions. Answer in the same thread.
- For restricted scopes Google then asks for a **CASA** security assessment (Tier 2) through the App Defense Alliance. It's done by an authorised lab, is paid, and repeats every 12 months. Google's email links to the list of labs.
- Until verification finishes, the app works for everyone but shows the unverified-app warning, and only 100 users can sign in in total.
