const profilePhoto = "/lovable-uploads/2ecd3741-15eb-4c16-aae1-916cf98f787e.png";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-background mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          {/* Profile Photo */}
          <div className="mb-8">
            <img
              src={profilePhoto}
              alt="Meet Radadiya"
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-full mx-auto border-4 border-primary shadow-glow animate-glow"
            />
          </div>

          {/* Name and Title */}
          <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-4">
            Meet Radadiya
          </h1>
          
          <div className="text-xl sm:text-2xl text-primary font-semibold mb-8 bg-gradient-primary bg-clip-text text-transparent">
            MERN Stack Developer
          </div>

          {/* Description */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Passionate about creating dynamic web applications using modern technologies.
            Focused on building efficient, scalable solutions with clean code.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:shadow-elegant transition-all duration-300 transform hover:scale-105"
            >
              View My Work
            </button>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="border border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;