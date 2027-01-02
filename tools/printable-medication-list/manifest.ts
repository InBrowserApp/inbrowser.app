import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "pill",
  tags: [
    "printable medication list",
    "medicine list template",
    "current medications",
    "medication form",
    "doctor visit",
    "caregiver",
    "PDF",
  ],
  relatedTools: [
    "printable-medication-tracker",
    "printable-blood-pressure-log",
    "emergency-contact-card-maker",
  ],
})
