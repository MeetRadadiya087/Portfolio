import { Phone, Mail, Github, Linkedin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 87991 82262",
      href: "tel:+918799182262"
    },
    {
      icon: Mail,
      label: "Email",
      value: "meetradadiya803@gmail.com",
      href: "mailto:meetradadiya803@gmail.com"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "@MeetRadadiya087",
      href: "https://github.com/MeetRadadiya087"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Meet Radadiya",
      href: "https://www.linkedin.com/in/meet-radadiya-373b26337/"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Get In Touch
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Let's connect and discuss opportunities to work together
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {contactInfo.map((contact, index) => (
            <Card
              key={contact.label}
              className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-elegant animate-slide-up group cursor-pointer"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
              onClick={() => window.open(contact.href, '_blank')}
            >
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3 text-foreground group-hover:text-primary transition-colors">
                  <contact.icon className="text-primary" size={24} />
                  {contact.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  {contact.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-gradient-primary text-primary-foreground hover:shadow-elegant transition-all duration-300 transform hover:scale-105"
            onClick={() => window.open('mailto:meetradadiya803@gmail.com', '_blank')}
          >
            <Mail className="mr-2" size={20} />
            Send Me an Email
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;