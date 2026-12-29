import { Briefcase } from 'lucide-react';
import { Icon } from '@iconify/react';
import { Button } from '@/components/ui/button';
import ConsoleText from '@/components/Contents/ConsoleText';
import heroImg from '/Picsart_25-05-22_11-18-36-462-fotor-bg-remover-20250524171354.png';

const stats = [
  { value: '3+', label: 'Years of experience' },
];

const skills = [
  'React',
  'Flutter',
  'Dart',
  'C#',
  'ASP.NET MVC 5',
  'SQL',
  'API development',
];

const Hero = () => {
  const scrollToExperience = () => {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden max-md:mt-20 max-md:py-20"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Photo */}
        <div className="order-1 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-sm sm:max-w-md">
            {/* Soft glow behind the card */}
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-portfolio-accent/40 via-blue-500/20 to-transparent blur-xl" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-gray-700/50 bg-gray-800/40 shadow-2xl backdrop-blur-sm">
              <img
                src={heroImg}
                alt="Dominic Cleary Gomes"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-portfolio-bg/80 via-transparent to-transparent" />

              {/* Role badge over the photo */}
              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-flex items-center rounded-full border border-portfolio-accent/40 bg-portfolio-bg/70 px-4 py-1.5 text-sm font-medium text-portfolio-accent backdrop-blur-sm">
                  Full Stack Developer
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Text */}
        <div
          className="order-2 text-center lg:text-left"
          data-aos="fade-left"
          data-aos-delay="200"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-portfolio-accent">
            Software Engineer
          </p>

          <h1 className="font-montserrat text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            <ConsoleText
              prefix="Hi, I'm"
              highlightText=" Dominic Cleary Gomes"
              id="text"
              highlightClass="text-portfolio-accent"
            />
          </h1>

          {/* Scroll cue for mobile */}
          <div className="mt-4 block animate-bounce sm:hidden" data-aos="fade-up" data-aos-delay="800">
            <Icon icon="icon-park-solid:down-two" className="mx-auto text-xl text-portfolio-accent/70" />
          </div>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-portfolio-text/80 sm:text-lg lg:mx-0">
            Full Stack Developer with hands-on experience in React for enterprise ERP systems and in
            cross-platform mobile development with Flutter. Committed to clean, maintainable code and
            reliable delivery.
          </p>

          {/* Stats */}
          <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-4 lg:mx-0">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-gray-700/50 bg-gray-800/50 p-4 backdrop-blur-sm"
              >
                <p className="font-montserrat text-2xl font-bold text-portfolio-accent">{stat.value}</p>
                <p className="text-sm text-portfolio-text/70">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-portfolio-accent/30 bg-portfolio-accent/5 px-2.5 py-1 text-xs font-medium text-portfolio-accent"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Button
              onClick={scrollToExperience}
              className="rounded-md border border-portfolio-accent bg-portfolio-accent px-7 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-transparent hover:text-portfolio-accent"
            >
              <Briefcase className="h-4 w-4" />
              Explore My Work
            </Button>
            <Button
              onClick={() => window.open('/Resume_Dominic_Cleary_Gomes.pdf', '_blank')}
              className="rounded-md border border-portfolio-accent bg-transparent px-6 py-3 text-sm font-semibold text-portfolio-accent transition-colors duration-300 hover:bg-portfolio-accent hover:text-white"
            >
              <Icon icon="pepicons-pop:cv" />
              Resume
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll cue for larger screens */}
      <div
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 animate-bounce sm:block"
        data-aos="fade-up"
        data-aos-delay="800"
      >
        <Icon icon="icon-park-solid:down-two" className="text-xl text-portfolio-accent/70" />
      </div>
    </section>
  );
};

export default Hero;