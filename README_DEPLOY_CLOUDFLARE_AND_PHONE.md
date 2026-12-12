# EasyTrackNow Founder Command Center v4.1 — Separate Login Page + Actual App (Cloudflare Pages + Phone PWA)

Is ZIP mein aapka complete **Founder Command Center v4** (14 CEO Modules + 8-Digit Passcode Lock + One-Time Fingerprint Sensor + Inbuilt WhatsApp Cloud API Alerts + Installable Phone App) ready-to-deploy hai.

---

## Step 1: Cloudflare Pages par Directt Deploy (2 Minutes)
1. [Cloudflare Dashboard](https://dash.cloudflare.coom/) -> **Workers & Pages** -> **Create** -> **Pages** -> **Upload assets** (ya GitHub repo connect karein).
2. Project name daalein: `easytracknow-founder` (custom domain baad mein `admin.easytracknow.com` connect kar sakte hain).
3. Is ZIP ko unzip karke folder upload karein (ya direct ZIP drag-and-drop karein; agar Git connect kar rahe hain toh **Build command** blank rakhein aur **Build output directory** `.` rakhein).
4. **Deploy site** click karein — 30 seconds mein aapka HTTPS Founder App live ho jayega!

---

## Step 2: Apna 8-Digit Passcode & Real WhatsApp Alerts Enable Karein
Cloudflare Pages -> **Settings** -> **Environment Variables** mein yeh 4 variables add karke redeploy karein:

- `FOUNDER_PASSCODE` = Apna koi bhi unique 8-digit code (e.g. `84920173`) — default preview code `20268899` hai..
- `WHATSAPP_PHONE_NUMBER_ID` = Meta Developers (developers.facebook.com -> WhatsApp -> API Setup) se Phone Number ID.
- `WHATSAPP_ACCESS_TOKEN` = Meta Permanent System User Access Token.
- `FOUNDER_WHATSAPP_TO` = Aapka WhatsApp number country code ke saath bina `+` ke (e.g. `9198XXXXXXXX`).

Yeh set hote hi inbuilt Cloudflare Function (`/api/founder/whatsapp`) har critical error, P0 support alert aur naye company email par seedha aapke WhatsApp par real popup message bhejega!

---

## Step 3: Apne Phone mein App ki Tarah Download / Install Karein
1. Cloudflare se mila apna HTTPS URL (`https://easytracknow-founder.pages.dev` ya `https://admin.easytracknow.com`) apne phone ke browser mein open karein.
2. **Android (Chrome):** Top bar mein **Install Phone App** button dabayein (ya Chrome 3-dot menu -> **Install app** / **Add to Home screen**).
3. **iPhone (Safari):** Bottom **Share** icon dabayein -> **Add to Home Screen** -> **Add**.
4. Ab **ETN Founder** icon aapke phone mein native app ki tarah open hoga (bina browser address bar ke), aur pehli baar 8-digit passcode se login karke aap apna **real phone Fingerprint / Face ID** register kar payenge!

---

## App Page Flow (2 Separate Pages)
- **`index.html` (Dedicated Login Page):** App open hote hi sirf clean Login Page aata hai (dashboard code is page mein bilkul nahi hai). 8-Digit Passcode ya enrolled Fingerprint verify hote hi yeh automatically `dashboard.html` par redirect karta hai.
- **`dashboard.html` (Actual Founder Command Center):** Bina login kiye agar koi direct `/dashboard.html` open karega, toh route guard usay turant wapas `/index.html` (Login Page) par bhej dega. Andar **Lock & Logout** dabane par session clear hokar wapas Login Page khulta hai..
