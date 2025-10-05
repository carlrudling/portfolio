import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  slug: string;
  title: string;
  summary: string;
  coverImage: string;
  tech: string[];
}

export function ProjectCard({
  slug,
  title,
  summary,
  coverImage,
  tech,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`}>
      <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl border-gray-200 bg-white/50 backdrop-blur-sm hover:-translate-y-1">
        <div className="aspect-video overflow-hidden bg-gray-100">
          <Image
            src={coverImage}
            alt={title}
            width={600}
            height={338}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              {title}
            </h3>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
          </div>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">{summary}</p>
          <div className="flex flex-wrap gap-2">
            {tech.slice(0, 3).map((item) => (
              <Badge key={item} variant="secondary" className="text-xs">
                {item}
              </Badge>
            ))}
            {tech.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{tech.length - 3}
              </Badge>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
