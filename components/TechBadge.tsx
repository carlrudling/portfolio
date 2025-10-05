import { Badge } from "@/components/ui/badge";

interface TechBadgeProps {
  name: string;
  icon?: React.ReactNode;
}

export function TechBadge({ name, icon }: TechBadgeProps) {
  return (
    <Badge
      variant="outline"
      className="px-4 py-2 text-sm font-medium border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition-colors"
    >
      {icon && <span className="mr-2">{icon}</span>}
      {name}
    </Badge>
  );
}
