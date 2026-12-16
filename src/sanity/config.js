import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";
import { structure, singletonTypes } from "./structure";
import { projectId, dataset } from "./client";

export default defineConfig({
  name: "default",
  title: "DevOz Studio",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [structureTool({ structure }), visionTool()],
  schema: { types: schemaTypes, templates: (t) => t.filter((x) => !singletonTypes.has(x.schemaType)) },
});
