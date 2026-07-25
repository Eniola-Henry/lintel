import { Finding } from "@/types/lintel";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";


interface FindingCardProps {
  finding: Finding;
}


export default function FindingCard({
  finding,
}: FindingCardProps) {


  const severityVariant = {
    Critical: "destructive",
    High: "destructive",
    Medium: "secondary",
    Low: "outline",
  } as const;


  return (

    <Card className="border">

      <CardHeader>

        <div className="flex justify-between">

          <div>
            <CardTitle>
              {finding.title}
            </CardTitle>

            <p className="text-sm text-muted-foreground mt-1">
              {finding.category}
            </p>
          </div>


          <Badge variant={severityVariant[finding.severity]}>
            {finding.severity}
          </Badge>

        </div>

      </CardHeader>



      <CardContent>

        <div className="space-y-3">


          <div>
            <h3 className="font-semibold">
              Impact
            </h3>

            <p className="text-sm">
              {finding.impact}
            </p>
          </div>



        <details className="border rounded-lg p-3">

  <summary className="cursor-pointer font-medium">
    View Evidence
  </summary>

  <p className="text-sm mt-3">
    {finding.evidence}
  </p>

</details>

          <div>

            <h3 className="font-semibold">
              Recommendation
            </h3>

            <p className="text-sm">
              {finding.recommendation}
            </p>

          </div>



          <div className="text-sm">

            AI Confidence:
            {" "}
            <span className="font-bold">
              {Math.round(finding.confidence * 100)}%
            </span>

          </div>


        </div>

      </CardContent>

    </Card>

  );
}