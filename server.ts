import express from "express";
import path from "path";
import { spawn, ChildProcessWithoutNullStreams } from "child_process";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());

// Session storage for active Python sub-processes
interface TerminalSession {
  process: ChildProcessWithoutNullStreams;
  lastActive: number;
}
const sessions = new Map<string, TerminalSession>();

// Periodic cleanup of idle python sessions (to avoid memory leaks and hanging processes)
setInterval(() => {
  const now = Date.now();
  for (const [id, session] of sessions.entries()) {
    // Kill processes inactive for more than 5 minutes
    if (now - session.lastActive > 300000) {
      console.log(`Killing idle Python session: ${id}`);
      session.process.kill();
      sessions.delete(id);
    }
  }
}, 30000);

// API: Connect to Terminal Stream (SSE)
app.get("/api/terminal/connect", (req, res) => {
  const sessionId = req.query.sessionId as string;
  if (!sessionId) {
    res.status(400).json({ error: "sessionId is required" });
    return;
  }

  // Set SSE Headers
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    "Connection": "keep-alive",
  });

  // Keep connection alive with simple commentary comments
  const keepAliveInterval = setInterval(() => {
    res.write(": keepalive\n\n");
  }, 15000);

  // If a session already exists for this ID, kill it first
  if (sessions.has(sessionId)) {
    try {
      sessions.get(sessionId)?.process.kill();
    } catch (e) {
      // Ignore
    }
    sessions.delete(sessionId);
  }

  // Attempt to spawn python3 -u main.py
  // the -u flag is crucial as it forces unbuffered stdout/stderr streams
  let pythonProcess: ChildProcessWithoutNullStreams;
  try {
    pythonProcess = spawn("python3", ["-u", "main.py"]);
  } catch (err) {
    // If python3 fails, try 'python'
    try {
      pythonProcess = spawn("python", ["-u", "main.py"]);
    } catch (err2) {
      res.write(`data: [SYSTEM_ERROR] Python binary was not found or failed to spawn. Under the hood error: ${String(err2)}.\n\n`);
      res.write("data: Running simulated Terminal Environment client-side as fallback.\n\n");
      clearInterval(keepAliveInterval);
      res.end();
      return;
    }
  }

  // Handle spawn error event
  pythonProcess.on("error", (err) => {
    console.error("Python spawn error:", err);
    res.write(`data: [SYSTEM_ERROR] Python failed to start: ${err.message}\n\n`);
    res.end();
  });

  sessions.set(sessionId, {
    process: pythonProcess,
    lastActive: Date.now(),
  });

  // Forward Python standard output to the client via SSE
  pythonProcess.stdout.on("data", (data: Buffer) => {
    const text = data.toString("utf8");
    // URL-encode or escape text, or send as simple data blocks
    // Since lines could contain newlines, we replace or structure them safely
    const payload = JSON.stringify({ type: "stdout", text });
    res.write(`data: ${payload}\n\n`);
    
    // Update activity
    const s = sessions.get(sessionId);
    if (s) s.lastActive = Date.now();
  });

  // Forward Python standard error
  pythonProcess.stderr.on("data", (data: Buffer) => {
    const text = data.toString("utf8");
    const payload = JSON.stringify({ type: "stderr", text });
    res.write(`data: ${payload}\n\n`);
  });

  // Handle process exit
  pythonProcess.on("close", (code) => {
    const payload = JSON.stringify({ type: "exit", code });
    res.write(`data: ${payload}\n\n`);
    sessions.delete(sessionId);
    clearInterval(keepAliveInterval);
    res.end();
  });

  // Clean up if browser disconnects
  req.on("close", () => {
    clearInterval(keepAliveInterval);
    const s = sessions.get(sessionId);
    if (s) {
      // Short delay before killing, in case of brief network disconnects
      setTimeout(() => {
        const doubleCheck = sessions.get(sessionId);
        if (doubleCheck && Date.now() - doubleCheck.lastActive > 15000) {
          console.log(`Closing connection, killing Python process for session: ${sessionId}`);
          doubleCheck.process.kill();
          sessions.delete(sessionId);
        }
      }, 10000);
    }
  });
});

// API: Write custom terminal inputs to the Python process stdin
app.post("/api/terminal/input", (req, res) => {
  const { sessionId, input } = req.body;
  
  if (!sessionId) {
    res.status(400).json({ error: "sessionId is required" });
    return;
  }

  const session = sessions.get(sessionId);
  if (!session) {
    res.status(404).json({ error: "Session not found or has expired" });
    return;
  }

  session.lastActive = Date.now();
  try {
    session.process.stdin.write(input + "\n");
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: `Failed to write stdin: ${err.message}` });
  }
});

// Restart/Kill current session
app.post("/api/terminal/kill", (req, res) => {
  const { sessionId } = req.body;
  if (sessionId && sessions.has(sessionId)) {
    try {
      sessions.get(sessionId)?.process.kill();
    } catch (e) {}
    sessions.delete(sessionId);
  }
  res.json({ success: true });
});

// API: Health probe
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

async function startServer() {
  // Vite Dev Middleware Configuration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve production build files
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express and Vite server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
