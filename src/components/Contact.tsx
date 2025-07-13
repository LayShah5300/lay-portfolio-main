
import { Mail, Phone, MapPin, Linkedin, Github, Send, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (347) 682 9263",
      href: "tel:+13476829263",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Mail,
      label: "Email", 
      value: "lxs220007@utdallas.edu",
      href: "mailto:lxs220007@utdallas.edu",
      color: "from-blue-500 to-indigo-500"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Dallas, TX",
      href: "#",
      color: "from-purple-500 to-violet-500"
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/lay-cs/",
      color: "from-blue-600 to-blue-700"
    },
    {
      icon: Github,
      label: "GitHub", 
      href: "https://github.com/LayShah5300",
      color: "from-gray-700 to-gray-900"
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Let's Connect
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ready to discuss opportunities, collaborate on projects, or explore potential collaborations
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Combined Contact Information and Social Links */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 animate-fade-in">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-12 h-12 rounded-xl flex items-center justify-center">
                  <MessageSquare className="text-blue-600" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Get In Touch</h3>
              </div>

              <div className="space-y-4 mb-8">
                {contactInfo.map((item, index) => (
                  <a key={index} href={item.href} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors group">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                      <item.icon className="text-white" size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{item.label}</p>
                      <p className="text-gray-600">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <h4 className="text-xl font-bold text-gray-900 mb-4">Follow Me</h4>
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <a key={index} href={social.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors group">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${social.color} flex items-center justify-center shadow-lg`}>
                      <social.icon className="text-white" size={20} />
                    </div>
                    <span className="font-semibold text-gray-900">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Ready to Collaborate */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 animate-fade-in">
              <div className="text-center space-y-6">
                <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto">
                  <Send className="text-blue-600" size={40} />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900">Ready to Collaborate?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Whether you're looking for a skilled developer, want to discuss a project, or 
                  explore potential collaborations, I'd love to hear from you.
                </p>

                <div className="space-y-4">
                  <Button size="lg" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl shadow-xl transition-all" asChild>
                    <a href="mailto:lxs220007@utdallas.edu">
                      <Mail className="mr-2" size={20} />
                      Send Email
                    </a>
                  </Button>
                  
                  <Button variant="outline" size="lg" className="w-full transition-transform" asChild>
                    <a href="https://linkedin.com/in/lay-cs/" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="mr-2" size={20} />
                      Connect on LinkedIn
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-gray-200">
          <p className="text-gray-600">
            © 2024 Lay Shah. Built with passion and precision.
          </p>
        </div>
      </div>
    </section>
  );
};
