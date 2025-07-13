
import { BookOpen, ExternalLink, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Publications = () => {
  return (
    <section id="publications" className="py-20 px-6 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Research & Publications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Contributing to academic research and knowledge sharing in technology
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 shadow-lg border border-blue-100 animate-fade-in">
            <div className="flex items-start gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-500 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                <BookOpen className="text-white" size={32} />
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Society Sync – Digitalize Society Management Systems with Artificial Intelligence Technologies
                </h3>
                
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>Published March 2022</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} />
                    <span>Elsevier Journal</span>
                  </div>
                  <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                    Peer Reviewed
                  </div>
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-6">
                  This research explores the integration of AI/ML tools to devise solutions for streamlining 
                  the management of a housing society. The study demonstrates innovative approaches to 
                  digitizing traditional management systems using artificial intelligence technologies, 
                  providing significant improvements in efficiency and user experience.
                </p>
                
                <div className="flex flex-wrap gap-3">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-lg text-sm font-medium">
                    Artificial Intelligence
                  </span>
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-lg text-sm font-medium">
                    Machine Learning
                  </span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-lg text-sm font-medium">
                    Digital Transformation
                  </span>
                  <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-lg text-sm font-medium">
                    Society Management
                  </span>
                </div>
                
                <div className="mt-6">
                  <Button variant="outline" className="hover:scale-105 transition-transform" asChild>
                    <a href="https://www.sciencedirect.com/science/article/pii/S2667305322000102" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2" size={16} />
                      Read Publication
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-6 inline-block">
              <p className="text-gray-700 font-medium">
                🎓 Actively contributing to research in AI and software engineering
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
