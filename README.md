# Virasat Shield

**Keep your village’s memory the way your village wants.** A safe home for a community’s songs, stories and photos, kept on your own device.

[**virasat-shield.vercel.app**](https://virasat-shield.vercel.app)

![A courtyard house with an open yard, a closed inner room and a chest](docs/screenshots/v2/house.webp)

## How it works

The archive is a courtyard house, and each part keeps things differently.

| Place | For | How it is kept |
|---|---|---|
| **The yard** | What anyone may see | Not encrypted |
| **The inner room** | Families, homes, medicine, faces | AES-256-GCM, opened with a passphrase |
| **The chest** | What only a few may know | The same, with its own key and passphrase |

The doors and the lid open only when the passphrase is right. While a place is shut, only the number of items in it can be seen, never a title or a thumbnail. Open places lock again after five minutes without use.

![The chest, open](docs/screenshots/v2/chest.webp)

- **Photos are cleaned.** It shows the location, phone and names hidden in a photo, removes them, and checks the copy. Tap a face to cover it for good.
- **A place is suggested, with the reason.** Rules look for words about worship, mourning, medicine, children and homes, in English and some Hindi. The community decides.
- **Agreement is recorded:** who said yes, when, and to what. It prints as an A4 form in English or Hindi, and can be taken back.
- **A page for the public.** It makes one file with only the items that pass every check, with credit, the rule of use and a watermark on photos.
- **Backups** stay encrypted for locked places.
- **38 safety checks** as a one-page PDF, and a practice leak.

## Limits

- Everything lives in one browser on one device. There is no account and no sharing between devices, except by moving a backup file.
- A forgotten passphrase cannot be recovered.
- The suggestion only reads words. It does not listen to recordings or look at pictures, and hidden data in audio and video files is not checked.
- The Hindi on the form should be read by a fluent speaker before it is used for real.
- It has not had an independent security review.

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


## Run it

```bash
npm install
npm run dev     # http://localhost:9007
npm test
npm run build
```

The locks are in `src/engine/vault.ts`: a random key for each place, wrapped with a key made from the passphrase (PBKDF2-SHA-256, 600,000 rounds). Each stored piece is tied to its place and item, so pieces cannot be swapped.

The first version, with its Android app and AI checker, is in [`v1/`](v1). Its [Android release](https://github.com/chandan-kumar-git/virasat-shield/releases) still installs. `api/` stays online for it.
