import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookUser, Car, FileText, Globe } from "lucide-react"

const documents = [
  {
    value: "birth-certificate",
    title: "Birth Certificate",
    icon: <FileText className="size-5 text-primary" />,
    steps: [
      "Identify the vital records office in your state of birth.",
      "Complete the application form (online or paper).",
      "Provide valid photo identification (e.g., driver's license).",
      "Pay the required fee.",
      "Submit your application by mail, online, or in person.",
      "Wait for processing and delivery.",
    ],
  },
  {
    value: "passport",
    title: "Passport",
    icon: <Globe className="size-5 text-primary" />,
    steps: [
      "Complete Form DS-11 online or by hand.",
      "Provide evidence of U.S. citizenship (e.g., birth certificate).",
      "Present a valid photo ID.",
      "Provide a recent color photograph meeting requirements.",
      "Calculate and pay fees.",
      "Submit your application package at a passport acceptance facility.",
    ],
  },
  {
    value: "drivers-license",
    title: "Driver's License",
    icon: <Car className="size-5 text-primary" />,
    steps: [
      "Study your state's driver's manual.",
      "Gather required documents (proof of identity, residency, etc.).",
      "Complete the license application form.",
      "Pass the vision screening test.",
      "Pass the written knowledge test.",
      "Schedule and pass the road test.",
      "Pay the licensing fees.",
    ],
  },
  {
    value: "social-security-card",
    title: "Social Security Card (Replacement)",
    icon: <BookUser className="size-5 text-primary" />,
    steps: [
      "Complete an Application for a Social Security Card (Form SS-5).",
      "Provide evidence of your identity (e.g., U.S. driver's license).",
      "Provide evidence of your U.S. citizenship (if not already in SSA records).",
      "Submit the completed application and documents to your local SSA office.",
    ],
  },
]

export default function DocumentsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl font-bold">Document Acquisition Guide</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Follow these step-by-step guides to obtain essential personal certificates.
        </p>
      </header>
      <Card>
        <CardContent className="p-0">
          <Accordion type="single" collapsible className="w-full">
            {documents.map((doc) => (
              <AccordionItem value={doc.value} key={doc.value}>
                <AccordionTrigger className="px-6 text-lg hover:no-underline">
                  <div className="flex items-center gap-3">
                    {doc.icon}
                    <span className="font-headline">{doc.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6">
                  <div className="flex flex-col gap-4 pt-2">
                    <p className="text-muted-foreground">
                      Follow this checklist to complete your application. Mark each step as you complete it.
                    </p>
                    <div className="flex flex-col gap-3">
                      {doc.steps.map((step, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <Checkbox id={`${doc.value}-step-${index}`} />
                          <label
                            htmlFor={`${doc.value}-step-${index}`}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            {step}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  )
}
