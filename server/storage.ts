import { db } from "./db";
import {
  staff, partners,
  type InsertStaff, type InsertPartner,
  type Staff, type Partner
} from "@shared/schema";

export interface IStorage {
  getStaff(): Promise<Staff[]>;
  createStaff(staff: InsertStaff): Promise<Staff>;
  getPartners(): Promise<Partner[]>;
  createPartner(partner: InsertPartner): Promise<Partner>;
}

export class DatabaseStorage implements IStorage {
  async getStaff(): Promise<Staff[]> {
    return await db.select().from(staff);
  }

  async createStaff(insertStaff: InsertStaff): Promise<Staff> {
    const [newStaff] = await db.insert(staff).values(insertStaff).returning();
    return newStaff;
  }

  async getPartners(): Promise<Partner[]> {
    return await db.select().from(partners);
  }

  async createPartner(insertPartner: InsertPartner): Promise<Partner> {
    const [newPartner] = await db.insert(partners).values(insertPartner).returning();
    return newPartner;
  }
}

export const storage = new DatabaseStorage();
