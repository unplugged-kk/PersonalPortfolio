import { AlertTriangle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full term-panel">
        <p className="text-xs text-muted-foreground mb-2">
          <span className="text-accent">$</span> stat $location
        </p>
        <div className="flex items-start gap-3 mb-4">
          <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
          <div>
            <p className="text-[0.7rem] text-destructive uppercase tracking-wider">
              error 404
            </p>
            <h1 className="text-xl font-bold text-foreground">page not found</h1>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          That route isn't on the manifest — maybe it was renamed, moved, or never
          existed.
        </p>
        <a href="/" className="term-btn term-btn-primary term-focus">
          <ArrowLeft className="h-3.5 w-3.5" /> cd ~
        </a>
      </div>
    </main>
  );
}
