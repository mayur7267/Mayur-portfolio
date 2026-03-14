import { Card } from "@/components/ui/card";
import { portfolioData } from "@/data/portfolio";
import { CheckCircle2 } from "lucide-react";

export function AboutSection() {
  const { about, skills } = portfolioData;

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-2">
              About Me
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Crafting iOS Experiences
            </h2>
            <p className="text-lg text-slate-600">
              Passionate developer with a focus on clean code and user-centric design
            </p>
          </div>

          {/* Main content grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            {/* Summary */}
            <div className="space-y-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                {about.summary}
              </p>
              <div className="space-y-3">
                {about.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <CheckCircle2 className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-700">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Grid */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  Programming Languages
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.languages.map((lang) => (
                    <span
                      key={lang}
                      className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  Frameworks & Libraries
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.frameworks.map((framework) => (
                    <span
                      key={framework}
                      className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
                    >
                      {framework}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  Tools & Platforms
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Concepts */}
          <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-slate-200 p-8">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">
              Core Concepts & Expertise
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {skills.concepts.map((concept) => (
                <div
                  key={concept}
                  className="p-3 bg-white rounded-lg border border-slate-200 text-center"
                >
                  <p className="text-sm font-medium text-slate-700">{concept}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
