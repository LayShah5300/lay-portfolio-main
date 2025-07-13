
import { ExternalLink, Github, Code, Database, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { link } from "fs";

export const Projects = () => {
  const projects = [
    {
      title: "Project Management Club Website",
      description: "Built a full-stack site with Node.js, MongoDB, and CI/CD to showcase club activities and enable member interaction at UT Dallas.",
      tech: ["Node.js", "MongoDB", "CI/CD", "React"],
      icon: Globe,
      github: "https://github.com/LayShah5300",
      link: "https://utdpmc.com/",
      color: "from-blue-500 to-indigo-500"
    },
    {
      title: "Clothes Classifier",
      description: "Developed a deep learning model using Python and Apache Spark on Databricks to classify clothing images with high accuracy.",
      tech: ["Python", "Apache Spark", "Databricks", "Machine Learning"],
      icon: Code,
      github: "https://github.com/LayShah5300",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Saral Traders",
      description: "Created a customer-facing site with React and MongoDB, featuring real-time stock info, news, and an admin blog panel.",
      tech: ["React", "MongoDB", "Real-time APIs", "Admin Dashboard"],
      icon: Database,
      link: "https://saraltrader.com/",
      color: "from-purple-500 to-violet-500"
    },
    {
      title: "Honest Solutions",
      description: "Website built in PHP, Laravel with MSSQL database to cater functionalities of subscribing, buying books online and author information.",
      tech: ["PHP", "Laravel", "MSSQL", "E-commerce"],
      icon: Globe,
      link: "https://honestsol.com/",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A showcase of innovative solutions and technical expertise across various domains
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in border border-gray-100 hover:scale-105"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg`}>
                  <project.icon className="text-white" size={28} />
                </div>
                <div className="flex gap-2">
                  {project.github && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github size={16} />
                      </a>
                    </Button>
                  )}
                  {project.link && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={16} />
                      </a>
                    </Button>
                  )}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">{project.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, techIndex) => (
                  <span 
                    key={techIndex}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm font-medium hover:bg-blue-100 hover:text-blue-700 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg" 
            className="hover:scale-105 transition-transform"
            asChild
          >
            <a href="https://github.com/LayShah5300" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2" size={20} />
              View More Projects
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
