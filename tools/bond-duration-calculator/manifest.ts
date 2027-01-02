import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "landmark",
  relatedGroups: ["interest-calculations"],
  tags: [
    "bond duration calculator",
    "modified duration",
    "Macaulay duration",
    "bond price calculator",
    "yield change",
    "basis points",
    "interest rate risk",
  ],
  relatedTools: [
    "bond-yield-calculator",
    "npv-calculator",
    "irr-calculator",
    "apy-calculator",
  ],
})
