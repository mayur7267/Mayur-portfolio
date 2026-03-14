export const portfolioData = {
  personal: {
    name: "Mayur Laate",
    title: "iOS Developer",
    subtitle: "Building clean, scalable mobile applications",
    email: "mayur.laate@example.com",
    github: "https://github.com/mayurlaate",
    linkedin: "https://linkedin.com/in/mayurlaate",
    location: "Delhi, India",
  },
  about: {
    summary:
      "I'm a passionate iOS developer specializing in Swift and SwiftUI, currently pursuing my Bachelor of Technology at Delhi Technological University. With hands-on experience through multiple internships, I focus on building clean, maintainable, and performant mobile applications. I'm proficient in modern iOS development practices including MVVM architecture, REST API integration, and Firebase integration.",
    highlights: [
      "Reduced app crash rate by 40% through systematic crash log analysis",
      "Refactored legacy codebase into modular, maintainable components",
      "Optimized REST API integration for 30% faster data loading",
      "Mentored students through Desh Ke Mentor initiative",
    ],
  },
  experience: [
    {
      id: 1,
      company: "A1Apps",
      position: "SDE-1 (iOS) Intern",
      duration: "Current",
      description:
        "Contributing to UIKit-based production applications with focus on UI implementation and code quality.",
      responsibilities: [
        "Implement UI designs from Figma specifications",
        "Refactor code to improve maintainability and performance",
        "Collaborate with design and backend teams",
      ],
      technologies: ["UIKit", "Swift", "Figma"],
    },
    {
      id: 2,
      company: "Trigredge",
      position: "iOS Developer Intern",
      duration: "Previous",
      description:
        "Improved app stability and modernized legacy codebase for better maintainability.",
      responsibilities: [
        "Analyzed crash logs and reduced crash rate by 40%",
        "Refactored legacy codebase into modular components",
        "Managed TestFlight builds to accelerate release cycles",
      ],
      technologies: ["Swift", "SwiftUI", "TestFlight", "Crash Analytics"],
    },
    {
      id: 3,
      company: "Tringbox",
      position: "SDE Intern",
      duration: "Previous",
      description:
        "Built and launched a production iOS application with optimized API integration.",
      responsibilities: [
        "Built and launched production iOS app using Swift and SwiftUI",
        "Optimized REST API integration for 30% performance improvement",
        "Implemented core features and user interface",
      ],
      technologies: ["Swift", "SwiftUI", "REST APIs", "Firebase"],
    },
  ],
  projects: [
    {
      id: 1,
      name: "TRINGQR-PRO",
      description:
        "A comprehensive QR code scanner and generator application built with modern iOS technologies. Features real-time scanning, history management, and cloud synchronization.",
      technologies: ["SwiftUI", "AVFoundation", "Firebase", "CoreData"],
      github: "https://github.com/mayurlaate/tringqr-pro",
      highlights: [
        "Real-time QR code scanning with AVFoundation",
        "Firebase integration for cloud sync",
        "Local caching with CoreData",
      ],
    },
    {
      id: 2,
      name: "Daily Planner",
      description:
        "A task management and productivity tracking application with reminders and progress tracking. Helps users organize their daily tasks efficiently.",
      technologies: ["Swift", "SwiftUI", "UserNotifications", "CoreData"],
      github: "https://github.com/mayurlaate/daily-planner",
      highlights: [
        "Task management with priority levels",
        "Local notifications for reminders",
        "Progress tracking and analytics",
      ],
    },
    {
      id: 3,
      name: "Native iOS Portfolio App",
      description:
        "A native iOS application that showcases projects and integrates with APIs to display dynamic project information. Demonstrates modern iOS development practices.",
      technologies: ["Swift", "UIKit", "REST APIs", "URLSession"],
      github: "https://github.com/mayurlaate/portfolio-app",
      highlights: [
        "Dynamic API integration",
        "Project showcase with filtering",
        "Responsive UI design",
      ],
    },
  ],
  skills: {
    languages: ["Swift", "Java", "Python"],
    frameworks: ["SwiftUI", "UIKit"],
    tools: ["Xcode", "Git", "Postman", "Firebase", "AWS"],
    concepts: [
      "MVVM Architecture",
      "MVC Architecture",
      "REST APIs",
      "CoreData",
      "Async/Await",
      "Concurrency",
    ],
  },
  education: {
    degree: "Bachelor of Technology",
    field: "Computer Science",
    institution: "Delhi Technological University",
    duration: "2022 - 2026",
    gpa: "8.2/10",
  },
};
