

'use client';

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookUser, Car, FileText, Globe, UserSquare, Vote, HeartHandshake, Award, ExternalLink, CreditCard, IndianRupee, Users, Fingerprint, RectangleVertical, BookMarked } from "lucide-react"
import { Button } from "@/components/ui/button";
import Link from "next/link";

const documentsData = [
  {
    id: "birth-certificate",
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
    applyLink: "https://www.cdc.gov/nchs/w2w/index.htm",
  },
  {
    id: "passport",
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
    applyLink: "https://travel.state.gov/content/travel/en/passports/how-apply.html",
  },
  {
    id: "drivers-license",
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
    applyLink: "https://www.usa.gov/driver-license",
  },
  {
    id: "social-security-card",
    title: "Social Security Card (Replacement)",
    icon: <BookUser className="size-5 text-primary" />,
    steps: [
      "Complete an Application for a Social Security Card (Form SS-5).",
      "Provide evidence of your identity (e.g., U.S. driver's license).",
      "Provide evidence of your U.S. citizenship (if not already in SSA records).",
      "Submit the completed application and documents to your local SSA office.",
    ],
    applyLink: "https://www.ssa.gov/ssnumber/",
  },
  {
    id: "state-id",
    title: "State ID Card",
    icon: <UserSquare className="size-5 text-primary" />,
    steps: [
      "Visit your state's Department of Motor Vehicles (DMV) website.",
      "Gather required documents (proof of identity, residency, Social Security number).",
      "Complete the application form for an ID card.",
      "Visit a DMV office in person.",
      "Have your photo taken.",
      "Pay the application fee.",
    ],
    applyLink: "https://www.usa.gov/state-id-card",
  },
  {
    id: "voter-registration",
    title: "Voter Registration Card",
    icon: <Vote className="size-5 text-primary" />,
    steps: [
      "Check your eligibility to vote.",
      "Find your state's voter registration application (available online at vote.gov).",
      "Complete the National Mail Voter Registration Form.",
      "Submit the form to your state or local election office.",
      "Wait for your voter registration card to arrive by mail.",
    ],
    applyLink: "https://vote.gov/",
  },
  {
    id: "marriage-certificate",
    title: "Marriage Certificate",
    icon: <HeartHandshake className="size-5 text-primary" />,
    steps: [
      "Identify the vital records office in the county or state where the marriage license was issued.",
      "Complete the request form for a certified copy.",
      "Provide information about the couple (full names, date of marriage).",
      "Pay the required fee.",
      "Submit the application via mail, online, or in-person.",
    ],
    applyLink: "https://www.cdc.gov/nchs/w2w/index.htm",
  },
  {
    id: "professional-license",
    title: "Professional License",
    icon: <Award className="size-5 text-primary" />,
    steps: [
      "Identify the specific licensing board for your profession in your state.",
      "Verify you meet all educational and experience requirements.",
      "Complete the license application form provided by the board.",
      "Submit transcripts, references, and other required documentation.",
      "Register for and pass any required examinations.",
      "Pay all application and examination fees.",
    ],
    applyLink: "https://www.usa.gov/occupational-licenses",
  },
  {
    id: "pan-card",
    title: "PAN Card",
    icon: <CreditCard className="size-5 text-primary" />,
    steps: [
      "Visit the official income tax portal.",
      "Fill out Form 49A for Indian citizens.",
      "Upload scanned copies of your photograph, signature, and proof of identity/address.",
      "Pay the processing fee online.",
      "Submit the form and save the acknowledgement number.",
    ],
    applyLink: "https://www.incometax.gov.in/iec/foportal/pan-services",
  },
  {
    id: "income-certificate",
    title: "Income Certificate",
    icon: <IndianRupee className="size-5 text-primary" />,
    steps: [
      "Visit your state's e-District or revenue department portal.",
      "Find the application for income certificate.",
      "Fill in your personal details, income sources, and family information.",
      "Upload required documents like address proof, ID proof, and income proof (salary slip, IT return).",
      "Pay the nominal fee and submit the application.",
    ],
    applyLink: "https://services.india.gov.in/",
  },
  {
    id: "community-certificate",
    title: "Community Certificate",
    icon: <Users className="size-5 text-primary" />,
    steps: [
      "Access your state's e-District or relevant government portal.",
      "Locate the application for Community/Caste Certificate.",
      "Complete the form with your family and caste details.",
      "Upload supporting documents like address proof, father's caste certificate, and a self-declaration.",
      "Submit the application and track its status online.",
    ],
    applyLink: "https://services.india.gov.in/",
  },
  {
    id: "aadhar-card",
    title: "Aadhar Card",
    icon: <Fingerprint className="size-5 text-primary" />,
    steps: [
      "Book an appointment at a nearby Aadhar enrollment center.",
      "Fill out the enrollment form.",
      "Provide proof of identity and address documents.",
      "Get your photograph, fingerprints, and iris scan taken at the center.",
      "Collect the acknowledgement slip with your enrollment ID to track status.",
    ],
    applyLink: "https://uidai.gov.in/",
  },
  {
    id: "smart-card",
    title: "Smart Card (Ration)",
    icon: <RectangleVertical className="size-5 text-primary" />,
    steps: [
      "Visit the food, civil supplies, and consumer affairs department website of your state.",
      "Find the application for a new ration card.",
      "Fill in the head of the family's details and add other members.",
      "Upload required documents like identity proof, address proof, and a photograph.",
      "Submit the application and await verification.",
    ],
    applyLink: "https://nfsa.gov.in/portal/State_UT_NFSA_Portals",
  },
  {
    id: "10th-marksheet",
    title: "10th Mark Sheet (Duplicate)",
    icon: <BookMarked className="size-5 text-primary" />,
    steps: [
      "Contact your school or the respective education board (e.g., CBSE, State Board).",
      "Fill out the application form for a duplicate mark sheet.",
      "Provide your roll number, year of examination, and other details.",
      "Pay the required fee through the specified method.",
      "Submit the form and required documents to the board's office.",
    ],
    applyLink: "https://www.cbse.gov.in/cbsenew/cbse.html",
  },
  {
    id: "12th-marksheet",
    title: "12th Mark Sheet (Duplicate)",
    icon: <BookMarked className="size-5 text-primary" />,
    steps: [
      "Follow the same procedure as the 10th Mark Sheet, but specify it's for the 12th grade.",
      "Fill out the specific form for the senior secondary examination.",
      "Provide the correct roll number and year for your 12th-grade exams.",
      "Pay the fee and submit the application to your education board.",
    ],
    applyLink: "https://www.cbse.gov.in/cbsenew/cbse.html",
  },
];

type CheckedState = {
  [key: string]: { [key: number]: boolean };
};

export default function DocumentsPage() {
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const [checkedState, setCheckedState] = useState<CheckedState>({});

  const handleDocSelectionChange = (docId: string, checked: boolean) => {
    setSelectedDocs(prev => 
      checked ? [...prev, docId] : prev.filter(id => id !== docId)
    );
  };

  const handleStepCheckboxChange = (docId: string, stepIndex: number, checked: boolean) => {
    setCheckedState(prev => ({
      ...prev,
      [docId]: {
        ...(prev[docId] || {}),
        [stepIndex]: checked,
      },
    }));
  };

  const getProgress = (docId: string, totalSteps: number) => {
    if (totalSteps === 0) return 0;
    const checkedSteps = Object.values(checkedState[docId] || {}).filter(Boolean).length;
    return (checkedSteps / totalSteps) * 100;
  };
  
  const getSelectedDocumentsData = () => {
    return documentsData.filter(doc => selectedDocs.includes(doc.id)).sort((a,b) => selectedDocs.indexOf(a.id) - selectedDocs.indexOf(b.id));
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl font-bold">Document Acquisition Guide</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          By addressing common challenges like unclear application procedures and delayed approvals, this module aims to provide users with a guided process to obtain necessary personal certificates. This includes step-by-step instructions, document checklists, and automated progress tracking to ensure users complete their applications successfully.
        </p>
      </header>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Select Your Documents</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {documentsData.map((doc) => (
            <div key={doc.id} className="flex items-center space-x-3 p-4 border rounded-lg">
              <Checkbox
                id={doc.id}
                onCheckedChange={(checked) => handleDocSelectionChange(doc.id, !!checked)}
                checked={selectedDocs.includes(doc.id)}
              />
              <label
                htmlFor={doc.id}
                className="flex items-center gap-3 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {doc.icon}
                <span className="font-headline text-base">{doc.title}</span>
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {selectedDocs.length > 0 && (
        <div>
          <h2 className="font-headline text-3xl font-bold mb-4">Application Procedures</h2>
           <Card>
            <CardContent className="p-0">
              <Accordion type="multiple" className="w-full" defaultValue={selectedDocs}>
                {getSelectedDocumentsData().map((doc) => (
                  <AccordionItem value={doc.id} key={doc.id}>
                    <AccordionTrigger className="px-6 text-lg hover:no-underline">
                      <div className="flex items-center gap-3">
                        {doc.icon}
                        <span className="font-headline">{doc.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6">
                      <div className="flex flex-col gap-4 pt-2">
                        <div className="flex flex-col gap-2">
                          <p className="text-muted-foreground">
                            Follow this checklist to complete your application. Your progress is tracked automatically.
                          </p>
                          <Progress value={getProgress(doc.id, doc.steps.length)} className="h-2" />
                        </div>
                        <div className="flex flex-col gap-3 pt-2">
                          {doc.steps.map((step, index) => (
                            <div key={index} className="flex items-center space-x-3">
                              <Checkbox 
                                id={`${doc.id}-step-${index}`} 
                                onCheckedChange={(checked) => handleStepCheckboxChange(doc.id, index, !!checked)}
                                checked={checkedState[doc.id]?.[index] || false}
                              />
                              <label
                                htmlFor={`${doc.id}-step-${index}`}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                              >
                                {step}
                              </label>
                            </div>
                          ))}
                        </div>
                        <div className="pt-4">
                          <Button asChild>
                            <Link href={doc.applyLink} target="_blank" rel="noopener noreferrer">
                               Apply Now <ExternalLink className="ml-2 size-4" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

    