import { ThemeToggle } from "@/components/common/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center p-4 bg-background text-foreground transition-colors duration-300">
      {/* Top bar with Theme Toggle */}
      <div className="absolute top-6 right-6 flex items-center gap-2">
        <ThemeToggle />
      </div>

      {/* Main Container */}
      <main className="w-full max-w-md flex flex-col gap-6">
        <div className="text-center sm:text-left space-y-2">
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Game-Based Hiring Assessment
          </h1>
          <p className="text-sm text-muted-foreground">
            A secure portal to evaluate candidate aptitude and technical skills.
          </p>
        </div>

        {/* Shadcn Card Component */}
        <Card className="border border-border/40 shadow-xl bg-card/60 backdrop-blur-md transition-all duration-300 hover:shadow-indigo-500/10">
          <CardHeader>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 dark:text-indigo-400">
                Aptitude Test
              </span>
              <span className="text-xs text-muted-foreground">15 mins</span>
            </div>
            <CardTitle className="mt-2 text-xl font-semibold">
              Cognitive Aptitude Challenge
            </CardTitle>
            <CardDescription>
              Test your logical reasoning and spatial problem-solving skills.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground leading-relaxed">
              This assessment uses interactive mini-games to understand your problem solving speed and cognitive patterns.
            </p>
            <div className="flex flex-col gap-2 rounded-lg bg-muted/40 p-3 text-xs border border-border/30">
              <div className="flex justify-between">
                <span className="font-medium text-muted-foreground">Attempts Allowed:</span>
                <span className="font-semibold">1</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-muted-foreground">Passing Score:</span>
                <span className="font-semibold text-emerald-500">80%</span>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-2 border-t pt-4">
            <Button variant="outline" size="sm">
              View Syllabus
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium shadow-md shadow-indigo-500/20">
              Start Assessment
            </Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
