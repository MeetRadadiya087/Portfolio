import { GraduationCap, Code2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const About = () => {
  const skills = [
    "HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB"
  ];

  return (
    <section id="about" className="py-20 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A dedicated developer passionate about creating impactful web solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <Card className="bg-gradient-card border-border animate-slide-up">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-foreground">
                <GraduationCap className="text-primary" size={24} />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-secondary rounded-lg border border-border">
                <h3 className="font-semibold text-foreground">Diploma in Computer Science</h3>
                <p className="text-primary">SLTIET</p>
                <p className="text-sm text-muted-foreground">Foundation in computer science fundamentals</p>
              </div>
              <div className="p-4 bg-secondary rounded-lg border border-border">
                <h3 className="font-semibold text-foreground">Full Stack Development Course</h3>
                <p className="text-primary">Red & White</p>
                <p className="text-sm text-muted-foreground">Comprehensive MERN stack training</p>
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card className="bg-gradient-card border-border animate-slide-up">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-foreground">
                <Code2 className="text-primary" size={24} />
                Technical Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="bg-secondary border border-border rounded-lg p-3 text-center hover:border-primary transition-all duration-300 hover:shadow-elegant"
                    style={{
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    <span className="text-foreground font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;