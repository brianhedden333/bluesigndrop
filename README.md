# BlueSignDrop

A concept site for a dropshipping fulfillment service for Democratic campaign yard signs — campaigns get a branded, white-labeled order page; BlueSignDrop prints and ships signs directly to supporters, no inventory or minimums required.

This is a design/demo project: forms simulate submission locally and do not process real payments (except the `/contact` page, which sends to a real inbox for testing purposes).

**Stack:** Vite + React + react-router-dom, plain CSS (no component library).

## Pages

- `/` — marketing landing page
- `/washington-for-president` — sample white-labeled campaign order page
- `/contact` — lead capture form
- `/createaccount` — campaign account creation flow (account type, image upload, deposit)

## Development

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run lint      # oxlint
```
