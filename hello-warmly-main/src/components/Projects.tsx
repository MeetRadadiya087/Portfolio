import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "CRUD App",
      description: "Full-stack application with Create, Read, Update, Delete operations using MERN stack",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      demoLink: "https://github.com/MeetRadadiya087",
      githubLink: "https://github.com/MeetRadadiya087"
    },
    {
      title: "Auth App",
      description: "Secure authentication system with user registration, login, and session management",
      tech: ["React", "JWT", "bcrypt", "Express"],
      demoLink: "https://github.com/MeetRadadiya087",
      githubLink: "https://github.com/MeetRadadiya087"
    },
    {
      title: "Portfolio Website",
      description: "Responsive personal portfolio showcasing projects and skills with modern design",
      tech: ["React", "Tailwind CSS", "TypeScript"],
      demoLink: "https://github.com/MeetRadadiya087",
      githubLink: "https://github.com/MeetRadadiya087"
    },
    {
      title: "GitHub Projects",
      description: "Collection of various web development projects and code samples",
      tech: ["JavaScript", "HTML", "CSS", "React"],
      demoLink: "https://github.com/MeetRadadiya087",
      githubLink: "https://github.com/MeetRadadiya087"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            My Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Showcase of my recent work and development journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-elegant animate-slide-up group"
              style={{
                animationDelay: `${index * 0.2}s`
              }}
            >
              <CardHeader>
                <CardTitle className="text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  {project.description}
                </p>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-secondary text-primary text-sm rounded-full border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    onClick={() => window.open(project.demoLink, '_blank')}
                  >
                    <ExternalLink size={16} className="mr-2" />
                    Demo
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    onClick={() => window.open(project.githubLink, '_blank')}
                  >
                    <Github size={16} className="mr-2" />
                    Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;