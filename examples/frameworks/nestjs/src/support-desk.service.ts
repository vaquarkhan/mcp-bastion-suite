import { Injectable } from "@nestjs/common";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type Customer = { id: string; name?: string; [k: string]: unknown };
type Ticket = { customer_id: string; status: string; [k: string]: unknown };

const here = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

@Injectable()
export class SupportDeskService {
  private readonly desk = JSON.parse(
    readFileSync(join(here, "data", "support_desk.json"), "utf8"),
  ) as { customers: Customer[]; tickets: Ticket[] };

  getCustomer(customerId: string) {
    return this.desk.customers.find((c) => c.id === customerId) ?? { error: "not_found" };
  }

  listTickets(customerId: string, status = "any") {
    let rows = this.desk.tickets.filter((t) => t.customer_id === customerId);
    if (status !== "any") rows = rows.filter((t) => t.status === status);
    return rows;
  }
}
