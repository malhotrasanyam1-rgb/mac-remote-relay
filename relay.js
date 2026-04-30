const http = require("http");
const { WebSocketServer } = require("ws");

const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("Mac Remote Relay is running");
});

const wss = new WebSocketServer({ server });

let macClient = null;
let phoneClient = null;

wss.on("connection", (ws, req) => {
  const url = new URL(req.url, "http://localhost");
  const clientType = url.searchParams.get("type");

  console.log(`New connection: ${clientType}`);

  if (clientType === "mac") {
    macClient = ws;
    console.log("Mac connected");

    ws.on("message", (data) => {
      if (phoneClient && phoneClient.readyState === 1) {
        phoneClient.send(data);
      }
    });

    ws.on("close", () => {
      macClient = null;
      console.log("Mac disconnected");
    });

  } else if (clientType === "phone") {
    phoneClient = ws;
    console.log("iPhone connected");

    // Tell Mac that iPhone is now connected
    if (macClient && macClient.readyState === 1) {
      macClient.send(JSON.stringify({ type: "phone_connected" }));
    }

    ws.on("message", (data) => {
      if (macClient && macClient.readyState === 1) {
        macClient.send(data);
      }
    });

    ws.on("close", () => {
      phoneClient = null;
      console.log("iPhone disconnected");
    });
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Relay running on port ${PORT}`);
});
