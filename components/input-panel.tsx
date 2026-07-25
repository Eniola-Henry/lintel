import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function InputPanel() {
  return (
    <Card className="h-full">

      <CardHeader>
        <CardTitle>
          Project Requirements
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">

        <div>
          <p className="font-medium mb-2">
            Project Goal
          </p>

          <Textarea
            placeholder="Describe what you are building..."
            className="min-h-32"
          />
        </div>


        <div>
          <p className="font-medium mb-2">
            Components / Parts
          </p>

          <Textarea
            placeholder="List motors, batteries, sensors..."
            className="min-h-40"
          />
        </div>


      </CardContent>

    </Card>
  );
}