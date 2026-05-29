import { WebSocketServer} from "ws";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws) => {
    console.log("Client connected");
    ws.on("message", (message) => {
        console.log(`Received message: ${message}`);
    });
    ws.send("Hello from server");
    ws.on("error", (error) => {
        console.log(`WebSocket error: ${error}`);
    });
    ws.on("close", () => {
        console.log("Client disconnected");
    });
});

wss.on("error", (error) => {
    console.log(`WebSocket error: ${error}`);
});