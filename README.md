# JARVIS Mobile AI Assistant

A mobile-first installable web app (PWA) with Telugu/English speech UI, AI chat backend, app shortcuts and user-triggered location lookup.

## Run locally
1. Install Node.js 18 or newer.
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env` and add your API key.
4. Run `npm start`.
5. Open `http://localhost:3000`.

For phone testing, deploy this folder to an HTTPS host (or use a secure tunnel). Microphone, geolocation and service-worker features require HTTPS except localhost. Keep the API key only in the server environment; never put it in `script.js`.

## Install on Android
1. Open the deployed HTTPS URL in Chrome.
2. Use Chrome menu > Add to Home screen / Install app.
3. Allow microphone and location only when you want those features.

## Current limitations
- "Hey Jarvis" listening works only while the page is open, the browser supports SpeechRecognition, and the user has granted microphone access. Browsers may suspend it; it is not a locked-screen/background always-on wake word.
- Speech recognition may use a browser/cloud speech service. It is not a secure personal voice biometric. A spoken phrase or browser speech recognition cannot prove the speaker's identity.
- Telugu speech voices depend on voices installed on the phone.
- App shortcuts open supported websites or system URI handlers. Browsers cannot silently launch every installed app, read contacts, change settings, or perform calls/messages without user interaction.
- Camera shortcut requests camera permission and previews the stream in a new tab where supported.
- AI backend returns AI answers. Live web search with citations is not implemented in this starter; connect a search provider on the server to add it.
- For true Android background wake word, voice biometric verification and deep app integration, build a native Android app (Kotlin) with foreground-service permissions and platform APIs.

## Security
Use HTTPS in production, set rate limits/authentication before public deployment, and keep secrets in environment variables. Do not expose the backend publicly without abuse protection.
