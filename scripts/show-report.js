// Frees the Playwright report port if a previous report server is still
// running, then starts a fresh one. Windows/macOS/Linux safe.
const { execSync, spawn, spawnSync } = require('child_process');

const args = process.argv.slice(2);
const portArg = args.indexOf('--port');
const PORT = portArg !== -1 ? Number(args[portArg + 1]) : 9323;

function killPortWindows(port) {
    try {
        const out = execSync(`netstat -ano | findstr :${port}`).toString();
        const pids = [...new Set(out.split(/\r?\n/)
            .map((l) => l.trim().split(/\s+/).pop())
            .filter((p) => /^\d+$/.test(p) && p !== '0'))];
        pids.forEach((pid) => {
            try { execSync(`taskkill /F /PID ${pid}`); } catch { /* already gone */ }
        });
        if (pids.length) console.log(`Freed port ${PORT} (killed PID(s): ${pids.join(', ')})`);
    } catch { /* port not in use */ }
}

function killPortUnix(port) {
    try {
        const out = execSync(`lsof -ti tcp:${port}`).toString();
        const pids = [...new Set(out.split(/\r?\n/).filter(Boolean))];
        pids.forEach((pid) => {
            try { execSync(`kill -9 ${pid}`); } catch { /* already gone */ }
        });
        if (pids.length) console.log(`Freed port ${PORT} (killed PID(s): ${pids.join(', ')})`);
    } catch { /* port not in use */ }
}

if (process.platform === 'win32') killPortWindows(PORT); else killPortUnix(PORT);

const result = spawnSync('npx', ['playwright', 'show-report', ...args], {
    stdio: 'inherit',
    shell: process.platform === 'win32',
});
process.exit(result.status ?? 0);