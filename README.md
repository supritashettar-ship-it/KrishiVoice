# KrishiVoice

A voice-first grain storage guidance prototype for farmers in India.

## Features
- Language selection: English, Kannada and Hindi.
- Browser speech recognition where supported, with manual text fallback.
- Spoken recommendations using browser speech synthesis where supported.
- Manual temperature, relative humidity and grain-sign inputs.
- Transparent sample Low / Medium / High screening logic.
- Local storage history for recent checks.
- Docker Compose startup on port 3000.
- No API keys, backend, database or paid services required.

## Run with Docker (recommended)
Requirements: Docker Engine and Docker Compose plugin.

```bash
docker compose up --build
```

Open http://localhost:3000

Stop with:
```bash
docker compose down
```

## Run without Docker
From this folder, start any static web server, for example:
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000

Microphone access generally requires HTTPS or localhost. Browser speech recognition support varies. If unavailable, use the text input and manual readings. Speech synthesis support also varies by browser and installed voices.

## Demo flow
1. Select English, Kannada or Hindi.
2. Speak or type a storage concern.
3. Enter temperature and humidity readings.
4. Select any visible warning signs.
5. Select Check storage.
6. Review the risk category and recommendations; select Hear advice.

## Important limitations
- This is a prototype and does not connect to ESP32 or physical sensors.
- Risk categories use illustrative threshold logic for demonstration, not validated agronomic thresholds.
- Temperature and relative humidity alone cannot confirm spoilage or food safety.
- It is not a replacement for inspection, laboratory testing or advice from agricultural experts.
- Speech recognition is provided by the browser/device and may depend on browser configuration or online services.

## Project structure
- `index.html` – application interface
- `styles.css` – responsive styling
- `app.js` – speech flow, assessment logic and local history
- `Dockerfile` – Nginx container
- `docker-compose.yml` – one-command startup
- `.env.example` – documents that no secrets are required

## GitHub
Create a public repository and upload all project files, including hidden `.env.example`.
