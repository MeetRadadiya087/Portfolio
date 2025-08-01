import { CheckCircle } from "lucide-react";

const Journey = () => {
  const timelineItems = [
    {
      year: "2023",
      title: "Started Computer Science Diploma",
      description: "Began my journey in computer science at SLTIET, learning programming fundamentals",
      completed: true
    },
    {
      year: "2024",
      title: "Full Stack Development Course",
      description: "Enrolled in Red & White's comprehensive MERN stack course",
      completed: true
    },
    {
      year: "2024",
      title: "First CRUD Application",
      description: "Built my first full-stack application with complete CRUD functionality",
      completed: true
    },
    {
      year: "2024",
      title: "Authentication System",
      description: "Developed secure user authentication and session management system",
      completed: true
    },
    {
      year: "2024",
      title: "Portfolio Development",
      description: "Created this responsive portfolio website to showcase my work",
      completed: true
    },
    {
      year: "2025",
      title: "Advanced Projects",
      description: "Planning to build more complex applications and contribute to open source",
      completed: false
    }
  ];

  return (
    <section id="journey" className="py-20 bg-secondary/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            My Journey
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The path that led me to become a MERN stack developer
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>
          
          {timelineItems.map((item, index) => (
            <div
              key={index}
              className="relative flex items-start mb-12 animate-slide-up"
              style={{
                animationDelay: `${index * 0.2}s`
              }}
            >
              {/* Timeline dot */}
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mr-6 relative z-10">
                {item.completed ? (
                  <CheckCircle className="text-primary-foreground" size={24} />
                ) : (
                  <div className="w-3 h-3 bg-primary-foreground rounded-full"></div>
                )}
              </div>

              {/* Content */}
              <div className="flex-grow bg-gradient-card border border-border rounded-lg p-6 hover:border-primary transition-all duration-300 hover:shadow-elegant">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-primary font-bold text-lg">{item.year}</span>
                  <h3 className="text-foreground font-semibold text-lg">{item.title}</h3>
                </div>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;