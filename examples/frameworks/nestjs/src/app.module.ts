import { Module } from "@nestjs/common";
import { BastionService } from "./bastion.service.js";
import { SupportDeskService } from "./support-desk.service.js";

@Module({
  providers: [BastionService, SupportDeskService],
})
export class AppModule {}
