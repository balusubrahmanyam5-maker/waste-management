import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Award, Star, Shield } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Separator } from "@/components/ui/separator";

export default function ProfilePage() {
  const avatar = PlaceHolderImages.find((img) => img.id === 'avatar-2');
  const achievements = [
    { icon: <Award className="h-6 w-6 text-yellow-500" />, title: "First Report", description: "Submitted your first waste report." },
    { icon: <Star className="h-6 w-6 text-blue-500" />, title: "Recycling Pro", description: "Reported 10+ recyclable items." },
    { icon: <Shield className="h-6 w-6 text-green-500" />, title: "Community Hero", description: "Reached 1,000 points." },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-6">
        <Avatar className="h-24 w-24 border-4 border-primary">
          <AvatarImage src={avatar?.imageUrl} data-ai-hint="woman portrait" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold font-headline">Jane Doe</h1>
          <p className="text-lg text-muted-foreground">Bronze Recycler</p>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>My Progress</CardTitle>
          <CardDescription>Your journey to becoming a top Eco Vision contributor.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between font-medium">
              <span>Reward Points</span>
              <span className="text-primary">1,420 / 2,000</span>
            </div>
            <Progress value={71} className="h-3" />
            <p className="text-sm text-muted-foreground">You are 580 points away from the Gold Recycler milestone!</p>
          </div>
          <Separator />
          <div className="grid grid-cols-1 gap-4 text-center sm:grid-cols-3">
            <div>
              <p className="text-2xl font-bold">28</p>
              <p className="text-sm text-muted-foreground">Total Reports</p>
            </div>
            <div>
              <p className="text-2xl font-bold">1,420</p>
              <p className="text-sm text-muted-foreground">Total Points</p>
            </div>
            <div>
              <p className="text-2xl font-bold">#1,204</p>
              <p className="text-sm text-muted-foreground">City Rank</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Achievements</CardTitle>
          <CardDescription>Milestones you've unlocked on your journey.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {achievements.map((ach, index) => (
              <div key={index} className="flex items-center gap-4 rounded-md border p-4">
                {ach.icon}
                <div>
                  <p className="font-semibold">{ach.title}</p>
                  <p className="text-sm text-muted-foreground">{ach.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
