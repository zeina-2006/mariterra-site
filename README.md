# MARITERRA on Render (free) + Neon Postgres

This kit goes INTO your existing MARITERRA-NEW folder (replace server.js and auth.js, add package.json, .gitignore, README.md). Your pages, images, marina.js stay as they are.

## 1. Fresh Gemini key (required)
The old key was pasted in a chat, so treat it as leaked.
1. Open Google AI Studio, delete the old key, create a new one.
2. Put the new key ONLY in Render's Environment Variables (step 5). Never in a file, never in chat.

## 2. Neon database (free)
1. Sign up at neon.tech with GitHub, create a project.
2. Copy the connection string (starts with postgres://). Keep it private.
The server creates its own table (users) on first start.

## 3. Upload to GitHub (no commands)
1. New repository (Private is fine).
2. "Add file" > "Upload files". Drag in the CONTENTS of MARITERRA-NEW (all pages, images, js, css, plus the kit files). Commit.
3. Do NOT upload api.config.json, mail.config.json, data.json, secret.key. The .gitignore blocks them when using git; with drag and drop, just do not drag them.

## 4. Render settings
- New > Web Service > connect the GitHub repo
- Runtime: Node
- Build Command: npm install
- Start Command: npm start
- Instance type: Free

## 5. Environment variables (Render > Environment)
| Name | Value |
|---|---|
| GEMINI_API_KEY | the NEW Gemini key |
| DATABASE_URL | Neon connection string |
| SECRET_KEY | any long random text (30+ characters). Keep it fixed forever |
| MAIL_USER | sending Gmail (optional, for verification emails) |
| MAIL_PASS | Gmail App Password (optional) |

PORT is set by Render automatically. Do not add it.

## What each switch does
- DATABASE_URL set: accounts, progress and exam results are saved in Neon and survive restarts and redeploys.
- DATABASE_URL not set: data.json is used (works locally; on Render free it is wiped on every restart, so accounts disappear).
- SECRET_KEY signs login tokens. Without it, the server makes secret.key as a file, which Render wipes on redeploy. Then everyone is logged out and old tokens stop working. Always set SECRET_KEY on Render.
- Without MAIL_USER/MAIL_PASS the verification code is only printed in the Render logs, so real visitors cannot sign up. Set them if you want email verification.

## Free tier notes
- The service sleeps after about 15 minutes idle. First visit then takes 30-60 seconds.
- A demo account is created on first start: demo@mariterra.com / mariterra123. Handy for the university demo. To remove it, delete the two DEMO lines and the seeding line in server.js.

## Running locally
Same as before: node server.js (port 3000), pages on Live Server. auth.js points to localhost:3000 locally and to the same site address when hosted.
