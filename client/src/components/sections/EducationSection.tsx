import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { portfolioData } from "@/data/portfolio";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

export function EducationSection() {
  const { education } = portfolioData;

  return (
    <section className="py-20 bg-slate-50">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-2">
              Education
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Academic Background
            </h2>
          </div>

          {/* Education Card */}
          <Card className="border-slate-200 overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/20 rounded-lg">
                    <GraduationCap className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{education.degree}</h3>
                    <p className="text-blue-100 text-lg">{education.field}</p>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Institution */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-slate-600 mb-2">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-semibold uppercase tracking-widest">
                      Institution
                    </span>
                  </div>
                  <p className="text-xl font-semibold text-slate-900">
                    {education.institution}
                  </p>
                </div>

                {/* Duration */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-slate-600 mb-2">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-semibold uppercase tracking-widest">
                      Duration
                    </span>
                  </div>
                  <p className="text-xl font-semibold text-slate-900">
                    {education.duration}
                  </p>
                </div>

                {/* GPA */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-slate-600 mb-2">
                    <Award className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-semibold uppercase tracking-widest">
                      GPA
                    </span>
                  </div>
                  <p className="text-xl font-semibold text-slate-900">
                    {education.gpa}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-8 pt-8 border-t border-slate-200">
                <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-widest mb-4">
                  Achievements
                </h4>
                <ul className="space-y-3">
                  <li className="flex gap-3 items-start">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span className="text-slate-700">
                      Strong foundation in computer science fundamentals and software engineering
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span className="text-slate-700">
                      Actively pursuing iOS development specialization through internships
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span className="text-slate-700">
                      Mentored students through Desh Ke Mentor initiative
                    </span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
