import { definePrismaConfig } from "prisma/config";

export default definePrismaConfig({
  orm: {
    adapter: "prisma-adapter-sqlite",
    family: "relational",
    target: "typescript",
  },
  skills: {
    agents: ["claude", "cursor", "agents", "devin"],
  },
});