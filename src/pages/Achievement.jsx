
import React from 'react';
import { Trophy, Code2, Rocket, Users } from 'lucide-react';

export default function Achievement() {
  const sections = [
    {
      title: 'Hackathon Participation',
      icon: Trophy,
      color: 'text-yellow-500',
      points: [
        'Solving for India Hackathon (GFG & Google Cloud)',
        "Let's Hack Parul (Devfolio & Quine)",
        'Vadodara Hackathon 4.0',
        'Participated in various other hackathons and technical events',
      ],
    },
    {
      title: 'Problem Solving',
      icon: Code2,
      color: 'text-blue-600',
      points: [
        'Solved 250+ DSA problems across LeetCode, GeeksforGeeks',
        'Practiced Data Structures and Algorithms',
        'Regularly improving problem-solving and analytical skills',
      ],
    },
    {
      title: 'Project Impact',
      icon: Rocket,
      color: 'text-purple-600',
      points: [
        'Built a WhatsApp-based payment reminder system using Meta Graph API',
        'Reduced manual payment follow-ups by approximately 80%',
        'Integrated a notification system to deliver real-time updates and automated notifications',
        'Worked on payment integrations, wallet management and backend automation',
        'Developed real-world applications with scalable backend solutions',
      ],
    },
    {
      title: 'Leadership & Collaboration',
      icon: Users,
      color: 'text-green-600',
      points: [
        'Team Leader of hackathon team MMBS',
        'Collaborated with developers to build and deliver projects',
        'Mentored an intern and supported technical development',
      ],
    },
  ];

  return (
    <section className="min-h-screen px-6 py-16 md:px-20 lg:px-52 text-gray-900">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
        Achievements
      </h2>

      <div className="space-y-10">
        {sections.map((section, index) => {
          const Icon = section.icon;

          return (
            <div key={index}>
              <div className="flex items-center gap-3 mb-4">
                <Icon className={section.color} size={24} />
                <h3 className="text-xl font-semibold">
                  {section.title}
                </h3>
              </div>

              <ul className="list-disc list-inside ml-6 space-y-2 text-gray-700">
                {section.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
