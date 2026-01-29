import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Clock, MapPin } from "lucide-react";

const grievances = [
  {
    id: "GRV-2024-1234",
    title: "Solar pump not functioning",
    location: "Ranchi, Block A",
    status: "pending",
    priority: "high",
    time: "2 hours ago",
    channel: "WhatsApp",
  },
  {
    id: "GRV-2024-1235",
    title: "Low water output",
    location: "Hazaribagh, Block C",
    status: "in-progress",
    priority: "medium",
    time: "4 hours ago",
    channel: "IVR",
  },
  {
    id: "GRV-2024-1236",
    title: "Controller display issue",
    location: "Dhanbad, Block B",
    status: "resolved",
    priority: "low",
    time: "1 day ago",
    channel: "Web Portal",
  },
  {
    id: "GRV-2024-1237",
    title: "Inverter overheating",
    location: "Bokaro, Block D",
    status: "pending",
    priority: "high",
    time: "3 hours ago",
    channel: "Mobile App",
  },
];

const statusColors = {
  pending: "bg-warning/10 text-warning border-warning/30",
  "in-progress": "bg-info/10 text-info border-info/30",
  resolved: "bg-success/10 text-success border-success/30",
};

const priorityColors = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-warning/10 text-warning",
  low: "bg-muted text-muted-foreground",
};

export function RecentGrievances() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            Recent Grievances
          </CardTitle>
          <Badge variant="outline" className="bg-secondary">
            {grievances.filter((g) => g.status === "pending").length} Pending
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {grievances.map((grievance) => (
          <div
            key={grievance.id}
            className="flex items-start gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer group"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono text-muted-foreground">
                  {grievance.id}
                </span>
                <Badge className={priorityColors[grievance.priority as keyof typeof priorityColors]} variant="secondary">
                  {grievance.priority}
                </Badge>
              </div>
              <h4 className="font-medium truncate group-hover:text-primary transition-colors">
                {grievance.title}
              </h4>
              <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {grievance.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {grievance.time}
                </span>
              </div>
            </div>
            <Badge
              variant="outline"
              className={statusColors[grievance.status as keyof typeof statusColors]}
            >
              {grievance.status}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
