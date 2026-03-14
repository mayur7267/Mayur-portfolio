import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { portfolioData } from "@/data/portfolio";
import { Github, Linkedin, Mail, ExternalLink, Copy } from "lucide-react";
import { useState } from "react";

export function ContactSection() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
      action: copyEmail,
      actionLabel: copied ? "Copied!" : "Copy",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/mayurlaate",
      href: personal.github,
      external: true,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/mayurlaate",
      href: personal.linkedin,
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-2">
              Get In Touch
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Let's Connect
            </h2>
            <p className="text-lg text-slate-600">
              I'm always interested in hearing about new projects and opportunities.
              Feel free to reach out!
            </p>
          </div>

          {/* Contact Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Card
                  key={link.label}
                  className="border-slate-200 p-6 hover:shadow-lg transition-all duration-300 group cursor-pointer"
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="p-4 bg-blue-100 rounded-lg group-hover:bg-blue-600 transition-colors duration-300">
                      <Icon className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {link.label}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1 break-all">
                        {link.value}
                      </p>
                    </div>
                    {link.external ? (
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-slate-300 hover:bg-slate-100 w-full"
                        asChild
                      >
                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                          Visit
                          <ExternalLink className="h-4 w-4 ml-2" />
                        </a>
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-slate-300 hover:bg-slate-100 w-full"
                        onClick={link.action}
                      >
                        {link.actionLabel}
                        <Copy className="h-4 w-4 ml-2" />
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>

          {/* CTA Section */}
          <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 p-8 md:p-12 text-center text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to work together?
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Whether you have a project in mind or just want to chat about iOS development,
              I'd love to hear from you. Let's create something amazing together!
            </p>
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 font-semibold rounded-lg"
              asChild
            >
              <a href={`mailto:${personal.email}`}>
                Send me an Email
                <Mail className="h-4 w-4 ml-2" />
              </a>
            </Button>
          </Card>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-slate-200 text-center text-slate-600">
            <p>
              © 2024 Mayur Laate. Built with React, TypeScript, and Tailwind CSS.
            </p>
            <p className="text-sm mt-2">
              Always open to new opportunities and collaborations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
