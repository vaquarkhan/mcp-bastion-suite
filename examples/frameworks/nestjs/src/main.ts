import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";
import { BastionService } from "./bastion.service.js";
import { SupportDeskService } from "./support-desk.service.js";

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ["error", "warn", "log"],
  });
  const bastion = app.get(BastionService);
  const desk = app.get(SupportDeskService);

  await bastion.validateAndScan();
  console.log("sample customer:", desk.getCustomer("cust_1001"));
  console.log("open tickets:", desk.listTickets("cust_1001", "open"));
  console.log("OK: NestJS demo finished (engine from PyPI)");
  await app.close();
}

bootstrap().catch((err) => {
  console.error(err);
  process.exit(1);
});
