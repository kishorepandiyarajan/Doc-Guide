
'use client';

import { useState } from "react";
import { format } from "date-fns";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AtSign, Briefcase, Target, User, UserCheck, Edit, Save, Cake, MapPin, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState("Web User");
  const [dob, setDob] = useState<Date | undefined>(new Date("2000-01-01"));
  const [location, setLocation] = useState("San Francisco, CA");
  const [role, setRole] = useState("Student");
  const [purpose, setPurpose] = useState("To find scholarships, prepare for job interviews, and get help with official documents.");
  const { toast } = useToast();

  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your changes have been saved successfully.",
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl font-bold">User Profile</h1>
        <p className="text-lg text-muted-foreground">
          View and manage your account details.
        </p>
      </header>
      <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 flex flex-col items-center gap-4">
          <Avatar className="size-32">
            <AvatarFallback>
                <User className="size-16" />
            </AvatarFallback>
          </Avatar>
          <div className="text-center">
            {isEditing ? (
              <Input 
                className="text-2xl font-bold font-headline text-center"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            ) : (
              <h2 className="text-2xl font-bold font-headline">{fullName}</h2>
            )}
            <p className="text-muted-foreground">web@gmail.com</p>
          </div>
        </div>

        <div className="md:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Account Details</CardTitle>
                <CardDescription>
                  {isEditing ? "Edit your information below." : "This is the information associated with your account."}
                </CardDescription>
              </div>
              {isEditing ? (
                <Button onClick={handleSave}>
                  <Save className="mr-2 size-4" /> Save Changes
                </Button>
              ) : (
                <Button variant="outline" onClick={() => setIsEditing(true)}>
                  <Edit className="mr-2 size-4" /> Edit Profile
                </Button>
              )}
            </CardHeader>
            <CardContent className="space-y-6">
              <ProfileDetailItem
                icon={<AtSign className="size-5 text-primary" />}
                label="Email"
                value="web@gmail.com"
                isEditing={false}
              />
              <ProfileDetailItem
                icon={<UserCheck className="size-5 text-primary" />}
                label="Status"
                value="Active"
                isEditing={false}
              />
               <div className="flex items-start gap-4">
                <div className="flex-shrink-0"><Cake className="size-5 text-primary" /></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">Date of Birth</p>
                  {isEditing ? (
                     <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !dob && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dob ? format(dob, "PPP") : <span>Pick a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            captionLayout="dropdown-buttons"
                            fromYear={1950}
                            toYear={2025}
                            selected={dob}
                            onSelect={setDob}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                  ) : (
                    <p className="font-semibold">{dob ? format(dob, "PPP") : 'Not set'}</p>
                  )}
                </div>
              </div>
               <ProfileDetailItem
                icon={<MapPin className="size-5 text-primary" />}
                label="Location"
                value={location}
                isEditing={isEditing}
                onChange={setLocation}
              />
              <div className="flex items-start gap-4">
                 <div className="flex-shrink-0"><Briefcase className="size-5 text-primary" /></div>
                 <div className="flex-1 space-y-2">
                   <Label className="text-sm font-medium text-muted-foreground">Role</Label>
                    {isEditing ? (
                      <Select value={role} onValueChange={setRole}>
                        <SelectTrigger className="w-full md:w-[250px]">
                          <SelectValue placeholder="Select a role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Student">Student</SelectItem>
                          <SelectItem value="Job Seeker">Job Seeker</SelectItem>
                          <SelectItem value="Employee">Employee</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <p className="font-semibold">{role}</p>
                    )}
                 </div>
              </div>
               <div className="flex items-start gap-4">
                 <div className="flex-shrink-0"><Target className="size-5 text-primary" /></div>
                 <div className="flex-1 space-y-2">
                    <Label className="text-sm font-medium text-muted-foreground">Purpose</Label>
                    {isEditing ? (
                      <Select value={purpose} onValueChange={setPurpose}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select a purpose" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Documents availing process">Documents availing process</SelectItem>
                          <SelectItem value="Searching scholarships">Searching scholarships</SelectItem>
                          <SelectItem value="Preparing to crack jobs">Preparing to crack jobs</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <p className="font-semibold">{purpose}</p>
                    )}
                 </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

function ProfileDetailItem({ icon, label, value, isEditing, onChange }: { icon: React.ReactNode, label: string, value: string, isEditing: boolean, onChange?: (value: string) => void }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0">{icon}</div>
      <div className="flex-1">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        {isEditing && onChange ? (
          <Input 
            value={value} 
            onChange={(e) => onChange(e.target.value)}
            className="font-semibold"
          />
        ) : (
          <p className="font-semibold">{value}</p>
        )}
      </div>
    </div>
  );
}
