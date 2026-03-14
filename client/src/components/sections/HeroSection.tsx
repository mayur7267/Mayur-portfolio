import { SplineScene } from "@/components/ui/spline";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

export function HeroSection() {
  return (
    <section className="pt-20">
      <Card className="w-full h-[600px] bg-black/[0.96] relative overflow-hidden mx-4 md:mx-0">
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20"
          fill="white"
        />

        <div className="flex h-full">
          {/* Left content */}
          <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 mb-4">
              Mayur Laate
            </h1>
            <p className="text-2xl md:text-3xl font-semibold text-neutral-200 mb-4">
              iOS Developer
            </p>
            <p className="mt-4 text-neutral-300 max-w-lg leading-relaxed">
              Building clean, scalable mobile applications with Swift and SwiftUI. 
              Passionate about creating exceptional user experiences and writing maintainable code.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-neutral-400 text-neutral-200 hover:bg-neutral-700 rounded-lg font-semibold"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get in Touch
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-8">
              <a
                href="https://github.com/mayurlaate"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-neutral-700 hover:bg-neutral-600 transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5 text-neutral-200" />
              </a>
              <a
                href="https://linkedin.com/in/mayurlaate"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-neutral-700 hover:bg-neutral-600 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-neutral-200" />
              </a>
              <a
                href="mailto:mayur.laate@example.com"
                className="p-3 rounded-lg bg-neutral-700 hover:bg-neutral-600 transition-colors duration-200"
                aria-label="Email"
              >
                <Mail className="h-5 w-5 text-neutral-200" />
              </a>
            </div>
          </div>

          {/* Right content - Spline 3D Scene */}
          <div className="flex-1 relative hidden md:block">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </Card>
    </section>
  );
}
