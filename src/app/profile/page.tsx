
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AtSign, Briefcase, Info, Target, User, UserCheck } from "lucide-react";

export default function ProfilePage() {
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
            <h2 className="text-2xl font-bold font-headline">Web User</h2>
            <p className="text-muted-foreground">web@gmail.com</p>
          </div>
        </div>

        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
              <CardDescription>
                This is the information associated with your account.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <ProfileDetailItem
                icon={<AtSign className="size-5 text-primary" />}
                label="Email"
                value="web@gmail.com"
              />
              <ProfileDetailItem
                icon={<UserCheck className="size-5 text-primary" />}
                label="Status"
                value="Active"
              />
              <ProfileDetailItem
                icon={<Briefcase className="size-5 text-primary" />}
                label="Role"
                value="Student"
              />
              <ProfileDetailItem
                icon={<Target className="size-5 text-primary" />}
                label="Purpose"
                value="To find scholarships, prepare for job interviews, and get help with official documents."
              />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

function ProfileDetailItem({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0">{icon}</div>
      <div className="flex-1">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  )
}
