import { ArrowDown, Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
export const Hero = () => {
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating Geometric Shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-200/30 to-indigo-300/30 rounded-3xl transform rotate-12 animate-[float_6s_ease-in-out_infinite] shadow-lg"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-purple-200/40 to-pink-300/40 rounded-full animate-[float_8s_ease-in-out_infinite_reverse] shadow-lg"></div>
        <div className="absolute bottom-32 left-20 w-20 h-20 bg-gradient-to-br from-cyan-200/35 to-blue-300/35 rounded-2xl transform -rotate-12 animate-[float_7s_ease-in-out_infinite] shadow-lg"></div>
        <div className="absolute top-60 left-1/3 w-16 h-16 bg-gradient-to-br from-green-200/30 to-emerald-300/30 rounded-full animate-[float_9s_ease-in-out_infinite] shadow-lg"></div>
        <div className="absolute bottom-40 right-32 w-28 h-28 bg-gradient-to-br from-orange-200/25 to-yellow-300/25 rounded-3xl transform rotate-45 animate-[float_5s_ease-in-out_infinite_reverse] shadow-lg"></div>
        
        {/* Animated Lines */}
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-300/50 to-transparent animate-[slide_15s_linear_infinite]"></div>
        <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-300/50 to-transparent animate-[slide_20s_linear_infinite_reverse]"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px] animate-[grid_30s_linear_infinite]"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center space-y-8 animate-fade-in">
          {/* Enhanced Profile Image */}
          <div className="relative inline-block">
            <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl animate-[scale-pulse_4s_ease-in-out_infinite] relative overflow-hidden">
              <span className="text-6xl font-bold text-white relative z-10">LS</span>
              {/* Animated Ring */}
              <div className="absolute inset-0 rounded-full border-4 border-white/30 animate-[spin_8s_linear_infinite]"></div>
              {/* Outer Glow */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 blur-lg animate-pulse"></div>
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white animate-[bounce_2s_infinite] shadow-lg"></div>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-800 bg-clip-text text-transparent animate-[text-shimmer_3s_ease-in-out_infinite] px-0 mx-0 my-0 py-[30px]">Lay Shah</h1>
            <p className="text-xl md:text-2xl text-gray-600 font-medium animate-[slide-up_1s_ease-out_0.3s_both]">
              Software Developer
            </p>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed animate-[slide-up_1s_ease-out_0.6s_both]">
              5+ Years of Experience • Full Stack Development • Open for Opportunities
            </p>
          </div>

          {/* Enhanced Contact Info */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600 animate-[slide-up_1s_ease-out_0.9s_both]">
            <div className="flex items-center gap-2 hover:text-blue-500 transition-colors duration-300 cursor-pointer">
              <Phone size={16} className="animate-[wiggle_1s_ease-in-out_infinite]" />
              <span>+1 (347) 682 9263</span>
            </div>
            <div className="flex items-center gap-2 hover:text-blue-500 transition-colors duration-300 cursor-pointer">
              <Mail size={16} className="animate-[wiggle_1s_ease-in-out_infinite_0.5s]" />
              <span>lxs220007@utdallas.edu</span>
            </div>
            <div className="flex items-center gap-2 hover:text-blue-500 transition-colors duration-300 cursor-pointer">
              <MapPin size={16} className="animate-[wiggle_1s_ease-in-out_infinite_1s]" />
              <span>Dallas, TX</span>
            </div>
          </div>

          {/* Enhanced Social Links */}
          <div className="flex justify-center gap-4 animate-[slide-up_1s_ease-out_1.2s_both]">
            <Button variant="outline" size="lg" className="hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 group" asChild>
              <a href="https://linkedin.com/in/lay-cs/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 group-hover:animate-bounce" size={20} />
                LinkedIn
              </a>
            </Button>
            <Button variant="outline" size="lg" className="hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 group" asChild>
              <a href="https://github.com/LayShah5300" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 group-hover:animate-spin" size={20} />
                GitHub
              </a>
            </Button>
          </div>

          {/* Enhanced CTA Button */}
          <div className="pt-8 animate-[slide-up_1s_ease-out_1.5s_both]">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 py-4 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group" onClick={scrollToAbout}>
              <span className="relative z-10">Explore My Work</span>
              <ArrowDown className="ml-2 animate-bounce relative z-10" size={20} />
              {/* Button Animation Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Button>
          </div>
        </div>
      </div>
    </section>;
};