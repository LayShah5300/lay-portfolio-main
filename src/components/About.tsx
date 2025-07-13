
import { User, Code, Globe, Award, Brain } from "lucide-react";

export const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "5+ Years Experience",
      description: "Software and Full-Stack development with modern technologies"
    },
    {
      icon: Globe,
      title: "Global Experience", 
      description: "Worked across USA and India markets"
    },
    {
      icon: Award,
      title: "Published Research",
      description: "Research publication in Elsevier journal"
    },
    {
      icon: Brain,
      title: "AI/ML Expertise",
      description: "Machine Learning and AI-driven solutions"
    }
  ];

  return (
    <section id="about" className="py-20 px-6 bg-gradient-to-br from-blue-50/30 to-indigo-50/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-blue-200/20 to-indigo-300/20 rounded-full blur-3xl animate-[float_10s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-br from-purple-200/20 to-pink-300/20 rounded-full blur-3xl animate-[float_15s_ease-in-out_infinite_reverse]"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Lay Shah
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg transition-all duration-300 border border-white/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <User className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Professional Journey</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                I'm a passionate Software Developer with over 5 years of experience building scalable web applications 
                and data solutions. My journey spans from full-stack development to complex database optimization, 
                with expertise in modern technologies like Python, React, Node.js, and cloud platforms.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg transition-all duration-300 border border-white/50">
              <p className="text-gray-600 leading-relaxed">
                Currently based in Dallas, Texas, I've contributed to diverse projects including e-commerce platforms, 
                healthcare applications, and research initiatives. I hold a Master's degree in Computer Science from 
                the University of Texas at Dallas and have published research in AI-driven society management systems.
              </p>
            </div>
          </div>

          <div style={{ animationDelay: "0.3s" }} className="grid grid-cols-2 gap-6 animate-fade-in">
            {highlights.map((item, index) => (
              <div key={index} className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg transition-all duration-300 border border-white/50 group">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center group-hover:from-indigo-500 group-hover:to-purple-600 transition-all duration-300">
                    <item.icon className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
