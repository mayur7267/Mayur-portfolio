import { Card } from "@/components/ui/card";
import { portfolioData } from "@/data/portfolio";

export function SkillsSection() {
  const { skills } = portfolioData;

  const skillCategories = [
    {
      title: "Languages",
      items: skills.languages,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      textColor: "text-blue-700",
    },
    {
      title: "Frameworks",
      items: skills.frameworks,
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      textColor: "text-purple-700",
    },
    {
      title: "Tools & Platforms",
      items: skills.tools,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      textColor: "text-green-700",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-2">
              Technical Expertise
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Skills & Technologies
            </h2>
            <p className="text-lg text-slate-600">
              A comprehensive overview of my technical toolkit
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {skillCategories.map((category) => (
              <Card
                key={category.title}
                className={`border-0 overflow-hidden hover:shadow-lg transition-shadow duration-300 ${category.bgColor}`}
              >
                <div className={`h-2 bg-gradient-to-r ${category.color}`} />
                <div className="p-6">
                  <h3 className={`text-lg font-bold ${category.textColor} mb-4`}>
                    {category.title}
                  </h3>
                  <div className="space-y-2">
                    {category.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 p-2 bg-white rounded-lg"
                      >
                        <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`} />
                        <span className="text-slate-700 font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Concepts */}
          <Card className="border-slate-200 p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Core Concepts & Architecture Patterns
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.concepts.map((concept) => (
                <div
                  key={concept}
                  className="p-4 bg-gradient-to-br from-blue-50 to-slate-50 rounded-lg border border-blue-200 hover:border-blue-400 transition-colors duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-600" />
                    <p className="font-medium text-slate-900">{concept}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
