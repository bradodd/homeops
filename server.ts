import { createServer } from "http";
import { parse } from "url";
import next from "next";
import { wsServer } from "./src/lib/websocket";

const dev = process.env.NODE_ENV !== "production";
const hostname = "localhost";
const port = parseInt(process.env.PORT ?? "3000", 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    const parsedUrl = parse(req.url!, true);
    handle(req, res, parsedUrl);
  });

  wsServer.init(httpServer);

  httpServer.listen(port, () => {
    console.log(`\n✅ HomeOps running at http://${hostname}:${port}`);
    console.log(`   Adapter mode: ${process.env.ADAPTER_MODE ?? "mock"}`);
    console.log(`   WebSocket: ws://${hostname}:${port}/ws\n`);
  });
});
