const { contextBridge } = require('electron');
const { readFileSync } = require('fs');
const { join } = require('path');

// Load environment variables from .env (optional)
let env = {};
try {
  const dotenvPath = join(__dirname, '.env');
  const raw = readFileSync(dotenvPath, 'utf8');
  raw.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const [key, ...rest] = trimmed.split('=');
    env[key] = rest.join('=').trim();
  });
} catch (err) {
  // Ignore missing .env
}

contextBridge.exposeInMainWorld('qpilot', {
  env,
});
