
import { Calendar, MapPin, TrendingUp } from "lucide-react";

export const Experience = () => {
  const experiences = [
    {
      title: "Software Developer",
      company: "eChemPortal Inc",
      location: "Texas, USA",
      period: "October 2024 - Present",
      achievements: [
        "Engineered scalable data infrastructure for over 2M+ chemical records, enabling high-throughput processing for structure-based search.",
        "Improved search algorithm efficiency by 27% through vectorized queries and optimized indexing techniques.",
        "Led backend development in Python for AI-driven molecular similarity search using custom embeddings and ranking models.",
        "Integrated real-time APIs and dynamic data pipelines powering e-commerce transactions and predictive recommendations."
      ]
    },
    {
      title: "Software Developer",
      company: "Center for Brain Health",
      location: "Texas, USA",
      period: "November 2023 - October 2024",
      achievements: [
        "Created Python-based APIs for data manipulation and retrieval from various sources",
        "Utilized React to improve website functionalities and enhance user experience",
        "Implemented CI/CD pipeline (AWS and Github) for streamlined development workflow",
        "Ensured continuous integration and delivery of software updates"
      ]
    },
    {
      title: "Software Developer",
      company: "Warble Solutions",
      location: "Gujarat, India",
      period: "August 2021 - August 2022",
      achievements: [
        "Developed RESTful APIs in Node.js for e-commerce product listing features",
        "Deployed ETL pipeline via Apache Nifi for data transformation",
        "Leveraged AWS S3 and DataSync for seamless data migration",
        "Transformed on-premises NoSQL data to SQL format efficiently"
      ]
    },
    {
      title: "Full Stack Developer",
      company: "RHAD Agency",
      location: "Gujarat, India",
      period: "January 2019 - July 2021",
      achievements: [
        "Enhanced user engagement by 48% through real-time data showcase features",
        "Crafted frontend features using React and Node.js for better user experience",
        "Implemented RESTful APIs in PHP for seamless project module integration",
        "Executed optimized SQL queries for efficient e-commerce operations"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Work Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            5+ years of hands-on experience in full-stack development, database optimization, and cloud technologies
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div 
              key={index}
              className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in border-l-4 border-blue-600"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="mb-4 lg:mb-0">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.title}</h3>
                  <h4 className="text-xl font-semibold text-blue-600 mb-2">{exp.company}</h4>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-green-600 bg-green-100 px-3 py-1 rounded-full text-sm font-medium">
                  <TrendingUp size={16} />
                  <span>Impact-Driven</span>
                </div>
              </div>

              <ul className="space-y-3">
                {exp.achievements.map((achievement, achIndex) => (
                  <li key={achIndex} className="flex items-start gap-3 text-gray-700">
                    <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 flex-shrink-0"></div>
                    <span className="leading-relaxed">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
