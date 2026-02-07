import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingStaff = await storage.getStaff();
  if (existingStaff.length === 0) {
    console.log("Seeding staff...");
    await storage.createStaff({
      name: "Alex Johnson",
      role: "Founder & CEO",
      avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
      bio: "Visionary leader with 10+ years of experience."
    });
    await storage.createStaff({
      name: "Sarah Williams",
      role: "Lead Developer",
      avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      bio: "Full-stack wizard loving React and Node.js."
    });
    await storage.createStaff({
      name: "Michael Chen",
      role: "Community Manager",
      avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
      bio: "Building bridges between people."
    });
  }

  const existingPartners = await storage.getPartners();
  if (existingPartners.length === 0) {
    console.log("Seeding partners...");
    await storage.createPartner({
      name: "TechCorp",
      logoUrl: "https://placehold.co/200x100/2563eb/ffffff?text=TechCorp",
      description: "Leading technology provider.",
      websiteUrl: "https://example.com"
    });
    await storage.createPartner({
      name: "InnovateLabs",
      logoUrl: "https://placehold.co/200x100/16a34a/ffffff?text=Innovate",
      description: "Innovation partners for the future.",
      websiteUrl: "https://example.com"
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.staff.list.path, async (req, res) => {
    const staff = await storage.getStaff();
    res.json(staff);
  });

  app.post(api.staff.create.path, async (req, res) => {
    const input = api.staff.create.input.parse(req.body);
    const staff = await storage.createStaff(input);
    res.status(201).json(staff);
  });

  app.get(api.partners.list.path, async (req, res) => {
    const partners = await storage.getPartners();
    res.json(partners);
  });

  app.post(api.partners.create.path, async (req, res) => {
    const input = api.partners.create.input.parse(req.body);
    const partner = await storage.createPartner(input);
    res.status(201).json(partner);
  });

  // Initialize seed data
  seedDatabase().catch(console.error);

  return httpServer;
}
