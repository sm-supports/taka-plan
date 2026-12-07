# Setting up Google sign-in

Taka Plan's accounts use **Sign in with Google** only. That one sign-in does two things:

- it creates the user's account, so their answers are saved on our server (D1) and follow them to any device;
- it gives read-only Gmail access, so the money tracker can read bank alert emails. The emails are read in the browser and never sent to our server.

Until a client id is set, the site runs with no sign-in at all and keeps answers on the device. A Pages **preview** deploy (no D1) also stays in that mode.

## 1. Create a Google Cloud project

1. Go to <https://console.cloud.google.com/> and sign in with the Google account that will own the app.
2. Click the project picker at the top → **New project**. Name it `Taka Plan`, then **Create**, and make sure it is selected.

## 2. Turn on the Gmail API

1. **APIs & Services → Library**.
2. Search for **Gmail API**, open it, click **Enable**.

(Sign-in itself needs no API turned on.)

## 3. Set up the consent screen (Google Auth Platform)

1. **APIs & Services → OAuth consent screen** (now called **Google Auth Platform**). Click **Get started**.
2. **App information**: App name `Taka Plan`, user support email = your address.
3. **Audience**: **External**.
4. **Contact information**: your address. Agree to the policy and **Create**.
5. **Branding** (left menu):
   - App home page: `https://taka-plan.pages.dev`
   - Privacy policy: `https://taka-plan.pages.dev/en/privacy`
   - Authorised domain: `taka-plan.pages.dev`
   - Upload the logo if you like (a logo triggers brand review; it can be added later).
6. **Data access → Add or remove scopes**. Tick:
   - `openid`
   - `.../auth/userinfo.email`
   - `.../auth/userinfo.profile`
   - `.../auth/gmail.readonly` (search "gmail.readonly"; it is listed under restricted scopes)

   **Update**, then **Save**.
7. **Audience → Test users → Add users**: add every Gmail address that should be able to sign in (up to 100), including your own.

Leave the publishing status on **Testing**. In Testing mode only the test users can sign in, and Google asks them to sign in again every 7 days.

## 4. Create the OAuth client

1. **Clients** (or **APIs & Services → Credentials**) → **Create client**.
2. Application type: **Web application**. Name: `Taka Plan web`.
3. **Authorised JavaScript origins** → add:
   - `https://taka-plan.pages.dev`
   - `http://localhost:8788` (the local preview)
   - add a custom domain here too if you put one in front of the site later.
4. **Authorised redirect URIs**: leave empty. The sign-in uses a pop-up, not a redirect.
5. **Create**. Copy the **Client ID** (it ends in `.apps.googleusercontent.com`). You do not need the client secret: don't put it anywhere.

## 5. Give the client id to the site

The client id is public (it is in every page), so it is a plain variable, not a secret. Both the build (the sign-in button) and the Functions (checking the token) read it.

1. Cloudflare dashboard → **Workers & Pages → taka-plan → Settings → Variables and Secrets**.
2. **Production → Add**: type **Text**, name `NEXT_PUBLIC_GOOGLE_CLIENT_ID`, value = the client id.
3. Add the same to **Preview** if you want the button on preview builds (they still stay open without D1).
4. Apply the accounts table to the production database (once):

   ```bash
   npm run db:migrate:remote
   ```

5. **Deployments → latest production → … → Retry deployment**, because the id is built into the pages.

For local work put the same line in `.env.local`:

```
NEXT_PUBLIC_GOOGLE_CLIENT_ID=1234567890-abc.apps.googleusercontent.com
```

and run `npm run db:migrate:local` once.

## 6. Check it

1. Open <https://taka-plan.pages.dev/en> in a private window. You should see **Sign in to Taka Plan**.
2. Sign in with a test user. Google shows the consent screen with "Read your email messages and settings"; allow it.
3. The app opens, the footer shows your address and **Saved to your account**, and **Your money** shows Gmail connected.
4. `curl https://taka-plan.pages.dev/api/auth/session` should answer `{"user":null,"configured":true}`.

If the pop-up says **Error 400: redirect_uri_mismatch** or **origin not allowed**, the site's address is missing from the Authorised JavaScript origins (step 4.3). **Access blocked: app has not completed verification** means the address isn't a test user (step 3.7).

## 7. Going public (more than 100 users)

`gmail.readonly` is a **restricted** scope. Before anyone outside the test list can sign in, Google has to verify the app:

1. Verify you own the domain in Google Search Console. A `*.pages.dev` address can't be verified, so this needs a custom domain (e.g. `taka-plan.smsupports.com`). Add it to the origins, branding and authorised domains first.
2. **Audience → Publish app**, then submit for verification: explain why the app needs Gmail (reading bank alert emails to update the balance), and include a short screen recording of sign-in and the money tracker.
3. Pass the yearly **CASA** security assessment by a Google-approved assessor (Tier 2; usually a paid scan).

An alternative that avoids the restricted-scope review: sign in with `openid email profile` only, and ask for Gmail later, only on the money page. That would mean two consent prompts instead of one, so it's not how the app works today.
