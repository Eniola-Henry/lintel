import FindingCard from "@/components/finding-card";
import InputPanel from "@/components/input-panel";
import { mockReport } from "@/lib/mock-data";


export default function Home() {

  return (

    <main className="min-h-screen bg-background p-8">


      <header className="mb-8 flex justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold">
            Lintel
          </h1>

          <p className="text-muted-foreground">
            AI Design Review Workspace
          </p>

        </div>


        <div className="text-right">

          <p className="text-sm">
            Review Score
          </p>

          <p className="text-3xl font-bold">
            {mockReport.overallScore}/100
          </p>

        </div>


      </header>



      <section className="grid lg:grid-cols-3 gap-6">


        <div>

          <InputPanel />

        </div>



        <div className="lg:col-span-2 space-y-5">


          <h2 className="text-2xl font-bold">
            Engineering Findings
          </h2>



          {mockReport.findings.map((finding)=>(

            <FindingCard
              key={finding.id}
              finding={finding}
            />

          ))}


        </div>


      </section>


    </main>

  );
}