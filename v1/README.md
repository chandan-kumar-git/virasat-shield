<p align="center">
  <img src="../docs/screenshots/banner.png" alt="Virasat Shield. Your village’s memory, safe online." width="100%" />
</p>

<p align="center">
  <a href="https://virasat-shield.vercel.app"><b>Open the web app</b></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/chandan-kumar-git/virasat-shield/releases/latest"><b>Download the Android APK</b></a>
  &nbsp;·&nbsp;
  <a href="#run-it-locally"><b>Run it locally</b></a>
</p>

<br />

A village records its elders singing. Someone uploads the video to the community archive. Nobody asked the elders, the song was only meant to be sung at the harvest, and the phone saved the GPS location of the house where it was filmed.

**Virasat Shield** is a toolkit for the people who look after archives like this. Before an item goes online, it helps them check four things: who agreed, who is allowed to see it, what the file gives away, and what to do if it leaks anyway.

I built it for the assignment *“Prepare digital-safety guidelines for an online archive containing cultural or community knowledge”* in **Cybersecurity, Privacy, and Digital Responsibility**. The deliverable, a one-page checklist, is the app’s A4 export.

<sub>Chandan Kumar · B.Tech CSE · Manav Rachna University</sub>

<p align="center">
  <img src="../docs/screenshots/landing.png" alt="Landing page with the headline and a phone showing the dashboard" width="100%" />
</p>

## A look around

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="../docs/screenshots/dashboard.png" alt="Dashboard: next safety step, eight guideline chips, safety score, tool cards" />
      <p><b>Dashboard.</b> Shows the next unticked check, your progress on each of the eight guidelines, and a score out of 100.</p>
    </td>
    <td width="50%" valign="top">
      <img src="../docs/screenshots/ai-checker.png" alt="AI Sensitivity Checker rating a harvest ritual chant as Sacred / Restricted, 96% confident" />
      <p><b>AI Sensitivity Checker.</b> Describe an item in plain words. It answers Public, Community-only or Sacred, says why, and lists what to do before publishing.</p>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="../docs/screenshots/metadata.png" alt="Photo Metadata Scanner showing exact GPS coordinates found inside a photo" />
      <p><b>Photo Metadata Scanner.</b> Finds the location, phone model and time hidden in a photo, strips them, and re-reads the clean copy to prove nothing is left.</p>
    </td>
    <td valign="top">
      <img src="../docs/screenshots/library.png" alt="Archive library with illustrated covers and an open item showing licence and consent" />
      <p><b>Archive Library.</b> Fourteen sample items with consent status, licence and TK Labels. What you can open depends on whether you are an Admin, Contributor or Viewer.</p>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="../docs/screenshots/infographic.png" alt="One-page A4 checklist with all eight guidelines" />
      <p><b>One-page checklist.</b> All 38 checks on a single A4 sheet, blank or with your ticks. Download it as a PDF or PNG, or print it.</p>
    </td>
    <td valign="top">
      <img src="../docs/screenshots/incident.png" alt="Incident drill page with an illustrated night scene and four choices" />
      <p><b>Incident drill.</b> A sacred chant has turned up in a viral reel. Four decisions, each with feedback, so the first time you handle a leak isn’t the real one.</p>
    </td>
  </tr>
</table>

<p align="center">
  <img src="../docs/screenshots/m-login.png" alt="Login screen on a phone" width="24%" />
  <img src="../docs/screenshots/m-dashboard.png" alt="Dashboard on a phone" width="24%" />
  <img src="../docs/screenshots/m-checklist.png" alt="Checklist on a phone" width="24%" />
  <img src="../docs/screenshots/m-library.png" alt="Library on a phone" width="24%" />
</p>

<p align="center">
  <img src="../docs/screenshots/dashboard-dark.png" alt="Dashboard in dark mode" width="100%" />
</p>

## The eight guidelines

The checklist, the dashboard and the one-page export are all built on these.

1. **Consent and ownership.** Record who agreed, when and to what. The community can ask for removal at any time.
2. **Sensitivity levels.** Tag every item Public, Community-only or Sacred. Sacred items never appear publicly, not even as thumbnails.
3. **Personal privacy.** Strip GPS from photos, blur faces of people who didn’t agree, never publish addresses or phone numbers.
4. **Access control.** A unique password and two-factor login for every admin. Separate Admin, Contributor and Viewer roles.
5. **Platform security.** HTTPS everywhere, regular updates, and 3-2-1 backups: three copies, on two kinds of media, one of them offsite.
6. **Attribution and licensing.** Credit the community on every item and add a clear licence and Local Contexts TK Labels.
7. **Misuse prevention.** Watermarks, rate limits, and a robots.txt that blocks AI crawlers.
8. **Incident response.** A published takedown process: reply within 24 hours, restrict within 72, delete from backups within 30 days.

They draw on the CARE Principles for Indigenous Data Governance, India’s Digital Personal Data Protection Act 2023, the Traditional Knowledge Digital Library (TKDL), Mukurtu CMS and Local Contexts TK Labels.

## What works, and what is sample data

| | |
|---|---|
| Checklist, score and progress, saved on your device | Works |
| AI Sensitivity Checker (Groq) | Works |
| Photo metadata scan and strip, done on your device | Works |
| Consent form generator, with print and PDF | Works |
| Admin password checker, done on your device | Works |
| One-page A4 export, as PDF, PNG or print | Works |
| Roles changing what each person can see | Works, with a demo login |
| Library items, security scan results, sample log entries, incident story | Sample data, labelled as such in the app |

All names, villages and archive items in the demo are made up. The guidelines and references are real.

## When the AI can’t answer

The AI key stays on the server. The app sends only the title and description you type, and the server tries, in order:

1. each of your Groq keys with **GPT-OSS 120B**
2. each key again with **GPT-OSS 20B**
3. if all of that fails, or the phone is offline, a built-in rule-based checker. Its answer is marked **Demo response** so nobody mistakes it for the AI.

<p align="center">
  <img src="../docs/screenshots/apk-online.png" alt="Android app showing a live AI answer" width="30%" />
  &nbsp;&nbsp;
  <img src="../docs/screenshots/apk-offline.png" alt="Android app offline, showing the labelled demo answer" width="30%" />
  <br /><sub>The Android app online (left) and offline (right).</sub>
</p>

## Install on Android

1. Download `VirasatShield-v1.0.0.apk` from the [latest release](https://github.com/chandan-kumar-git/virasat-shield/releases/latest), or from the button on the [web app’s home page](https://virasat-shield.vercel.app).
2. Open the file. If Android blocks it, allow **Install unknown apps** for your browser or file manager.
3. Open Virasat Shield and pick a demo account: Admin, Contributor or Viewer.

On the phone, PDF and PNG exports and cleaned photos open the share sheet so you can save them to Files or send them on.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
cp .env.example .env     # paste your Groq key after LLM_API_KEYS=
npm run dev              # http://localhost:5173
```

You can get a free key at [console.groq.com/keys](https://console.groq.com/keys). To use more than one, separate them with commas. Without a key, the checker gives demo answers.

### Deploy to Vercel

```bash
npx vercel link
npx vercel env add LLM_API_KEYS production    # your key(s)
npx vercel env add LLM_MODELS production      # openai/gpt-oss-120b,openai/gpt-oss-20b
npx vercel deploy --prod
```

### Build the APK

This needs Android Studio, for its Java and Android SDK. Put your Vercel address in `.env.android`, then run:

```bash
npm run apk              # → release/VirasatShield-v<version>.apk
```

The build signs the APK using `android/keystore.properties` and `android/app/virasat-release.jks`. Neither file is in this repository. Keep your own copies safe: without them you can’t publish an update to the same app.

## Under the hood

React 19, TypeScript, Vite 8 and React Router. Framer Motion for animation, exifr for photo metadata, zxcvbn-ts for passwords, and html2canvas-pro with jsPDF for the exports. Capacitor 8 builds the Android app, and a Vercel function holds the AI key. The type is Bricolage Grotesque and Onest.

```
api/          Vercel function that calls the AI
server/       The AI handler: key and model fallback, access for the Android app
android/      Capacitor Android project
src/pages/    One file per screen; tools/ holds the four tools
src/data/     Guideline text and all sample data
src/lib/      App state, storage, AI client, export and sharing
docs/         README images
DESIGN.md     Colours, type, components and the rules behind them
```

Before release, every screen was checked with axe-core in light and dark mode (0 violations), walked through with the keyboard, and tested at widths from 320 to 1440 px.
