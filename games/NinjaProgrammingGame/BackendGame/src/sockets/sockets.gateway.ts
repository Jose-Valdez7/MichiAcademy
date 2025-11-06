import { OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server, Socket } from "socket.io";

@WebSocketGateway({ cors: { origin: true, credentials: true } })
export class GameGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  handleConnection(client: Socket) {
    client.emit("connected", { id: client.id });
  }

  handleDisconnect(client: Socket) {
    void client;
  }

  @SubscribeMessage("ping")
  onPing(client: Socket, payload: unknown) {
    client.emit("pong", payload ?? { now: Date.now() });
  }
}



