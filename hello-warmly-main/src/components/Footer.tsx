import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/MeetRadadiya087",
      label: "GitHub"
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/meet-radadiya-373b26337/",
      label: "LinkedIn"
    },
    {
      icon: Mail,
      href: "mailto:meetradadiya803@gmail.com",
      label: "Email"
    }
  ];

  return (
    <footer className="bg-secondary/80 border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center font-bold text-primary-foreground">
              MR
            </div>
            <span className="text-foreground font-semibold">Meet Radadiya</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-secondary border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300 hover:shadow-elegant"
                aria-label={link.label}
              >
                <link.icon size={18} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-muted-foreground text-sm text-center md:text-right">
            <p>&copy; 2025 Meet Radadiya. All rights reserved.</p>
            <p className="text-xs mt-1">Built with React</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;