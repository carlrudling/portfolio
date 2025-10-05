import { Mail, Linkedin, Github, Phone } from "lucide-react";
import Image from "next/image";
import Header from "@/components/Header";
import { ProjectCard } from "@/components/ProjectCard";
import { TechBadge } from "@/components/TechBadge";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Get projects from JSON
import projects from "@/data/projects.json";

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);
  const moreProjects = projects.filter((p) => !p.featured);

  const techStack = [
    "Next.js",
    "React Native",
    "SwiftUI",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "MongoDB",
    "Firebase",
    "Supabase",
    "Socket.io",
    "Cloudflare",
    "Stripe",
    "Github",
    "Appstore Connect & Testflight",
    "Docker",
    "Figma",
    "Adobe XD",
    "Adobe Illustrator",
    "CapCut",
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* About Section */}
      <section id="about" className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="flex flex-col md:flex-row items-center gap-12 fade-in">
            <div className="relative group">
              <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-blue-100 shadow-2xl transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/portrait.png"
                  alt="Portrait"
                  width={192}
                  height={192}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Hi, I'm <span>Carl Rudling</span>
              </h1>
              <p className="text-lg text-gray-600 mb-6 max-w-2xl">
                I’m a creative, driven and curious person who loves to create
                fullstack tech products based on problems I have, someone else
                have or just an idea concept I think is cool. What you're
                looking at is one of my biggest passions (along with skiing,
                surfing and climbing). That being said, more will come!
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <a href="mailto:carl@rudling.eu">
                  <Badge
                    variant="outline"
                    className="px-4 py-2 text-sm font-medium border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Email Me
                  </Badge>
                </a>
                <a
                  href="https://linkedin.com/in/carlrudling"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Badge
                    variant="outline"
                    className="px-4 py-2 text-sm font-medium border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer"
                  >
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn
                  </Badge>
                </a>
              </div>
              <p className="text-gray-600 mt-4 text-sm">
                Always open to collaborate!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="featured" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A selection of my recent work showcasing diverse skills and
              problem-solving approaches. See more of my work further down.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech" className="py-20 px-4 bg-white/40 backdrop-blur-sm">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tech Stack
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              I work with a diverse range of technologies spanning full-stack
              development, mobile apps, databases, and UI/UX design tools.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {techStack.map((tech) => (
              <TechBadge key={tech} name={tech} />
            ))}
          </div>
        </div>
      </section>

      {/* More Projects Section */}
      <section id="more" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              More Projects
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Additional work demonstrating various technologies and approaches
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {moreProjects.map((project) => (
              <ProjectCard key={project.slug} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="contact" className="py-16 px-4 border-t border-gray-200">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Let's Connect
            </h2>
            <p className="text-gray-600">
              I'm always open to discussing new projects, creative ideas, or
              opportunities.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+1234567890">
              <Badge
                variant="outline"
                className="px-4 py-2 text-sm font-medium border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4 mr-2" />
                +46 707 106 032
              </Badge>
            </a>
            <a href="mailto:carl@rudling.eu">
              <Badge
                variant="outline"
                className="px-4 py-2 text-sm font-medium border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 mr-2" />
                carl@rudling.eu
              </Badge>
            </a>
            <a
              href="https://linkedin.com/in/carlrudling"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Badge
                variant="outline"
                className="px-4 py-2 text-sm font-medium border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer"
              >
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn
              </Badge>
            </a>
            <a
              href="https://github.com/carlrudling"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Badge
                variant="outline"
                className="px-4 py-2 text-sm font-medium border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer"
              >
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </Badge>
            </a>
          </div>
          <div className="text-center mt-12 text-sm text-gray-600">
            <p>
              © {new Date().getFullYear()} Carl Rudling Portfolio. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
