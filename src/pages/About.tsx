import { MapPin, Briefcase, Mail, User } from "lucide-react";

export default function About() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-foreground">About</h1>
        <p className="text-sm text-muted-foreground mt-1">Project and company details</p>
      </div>

      <div className="glass-card p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Autoverse Intelligence</h2>
        <p className="text-sm text-muted-foreground">
          Autoverse Intelligence is a smart home solutions company based in Ahmedabad, India. This
          dashboard is a demonstration of a compact, user-friendly control panel for residential
          smart homes—integrating lighting, HVAC, security, energy monitoring, and automation
          features. The project showcases animated device icons, scheduling, and safety systems
          built with React, TypeScript, Tailwind CSS and Framer Motion.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-primary/10 text-primary">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Company</p>
              <p className="text-sm font-medium">Autoverse Intelligence</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-primary/10 text-primary">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="text-sm font-medium">Ahmedabad, Gujarat</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-primary/10 text-primary">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Contact</p>
              <p className="text-sm font-medium">het@autoverse.ai</p>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-border">
          <p className="text-xs text-muted-foreground">Project Lead</p>
          <div className="flex items-center gap-3 mt-2">
            <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary font-semibold">H</div>
            <div>
              <p className="text-sm font-medium">HET</p>
              <p className="text-xs text-muted-foreground">Platform Admin & IoT Integration</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
