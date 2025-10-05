import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import projects from "@/data/projects.json";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    return {};
  }

  return {
    title: `${project.title} - Carl Rudling`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [project.coverImage],
    },
  };
}

export default function ProjectPage({ params }: PageProps) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Back Button */}
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Portfolio
          </Button>
        </Link>

        {/* Hero Section */}
        <div className="mb-12 fade-in">
          <div className="mb-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
              <span className="flex items-center gap-2">
                <strong>Role:</strong> {project.role}
              </span>
              <span className="flex items-center gap-2">
                <strong>Year:</strong> {project.year}
              </span>
            </div>
            <p className="text-lg text-gray-600 mb-6">{project.summary}</p>
            <div className="flex flex-wrap gap-3">
              {project.links.live && (
                <Button asChild>
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </a>
                </Button>
              )}
              {project.links.repo && (
                <Button variant="outline" asChild>
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Source Code
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Cover Image */}
          <div className="aspect-video overflow-hidden rounded-xl border border-gray-200 shadow-lg bg-gray-100">
            <Image
              src={project.coverImage}
              alt={project.title}
              width={1200}
              height={675}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </div>

        {/* Tech Stack */}
        <Card className="p-6 mb-12 bg-white/50 backdrop-blur-sm border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Problem, Approach, Outcome */}
        <div className="space-y-12 mb-12">
          <div className="fade-in">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              The Problem
            </h2>
            <p className="text-gray-600 leading-relaxed">{project.problem}</p>
          </div>

          <div className="fade-in">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              The Approach
            </h2>
            <p className="text-gray-600 leading-relaxed">{project.approach}</p>
          </div>

          <div className="fade-in">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              The Outcome
            </h2>
            <p className="text-gray-600 leading-relaxed">{project.outcome}</p>
          </div>
        </div>

        {/* Screenshots Gallery */}
        {project.screenshots && project.screenshots.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Screenshots
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {project.screenshots.map((screenshot, index) => (
                <Card
                  key={index}
                  className="overflow-hidden border-gray-200 bg-white/50 backdrop-blur-sm"
                >
                  <div className="aspect-video bg-gray-100">
                    <Image
                      src={screenshot.src}
                      alt={screenshot.caption}
                      width={600}
                      height={338}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-gray-600">
                      {screenshot.caption}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Key Learnings */}
        {project.learnings && project.learnings.length > 0 && (
          <Card className="p-6 mb-12 bg-white/50 backdrop-blur-sm border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Key Learnings
            </h2>
            <ul className="space-y-3">
              {project.learnings.map((learning, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold flex-shrink-0">
                    •
                  </span>
                  <span className="text-gray-600">{learning}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Back Button */}
        <div className="text-center">
          <Link href="/">
            <Button variant="outline" size="lg">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to All Projects
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
