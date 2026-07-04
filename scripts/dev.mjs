import { spawn } from "node:child_process";

const backendEnv = {
  ...process.env,
  PYTHONUNBUFFERED: "1",
};

const frontendEnv = {
  ...process.env,
  VITE_USE_MOCK: "false",
  VITE_API_URL: "http://127.0.0.1:8000/api/v1",
};

const backend = spawn(
  "E:\\Gitam\\.venv\\Scripts\\python.exe",
  ["-m", "uvicorn", "backend.main:app", "--reload", "--host", "127.0.0.1", "--port", "8000"],
  { stdio: "inherit", env: backendEnv, shell: false },
);

const frontend = spawn(
  "cmd.exe",
  ["/c", "npm run dev --prefix frontend"],
  { stdio: "inherit", env: frontendEnv, shell: false },
);

const shutdown = (code = 0) => {
  if (!backend.killed) backend.kill();
  if (!frontend.killed) frontend.kill();
  process.exit(code);
};

backend.on("exit", (code) => shutdown(code ?? 0));
frontend.on("exit", (code) => shutdown(code ?? 0));

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));