import { Mail, Phone, MapPin } from "lucide-react";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";

const Contact: React.FC = () => {
  useScrollAnimations();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted");
  };

  return (
    <section className="section-container" data-testid="contact-page">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-5xl font-bold text-white mb-4">Get In Touch</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Ready to start your learning journey? We're here to help.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="fade-in-up">
            <h3 className="text-2xl font-semibold text-white mb-6">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4" data-testid="contact-email">
                <Mail className="text-electric text-xl" />
                <span className="text-gray-300">contact@edubeam.com</span>
              </div>
              <div className="flex items-center space-x-4" data-testid="contact-phone">
                <Phone className="text-electric text-xl" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-4" data-testid="contact-address">
                <MapPin className="text-electric text-xl" />
                <span className="text-gray-300">123 Education St, Learning City</span>
              </div>
            </div>
          </div>
          
          <div className="fade-in-up">
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
              <div>
                <input 
                  type="text" 
                  placeholder="Your Name"
                  required
                  className="w-full p-4 bg-glass border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-electric focus:outline-none"
                  data-testid="input-name"
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="Your Email"
                  required
                  className="w-full p-4 bg-glass border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-electric focus:outline-none"
                  data-testid="input-email"
                />
              </div>
              <div>
                <textarea 
                  rows={4}
                  placeholder="Your Message"
                  required
                  className="w-full p-4 bg-glass border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-electric focus:outline-none resize-none"
                  data-testid="input-message"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-electric to-purple-500 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
                data-testid="submit-contact"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
