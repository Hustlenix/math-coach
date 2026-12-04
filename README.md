# Math Coach

A responsive Class 10 math study page with readable equations, worked examples, practice checks, and a dark theme.

Live site: https://hustlenix.github.io/math-coach/

## Public site

The GitHub Pages version is a static study site. Its examples and practice checks work, but its AI chat is disabled because Pages cannot run the local Copilot backend.

## Run the AI tutor locally

Requirements: Node.js 20+ and the GitHub Copilot CLI.

```powershell
copilot login
npm start
```

Then open http://127.0.0.1:8765. The local server binds only to this computer. Prompts are sent to GitHub Copilot using the CLI sign-in; this is not an offline model. The webpage does not save chat history.
