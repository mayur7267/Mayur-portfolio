import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { portfolioData } from "@/data/portfolio";
import { Briefcase, Calendar } from "lucide-react";

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-2">
              Work Experience
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Professional Journey
            </h2>
            <p className="text-lg text-slate-600">
              Building expertise through internships and hands-on experience
            </p>
          </div>

          {/* Timeline */}
          <div className="space-y-6">
            {experience.map((exp, idx) => (
              <Card
                key={exp.id}
                className="border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-300"
              >
                <CardHeader className="bg-gradient-to-r from-blue-50 to-slate-50 border-b border-slate-200">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Briefcase className="h-5 w-5 text-blue-600" />
                        <h3 className="text-xl font-semibold text-slate-900">
                          {exp.position}
                        </h3>
                      </div>
                      <p className="text-lg text-blue-600 font-medium">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-1 text-slate-600 text-sm whitespace-nowrap">
                      <Calendar className="h-4 w-4" />
                      {exp.duration}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-6">
                  <p className="text-slate-700 mb-4">{exp.description}</p>

                  {/* Responsibilities */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-widest mb-3">
                      Key Responsibilities
                    </h4>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex gap-3 items-start">
                          <span className="text-blue-600 font-bold mt-1">▸</span>
                          <span className="text-slate-700">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-widest mb-3">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Timeline visual indicator */}
          <div className="mt-12 relative">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 to-blue-400 rounded-full hidden md:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
