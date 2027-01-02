import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  icon: "shuttlecock",
  relatedTools: [
    "online-scoreboard",
    "tournament-bracket-scheduler",
    "table-tennis-scoreboard",
    "volleyball-scoreboard",
  ],
  tags: [
    "badminton scoreboard",
    "badminton score keeper",
    "badminton scoring",
    "15 points",
    "21 points",
    "rally scoring",
    "service court",
    "singles",
    "doubles",
  ],
})
