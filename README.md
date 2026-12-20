# Alondra Photo Booth

Alondra is a browser-based photo booth for solo photos or two people. Capture photos with a camera or upload image files, choose from 16 illustrated strip templates, edit the printed text, then export a print-sized PNG or JPG.

## Run locally

Install Node.js 18 or newer, open PowerShell in this project folder, and run:

```powershell
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). Choose **Just me** or **Me + partner**, then create a booth. The browser will ask for camera and microphone access. If access is blocked or no camera is available, choose **Upload photos** to continue.

## Using the booth

- In paired mode, choose **Together** to place both people side by side in every frame, or select a single person.
- Choose 1, 2, 3, 4, or 6 photos; set a 3-, 5-, or 10-second countdown and a camera look.
- Use **Same device · take turns** when sharing one camera. For two devices, create a room and share its six-character code.
- Select one of the 16 strip layouts, including a gold-framed paired strip with two side-by-side portraits in every frame. Each template keeps its own text edits as you switch designs; double-click text in the preview to edit it.
- Drag a photo in the preview to adjust its crop. Add and reposition vector stickers in **Decorate**.
- Choose **2 × 6 in strip** or **4 × 6 in, 2 strips**. Exports are rendered at 1200 × 3600 px or 2400 × 3600 px, respectively.

## Camera and rooms

Camera and microphone access require a secure browser context. `http://localhost:3000` works on the same computer; phones and other devices need an HTTPS deployment or secure tunnel. The optional two-device room uses PeerJS from jsDelivr and its public signaling service. In paired mode, the shutter shares a timed capture with both cameras and waits for both photos before accepting each frame. If PeerJS or the network is unavailable, the app offers same-device turns and photo uploads instead.

Photos are edited and exported in the browser. The app does not upload photo files to its Node server; two-device mode uses a live peer-to-peer camera connection.

## Deploy

Push the project to GitHub and create a Node web service on a host such as Render, Railway, or Fly.io:

- **Build command:** `npm install`
- **Start command:** `npm start`
- **Node version:** 18 or newer

After deployment, use the HTTPS URL for camera access. The existing `server.js` serves `index.html` from the project root.
