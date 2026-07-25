import { ReviewReport } from "@/types/lintel";

export const mockReport: ReviewReport = {
  projectGoal:
    "Build a wildfire suppression robot for FIRST Global Challenge",

  overallScore: 82,

  summary:
    "The design works but contains possible electrical and mechanical risks.",

  findings: [
    {
      id: "1",
      title: "Battery and Motor Current Risk",
      severity: "High",
      category: "Electrical",

      impact:
        "Robot may lose power during peak operation.",

      evidence:
        "Motor current demand may exceed battery output capacity.",

      recommendation:
        "Review motor configuration and battery specifications.",

      confidence: 0.87,
    },
  ],
};