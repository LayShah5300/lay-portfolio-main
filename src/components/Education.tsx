
import { GraduationCap, Calendar, MapPin, BookOpen } from "lucide-react";

export const Education = () => {
  const education = [
    {
      degree: "Masters of Science in Computer Science",
      school: "University of Texas at Dallas",
      location: "Dallas, Texas, USA",
      period: "August 2022 - May 2024"
    },
    {
      degree: "Bachelor of Engineering in Computer Science",
      school: "Gujarat Technological University",
      location: "Ahmedabad, Gujarat, India",
      period: "July 2017 - July 2021"
    }
  ];

  const coursework = [
    "Design and Analysis of Algorithms",
    "Machine Learning",
    "Artificial Intelligence",
    "Database Design",
    "Big Data",
    "Web Programming Languages",
    "Computer Architecture",
    "Data Structures",
    "Database Systems",
    "Operating Systems",
    "Computer Networks",
    "Software Engineering",
    "System Programming",
    "Theory of Computation"
  ];

  return (
    <section id="education" className="py-20 px-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-br from-blue-100/20 to-indigo-200/20 rounded-full blur-3xl animate-[float_12s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-gradient-to-br from-purple-100/20 to-pink-200/20 rounded-full blur-3xl animate-[float_15s_ease-in-out_infinite_reverse]"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-8 animate-[expand_2s_ease-out]"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {education.map((edu, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in border border-gray-100 group relative overflow-hidden"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Card Background Animation */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-indigo-50/0 group-hover:from-blue-50/30 group-hover:to-indigo-50/30 transition-all duration-300"></div>
              
              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 relative z-10">
                <GraduationCap className="text-blue-600" size={32} />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">{edu.degree}</h3>
              <h4 className="text-lg font-semibold text-blue-600 mb-4 relative z-10">{edu.school}</h4>
              
              <div className="space-y-2 text-sm text-gray-600 mb-4 relative z-10">
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>{edu.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{edu.period}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-2xl p-8 animate-fade-in shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-12 h-12 rounded-xl flex items-center justify-center">
              <BookOpen className="text-blue-600" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Relevant Coursework</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {coursework.map((course, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="bg-white px-4 py-3 rounded-xl text-sm font-medium text-gray-700 border border-gray-200 hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-700 transition-all duration-300 cursor-default shadow-sm relative z-10">
                  {course}
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
