
import { Code, Database, Cloud, Wrench } from "lucide-react";

export const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: ["C++17", "Python", "Java/J2EE", "JavaScript", "HTML", "CSS", "SCSS", "SASS"],
      color: "from-blue-500 to-indigo-500"
    },
    {
      title: "Databases",
      icon: Database,
      skills: ["Oracle SQL", "MongoDB", "MySQL", "MS-SQL", "Elastic Search"],
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Cloud Platforms",
      icon: Cloud,
      skills: ["AWS", "Google Cloud", "Azure", "Databricks", "Hadoop", "HDFS", "Apache Spark", "Hive"],
      color: "from-purple-500 to-violet-500"
    },
    {
      title: "Libraries & Tools",
      icon: Wrench,
      skills: ["PyTorch", "Sklearn", "Pandas", "Numpy", "OpenCV", "Git", "Docker", "Jenkins"],
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-white relative overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-100/10 to-indigo-200/10 rounded-full blur-3xl animate-[float_20s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-32 right-1/4 w-80 h-80 bg-gradient-to-br from-purple-100/10 to-pink-200/10 rounded-full blur-3xl animate-[float_25s_ease-in-out_infinite_reverse]"></div>
        <div className="absolute top-1/2 left-10 w-64 h-64 bg-gradient-to-br from-green-100/10 to-emerald-200/10 rounded-full blur-3xl animate-[float_18s_ease-in-out_infinite]"></div>
        
        {/* Animated Particles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-blue-400/20 rounded-full animate-[particle_${15 + i * 2}s_linear_infinite]`}
            style={{
              left: `${10 + i * 10}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 2}s`
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-[text-shimmer_4s_ease-in-out_infinite]">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-8 animate-[expand_2s_ease-out]"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive expertise across modern technologies and frameworks
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in border border-gray-100 group relative overflow-hidden"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Card Background Animation */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-transparent group-hover:from-blue-50/20 group-hover:to-indigo-50/20 transition-all duration-300"></div>
              
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg transition-all duration-300`}>
                  <category.icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-3 relative z-10">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex}
                    className="bg-white px-4 py-2 rounded-lg text-sm font-medium text-gray-700 border border-gray-200 hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-600 transition-all duration-300 cursor-default shadow-sm animate-[skill-appear_0.5s_ease-out]"
                    style={{ animationDelay: `${index * 0.2 + skillIndex * 0.1}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-2xl inline-block shadow-lg hover:shadow-xl transition-all duration-300 animate-[glow_3s_ease-in-out_infinite] cursor-default">
            <p className="text-lg font-semibold">Always learning and adapting to new technologies</p>
          </div>
        </div>
      </div>
    </section>
  );
};
