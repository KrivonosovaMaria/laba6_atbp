import { spawn } from "node:child_process";
import http from "node:http";
import waitOn from "wait-on";

const startServerCommand =
  process.platform === "win32"
    ? ["cmd.exe", ["/d", "/s", "/c", "npm run start"]]
    : ["npm", ["run", "start"]];

const runPlaywrightCommand =
  process.platform === "win32"
    ? ["cmd.exe", ["/d", "/s", "/c", "npx playwright test"]]
    : ["npx", ["playwright", "test"]];

const isServerAvailable = () =>
  new Promise((resolve) => {
    const req = http.get("http://127.0.0.1:3000/api/status", (res) => {
      resolve(res.statusCode === 200);
      res.resume();
    });

    req.on("error", () => resolve(false));
    req.end();
  });

const startServer = () =>
  spawn(startServerCommand[0], startServerCommand[1], {
    stdio: "inherit"
  });

const stopServer = (server) =>
  new Promise((resolve) => {
    if (!server || server.killed) {
      resolve();
      return;
    }

    if (process.platform === "win32") {
      const killer = spawn("taskkill", ["/pid", String(server.pid), "/T", "/F"], {
        stdio: "ignore"
      });
      killer.on("close", () => resolve());
      killer.on("error", () => resolve());
      return;
    }

    server.kill("SIGTERM");
    server.on("close", () => resolve());
  });

const runPlaywright = () =>
  new Promise((resolve, reject) => {
    const runner = spawn(runPlaywrightCommand[0], runPlaywrightCommand[1], {
      stdio: "inherit"
    });

    runner.on("close", (code) => {
      if (code === 0) {
        resolve();
        return;
      }

      reject(new Error(`UI tests failed with exit code ${code}`));
    });
  });

const serverAlreadyRunning = await isServerAvailable();
const server = serverAlreadyRunning ? null : startServer();

try {
  await waitOn({
    resources: ["http://127.0.0.1:3000/api/status"],
    timeout: 60_000
  });

  await runPlaywright();
} finally {
  if (!serverAlreadyRunning) {
    await stopServer(server);
  }
}
