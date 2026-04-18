import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-hero-glow animate-glow-pulse" />

      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 60% 50% at 50% 40%, black 40%, transparent 100%)",
        }}
      />

      {/* Nav */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-8 sm:px-10 sm:py-10 lg:px-16">
        <div className="font-display text-lg font-semibold tracking-tight text-foreground">
          ◆ portfolio
        </div>
        <nav className="hidden items-center gap-8 text-sm text-foreground/60 md:flex">
          <a href="#work" className="transition-colors hover:text-foreground">Work</a>
          <a href="#about" className="transition-colors hover:text-foreground">About</a>
          <a href="#contact" className="transition-colors hover:text-foreground">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-120px)] max-w-5xl flex-col items-start justify-center px-6 pb-32 pt-12 text-left sm:px-10 lg:px-16">
        <div
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-4 py-1.5 text-xs font-medium text-foreground/70 backdrop-blur-sm animate-fade-up opacity-0"
          style={{ animationDelay: "0ms" }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
          </span>
          Available for new projects
        </div>

        <h1
          className="font-display text-5xl font-semibold leading-[0.95] tracking-tighter text-gradient sm:text-7xl md:text-8xl lg:text-[8.5rem] animate-fade-up opacity-0"
          style={{ animationDelay: "120ms" }}
        >
          Chinwuba Samuel
        </h1>

        <p
          className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-foreground/60 sm:text-xl md:text-2xl animate-fade-up opacity-0"
          style={{ animationDelay: "260ms" }}
        >
          Frontend Developer & Social Media Strategist specializing in
          <span className="text-foreground/90"> photography and videography gear</span>.
        </p>

        <div
          className="mt-12 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center animate-fade-up opacity-0"
          style={{ animationDelay: "400ms" }}
        >
          <Button
            size="lg"
            className="group h-14 rounded-full bg-brand px-8 text-base font-medium text-white transition-all duration-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] transition-all" //Added Transition/Animation
          >
            View My Projects
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="h-14 rounded-full px-8 text-base font-medium text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
          >
            Get in touch
          </Button>
        </div>

        {/* Footer hint */}
        <div
          className="absolute bottom-8 left-6 text-xs uppercase tracking-[0.2em] text-foreground/30 animate-fade-up opacity-0 sm:left-10 lg:left-16"
          style={{ animationDelay: "600ms" }}
        >
          Scroll to explore
        </div>
      </section>
    </main>
  );
};

export default Index;
