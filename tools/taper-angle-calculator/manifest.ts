import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["math"],
  icon: "drafting-compass",
  tags: [
    "taper calculator",
    "taper angle calculator",
    "lathe taper",
    "taper turning",
    "cone angle",
    "included angle",
    "half angle",
    "taper per foot",
    "taper ratio",
    "machining",
  ],
  relatedTools: [
    "cone-template-generator",
    "right-triangle-calculator",
    "milling-speeds-and-feeds-calculator",
    "online-protractor",
  ],
})
