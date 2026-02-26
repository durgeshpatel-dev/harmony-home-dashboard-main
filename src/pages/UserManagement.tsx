import { Users, Shield, Clock } from "lucide-react";

const users = [
  { name: "HET DHARSANDIYA", email: "het@autoverse.ai", role: "Admin", lastLogin: "Just now", active: true },
  { name: "MOHIT FAFOLAWALA", email: "mohit@autoverse.ai", role: "Admin", lastLogin: "2 hrs ago", active: true },
  { name: "HARSH", email: "harsh@autoverse.ai", role: "Admin", lastLogin: "1 day ago", active: false },
  { name: "HARDIK", email: "hardik@autoverse.ai", role: "Admin", lastLogin: "3 days ago", active: true },
];

const roleBadge: Record<string, string> = {
  Admin: "bg-primary/15 text-primary border-primary/20",
  "Family Member": "bg-accent/15 text-accent border-accent/20",
  Guest: "bg-secondary text-muted-foreground border-border",
};

export default function UserManagement() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-foreground">User Management</h1>
        <p className="text-sm text-muted-foreground mt-1">Role-based access control</p>
      </div>

      <div className="space-y-3">
        {users.map(user => (
          <div key={user.email} className="glass-card p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary font-semibold text-sm">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-foreground">{user.name}</p>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${roleBadge[user.role]}`}>
                  {user.role}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              {user.lastLogin}
            </div>
            <div className={`w-2 h-2 rounded-full ${user.active ? "bg-success" : "bg-muted-foreground"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
