import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <Card className="w-full max-w-md border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl">
        <CardContent className="pt-6">
          <div className="mb-4 flex items-center gap-3">
            <AlertCircle className="h-8 w-8 text-rose-400" />
            <h1 className="text-2xl font-bold">404 Page Not Found</h1>
          </div>
          <p className="text-sm leading-6 text-zinc-300">
            The page you're looking for doesn't exist. Return home to explore the portfolio.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
