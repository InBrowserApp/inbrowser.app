import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "cake-slice",
  tags: [
    "cake serving calculator",
    "cake cutting guide",
    "cake portions",
    "wedding cake servings",
    "sheet cake",
    "round cake",
    "party slices",
  ],
  relatedTools: [
    "cake-pan-converter",
    "recipe-scaler",
    "pizza-party-calculator",
    "recipe-cost-calculator",
  ],
})
