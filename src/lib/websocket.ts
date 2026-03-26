import type { Server } from "http";

export type WSMessageType =
  | "DEVICE_STATE_UPDATE"
  | "ALERT_CREATED"
  | "ALERT_ACKNOWLEDGED"
  | "INTEGRATION_HEALTH"
  | "SCENE_ACTIVATED"
  | "AUTOMATION_TRIGGERED"
  | "MODE_CHANGED";

export interface WSMessage {
  type: WSMessageType;
  payload: unknown;
  timestamp: string;
}

class HomeOpsWSServer {
  private wss: import("ws").WebSocketServer | null = null;
  private clients = new Set<import("ws").WebSocket>();

  init(server: Server): void {
    import("ws").then(({ WebSocketServer, WebSocket }) => {
      this.wss = new WebSocketServer({ server, path: "/ws" });

      this.wss.on("connection", (ws) => {
        this.clients.add(ws);
        console.log(`[WS] Client connected. Total: ${this.clients.size}`);

        ws.send(JSON.stringify({
          type: "CONNECTED",
          payload: { message: "HomeOps WebSocket connected" },
          timestamp: new Date().toISOString(),
        }));

        ws.on("close", () => {
          this.clients.delete(ws);
          console.log(`[WS] Client disconnected. Total: ${this.clients.size}`);
        });

        ws.on("error", (err) => {
          console.error("[WS] Client error:", err.message);
          this.clients.delete(ws);
        });
      });

      console.log("[WS] WebSocket server initialized on /ws");
    });
  }

  broadcast(message: WSMessage): void {
    const payload = JSON.stringify(message);
    let sent = 0;
    for (const client of this.clients) {
      // ReadyState 1 = OPEN
      if ((client as { readyState: number }).readyState === 1) {
        client.send(payload);
        sent++;
      }
    }
    if (sent > 0) {
      console.log(`[WS] Broadcast ${message.type} to ${sent} client(s)`);
    }
  }

  get clientCount(): number {
    return this.clients.size;
  }
}

export const wsServer = new HomeOpsWSServer();
