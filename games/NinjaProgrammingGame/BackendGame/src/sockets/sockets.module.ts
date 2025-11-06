import { Module } from "@nestjs/common";
import { GameGateway } from "./sockets.gateway";

@Module({
  providers: [GameGateway],
})
export class SocketsModule {}



